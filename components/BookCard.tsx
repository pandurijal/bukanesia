import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  onAddToCart: (book: Book) => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onAddToCart }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col overflow-hidden h-full">
      {/* Badge */}
      {book.tag && (
        <div className="absolute top-3 left-3 z-10">
          <span className={`
            px-3 py-1 text-xs font-bold rounded-full text-white uppercase tracking-wider
            ${book.tag === 'Best Seller' ? 'bg-yellow-500' : ''}
            ${book.tag === 'New' ? 'bg-blue-500' : ''}
            ${book.tag === 'Promo' ? 'bg-red-500' : ''}
          `}>
            {book.tag}
          </span>
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Quick Action Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button 
            onClick={() => onAddToCart(book)}
            className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 hover:bg-primary-500 hover:text-white"
          >
            <ShoppingCart size={18} />
            + Keranjang
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="text-xs text-primary-600 font-semibold mb-1 uppercase tracking-wide">
          {book.category}
        </div>
        <h3 className="font-serif font-bold text-gray-900 text-lg leading-tight mb-1 line-clamp-2" title={book.title}>
          {book.title}
        </h3>
        <p className="text-gray-500 text-sm mb-3">{book.author}</p>
        
        <div className="mt-auto pt-3 border-t border-gray-100 flex items-end justify-between">
          <div>
            {book.originalPrice && (
              <div className="text-xs text-gray-400 line-through mb-1">
                {formatPrice(book.originalPrice)}
              </div>
            )}
            <div className="text-lg font-bold text-gray-900">
              {formatPrice(book.price)}
            </div>
          </div>
          <div className="flex items-center gap-1 text-yellow-400 text-sm font-medium bg-yellow-50 px-2 py-1 rounded-md">
            <Star size={14} fill="currentColor" />
            {book.rating}
          </div>
        </div>
      </div>
    </div>
  );
};