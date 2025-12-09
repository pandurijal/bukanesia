import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, User, BookOpen, Facebook, Twitter, Instagram, Mail, Phone, MapPin, X, ArrowRight, Star } from 'lucide-react';
import { CATEGORIES, BEST_SELLERS, EDITORS_CHOICE, TESTIMONIALS } from './constants';
import { BookCard } from './components/BookCard';
import { AILibrarian } from './components/AILibrarian';
import { CartDrawer } from './components/CartDrawer';
import { Book, CartItem } from './types';

// Simple Toast Component
const Toast = ({ message, onClose }: { message: string; onClose: () => void }) => (
  <div className="fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-3 animate-bounce-in">
    <span>{message}</span>
    <button onClick={onClose}><X size={16} /></button>
  </div>
);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Handle Scroll Effect for Header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const addToCart = (book: Book) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        return prev.map(item => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...book, quantity: 1 }];
    });
    setToastMessage(`"${book.title}" berhasil ditambahkan ke keranjang!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCartItems([]);
    setToastMessage("Terima kasih! Pesanan Anda sedang diproses.");
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 selection:bg-primary-100 selection:text-primary-900">
      
      {/* Toast Notification */}
      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      {/* HEADER */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-primary-600 text-white p-2 rounded-lg">
                <BookOpen size={24} />
              </div>
              <span className={`font-serif font-bold text-xl md:text-2xl tracking-tight ${scrolled ? 'text-gray-900' : 'text-gray-900 lg:text-white'}`}>
                Bukanesia
              </span>
            </div>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-md mx-8 relative group">
              <input 
                type="text" 
                placeholder="Cari judul, penulis, atau ISBN..." 
                className={`w-full pl-10 pr-4 py-2.5 rounded-full border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${scrolled ? 'bg-gray-100 border-gray-200' : 'bg-white/90 border-transparent shadow-lg'}`}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500" size={18} />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 md:gap-6">
              <div className={`hidden md:flex items-center gap-6 font-medium ${scrolled ? 'text-gray-600' : 'text-gray-900 lg:text-white/90'}`}>
                <a href="#kategori" className="hover:text-primary-500 transition-colors">Kategori</a>
                <a href="#promo" className="hover:text-primary-500 transition-colors">Promo</a>
              </div>

              <div className="flex items-center gap-3">
                 <button 
                   onClick={() => setIsCartOpen(true)}
                   className={`p-2 rounded-full transition-colors relative ${scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-gray-900 lg:text-white hover:bg-white/20'}`}
                 >
                  <ShoppingCart size={24} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                      {cartCount}
                    </span>
                  )}
                </button>
                <button className={`hidden md:block p-2 rounded-full transition-colors ${scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-gray-900 lg:text-white hover:bg-white/20'}`}>
                  <User size={24} />
                </button>
                <button className="md:hidden p-2 text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                  <Menu size={24} className={scrolled ? 'text-gray-900' : 'text-gray-900 lg:text-white'}/>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 p-4 flex flex-col gap-4 md:hidden animate-fade-in-down">
            <div className="relative">
              <input type="text" placeholder="Cari buku..." className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 border-transparent" />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
            <a href="#kategori" className="text-gray-700 font-medium py-2 border-b border-gray-100">Kategori</a>
            <a href="#promo" className="text-gray-700 font-medium py-2 border-b border-gray-100">Promo</a>
            <a href="#bantuan" className="text-gray-700 font-medium py-2 border-b border-gray-100">Bantuan</a>
            <button className="flex items-center gap-2 text-primary-600 font-semibold py-2">
              <User size={20} /> Masuk / Daftar
            </button>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2000&auto=format&fit=crop" 
            alt="Library background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/20 text-primary-100 backdrop-blur-sm border border-primary-500/30 font-semibold text-sm mb-6 uppercase tracking-wider">
              Diskon Akhir Tahun Hingga 70%
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Jelajahi Dunia Lewat <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-orange-200">
                Lembaran Kata
              </span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg">
              Temukan ribuan koleksi buku terbaik dari penulis lokal dan internasional. Membaca bukan sekadar hobi, tapi gerbang menuju wawasan tak terbatas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all shadow-lg shadow-primary-900/50 flex items-center justify-center gap-2">
                Belanja Sekarang <ArrowRight size={20} />
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-3.5 rounded-full font-bold text-lg transition-all flex items-center justify-center">
                Lihat Promo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section id="kategori" className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Kategori Populer</h2>
            <a href="#" className="text-primary-600 font-semibold hover:text-primary-700 flex items-center gap-1">
              Lihat Semua <ArrowRight size={16} />
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <a 
                key={cat.id} 
                href={`#${cat.slug}`} 
                className="group flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg border border-gray-100 hover:border-primary-100 transition-all duration-300"
              >
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
                <span className="font-semibold text-gray-700 group-hover:text-primary-600">{cat.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* GEMINI AI SECTION */}
      <section className="bg-gray-50 border-y border-gray-200">
        <AILibrarian />
      </section>

      {/* BEST SELLERS SECTION */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Buku Terlaris Minggu Ini</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Pilihan favorit pembaca Bukanesia. Jangan sampai kehabisan stok buku-buku yang paling banyak dicari ini.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BEST_SELLERS.map((book) => (
              <BookCard key={book.id} book={book} onAddToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* PROMO BANNER SECTION */}
      <section id="promo" className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
           <div className="relative rounded-2xl overflow-hidden bg-gray-900 shadow-2xl">
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550399105-c4db5fb85c18?q=80&w=2000')] bg-cover bg-center opacity-40"></div>
             <div className="relative z-10 p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                <div>
                  <h3 className="text-white text-3xl md:text-4xl font-bold font-serif mb-4">Paket Hemat Pelajar</h3>
                  <p className="text-gray-200 text-lg mb-6 max-w-xl">
                    Dapatkan diskon tambahan 20% untuk pembelian buku pelajaran dan kamus. Gunakan kode: <span className="font-mono bg-white/20 px-2 py-1 rounded text-yellow-300">BELAJAR2025</span>
                  </p>
                  <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
                    Klaim Diskon
                  </button>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="flex gap-4">
                    <div className="w-24 h-32 bg-gray-200 rounded-md shadow-lg bg-[url('https://picsum.photos/seed/math/100/150')] bg-cover"></div>
                    <div className="w-24 h-32 bg-gray-200 rounded-md shadow-lg bg-[url('https://picsum.photos/seed/science/100/150')] bg-cover -mt-4"></div>
                    <div className="w-24 h-32 bg-gray-200 rounded-md shadow-lg bg-[url('https://picsum.photos/seed/history/100/150')] bg-cover"></div>
                  </div>
                </div>
             </div>
           </div>
        </div>
      </section>

      {/* EDITORS CHOICE (RECOMMENDATIONS) */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-2">Rekomendasi Editor</h2>
              <p className="text-gray-500">Kurasi spesial untuk menambah wawasanmu.</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 border border-gray-300 rounded-full hover:bg-white hover:shadow-md transition-all text-gray-500">
                <ArrowRight className="rotate-180" size={20}/>
              </button>
              <button className="p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 shadow-md transition-all">
                <ArrowRight size={20}/>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {EDITORS_CHOICE.map((book) => (
              <BookCard key={book.id} book={book} onAddToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-serif font-bold text-center text-gray-900 mb-12">Kata Mereka Tentang Bukanesia</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testi) => (
              <div key={testi.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100">
                 <div className="flex gap-1 text-yellow-400 mb-4">
                   {[...Array(5)].map((_, i) => (
                     <Star key={i} size={16} fill={i < testi.rating ? "currentColor" : "none"} className={i < testi.rating ? "" : "text-gray-300"} />
                   ))}
                 </div>
                 <p className="text-gray-600 mb-6 leading-relaxed">"{testi.content}"</p>
                 <div className="flex items-center gap-4">
                   <img src={testi.avatar} alt={testi.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100" />
                   <div>
                     <h4 className="font-bold text-gray-900 text-sm">{testi.name}</h4>
                     <span className="text-xs text-gray-500 uppercase tracking-wide">{testi.role}</span>
                   </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand Info */}
            <div>
              <div className="flex items-center gap-2 text-white mb-6">
                <div className="bg-primary-600 p-1.5 rounded-lg">
                  <BookOpen size={20} />
                </div>
                <span className="font-serif font-bold text-2xl">Bukanesia</span>
              </div>
              <p className="mb-6 text-gray-400 leading-relaxed">
                Platform toko buku online terlengkap dan terpercaya di Indonesia. Kami berkomitmen untuk meningkatkan minat baca bangsa satu buku setiap harinya.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"><Facebook size={18}/></a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"><Twitter size={18}/></a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"><Instagram size={18}/></a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Jelajahi</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-primary-500 transition-colors">Kategori Buku</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Buku Best Seller</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Promo Spesial</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Blog Literasi</a></li>
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Bantuan</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-primary-500 transition-colors">Cara Pemesanan</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Metode Pembayaran</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Pengiriman</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">Kebijakan Privasi</a></li>
                <li><a href="#" className="hover:text-primary-500 transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Hubungi Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-primary-500 mt-1 flex-shrink-0" />
                  <span>Jl. Aksara No. 123, Jakarta Selatan, Indonesia 12000</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={20} className="text-primary-500 flex-shrink-0" />
                  <span>+62 21 555 1234</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={20} className="text-primary-500 flex-shrink-0" />
                  <span>halo@bukanesia.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>&copy; 2024 Bukanesia. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Syarat & Ketentuan</a>
              <a href="#" className="hover:text-white">Kebijakan Privasi</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;