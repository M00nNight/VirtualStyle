export interface ShoppingItem {
  name: string;
  amazonUrl: string;
  flipkartUrl: string;
  meeshoUrl: string;
}

export interface Outfit {
  type: string;
  image: string;
  shoppingItems: ShoppingItem[];
}

export interface UploadedFile {
  base64: string;
  mimeType: string;
  name: string;
}
