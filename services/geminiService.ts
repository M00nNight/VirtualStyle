import { GoogleGenAI, Modality, Part, Type } from "@google/genai";
import { Outfit, ShoppingItem } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn(
    "API_KEY environment variable not set. App may not function correctly."
  );
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });
const model = ai.models;

const imageToPart = (base64: string, mimeType: string): Part => {
  return {
    inlineData: {
      data: base64,
      mimeType,
    },
  };
};

const OUTFIT_TYPES = [
  { type: "Casual", prompt: "a complete, distinct 'Casual' outfit" },
  { type: "Business", prompt: "a complete, distinct 'Business' outfit" },
  { type: "Night Out", prompt: "a complete, distinct 'Night Out' outfit" },
];

const shoppingSchema = {
  type: Type.OBJECT,
  properties: {
    items: {
      type: Type.ARRAY,
      description: "A list of clothing items found in the image.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: {
            type: Type.STRING,
            description:
              "A concise name for the clothing item, e.g., 'Blue Denim Jacket'.",
          },
          search_terms: {
            type: Type.STRING,
            description:
              "Concise search terms for this item for an online store, e.g., 'blue denim jacket'.",
          },
          flipkart_url: {
            type: Type.STRING,
            description:
              "A search URL for this item on Flipkart.com. The URL should be in the format https://www.flipkart.com/search?q=search+terms.",
          },
          meesho_url: {
            type: Type.STRING,
            description:
              "A search URL for this item on Meesho.com. The URL should be in the format https://www.meesho.com/search?q=search+terms.",
          },
        },
        required: ["name", "search_terms", "flipkart_url", "meesho_url"],
      },
    },
  },
};

const getShoppingLinksForImage = async (
  base64Image: string,
  mimeType: string,
  amazonAffiliateTag?: string
): Promise<ShoppingItem[]> => {
  try {
    const imagePart = imageToPart(base64Image, mimeType);
    const textPart = {
      text: `You are a fashion shopping assistant. Analyze this flat-lay image of an outfit. Identify each distinct clothing item (e.g., 'shirt', 'pants', 'shoes'). For each item, provide a concise name, generate search terms for it, and generate search URLs for Flipkart.com and Meesho.com. Respond in the requested JSON format.`,
    };

    const response = await model.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: shoppingSchema,
      },
    });

    const jsonResponse = JSON.parse(response.text);
    if (jsonResponse.items && Array.isArray(jsonResponse.items)) {
      return jsonResponse.items.map((item: any) => {
        const searchTerms = encodeURIComponent(item.search_terms);
        let amazonUrl = `https://www.amazon.com/s?k=${searchTerms}`;
        if (amazonAffiliateTag) {
          amazonUrl += `&tag=${encodeURIComponent(amazonAffiliateTag.trim())}`;
        }

        return {
          name: item.name,
          amazonUrl: amazonUrl,
          flipkartUrl: item.flipkart_url,
          meeshoUrl: item.meesho_url,
        };
      });
    }
    return [];
  } catch (error) {
    console.error("Failed to generate shopping links:", error);
    return []; // Return empty array on failure to avoid breaking the UI
  }
};

export const generateOutfits = async (
  base64Image: string,
  mimeType: string,
  amazonAffiliateTag?: string
): Promise<Outfit[]> => {
  const originalImagePart = imageToPart(base64Image, mimeType);

  const generationPromises = OUTFIT_TYPES.map(async (outfit) => {
    const textPart = {
      text: `You are a virtual stylist. Analyze this clothing item and create ${outfit.prompt} featuring it. Visualize the result as a clean, stylish 'flat-lay' image.`,
    };

    const imageResponse = await model.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [originalImagePart, textPart] },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const firstCandidate = imageResponse.candidates?.[0];
    const imagePart = firstCandidate?.content?.parts?.find((p) => p.inlineData);

    if (imagePart?.inlineData) {
      const outfitImageBase64 = imagePart.inlineData.data;
      const outfitImageMimeType = imagePart.inlineData.mimeType;

      // Now, get shopping links for the generated image
      const shoppingItems = await getShoppingLinksForImage(
        outfitImageBase64,
        outfitImageMimeType,
        amazonAffiliateTag
      );

      return {
        type: outfit.type,
        image: `data:${outfitImageMimeType};base64,${outfitImageBase64}`,
        shoppingItems,
      };
    }

    throw new Error(`No image generated for ${outfit.type} outfit.`);
  });

  return Promise.all(generationPromises);
};

export const editImage = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<{ base64: string; mimeType: string }> => {
  const imagePart = imageToPart(base64Image, mimeType);
  const textPart = { text: prompt };

  const response = await model.generateContent({
    model: "gemini-2.5-flash-image",
    contents: { parts: [imagePart, textPart] },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  for (const candidate of response.candidates) {
    for (const part of candidate.content.parts) {
      if (part.inlineData) {
        return {
          base64: part.inlineData.data,
          mimeType: part.inlineData.mimeType,
        };
      }
    }
  }
  throw new Error("Image editing failed to produce an image.");
};
