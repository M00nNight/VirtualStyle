import React from 'react';
import { Outfit } from '../types';
import AmazonIcon from './icons/AmazonIcon';
import FlipkartIcon from './icons/FlipkartIcon';
import MeeshoIcon from './icons/MeeshoIcon';

interface OutfitCardProps {
  outfit: Outfit;
}

const OutfitCard: React.FC<OutfitCardProps> = ({ outfit }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transform hover:scale-105 transition-transform duration-300">
    <img src={outfit.image} alt={`${outfit.type} outfit`} className="w-full h-80 object-cover" />
    <div className="p-4 bg-gray-50 flex-grow flex flex-col">
      <h3 className="text-xl font-semibold text-center text-gray-800">{outfit.type}</h3>
      {outfit.shoppingItems && outfit.shoppingItems.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-3 text-center">Shop the Look</h4>
              <ul className="space-y-3">
                  {outfit.shoppingItems.map((item, index) => (
                      <li key={index} className="bg-white p-3 rounded-md shadow-sm">
                          <p className="font-medium text-gray-800 mb-2 truncate">{item.name}</p>
                          <div className="flex items-center justify-center space-x-4">
                            <a href={item.amazonUrl} target="_blank" rel="noopener noreferrer" title="Search on Amazon" className="text-gray-500 hover:text-gray-800 transition-colors">
                                <AmazonIcon className="w-6 h-6" />
                            </a>
                            <a href={item.flipkartUrl} target="_blank" rel="noopener noreferrer" title="Search on Flipkart" className="text-gray-500 hover:text-gray-800 transition-colors">
                                <FlipkartIcon className="w-6 h-6" />
                            </a>
                            <a href={item.meeshoUrl} target="_blank" rel="noopener noreferrer" title="Search on Meesho" className="text-gray-500 hover:text-gray-800 transition-colors">
                                <MeeshoIcon className="w-6 h-6" />
                            </a>
                          </div>
                      </li>
                  ))}
              </ul>
          </div>
      )}
    </div>
  </div>
);

export default OutfitCard;
