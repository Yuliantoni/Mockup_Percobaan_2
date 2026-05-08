/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ShoppingBag, 
  Instagram, 
  Music, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Calendar, 
  ArrowRight,
  Flower2,
  ChevronRight,
  ExternalLink,
  MessageCircle
} from "lucide-react";

export default function App() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const products = [
    {
      id: 1,
      name: "Bunga Anggrek Artificial Mini Pot",
      description: "Dekorasi elegan yang memberikan sentuhan kemewahan pada ruangan Anda dengan perawatan minimal.",
      price: "Rp 35.000",
      image: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?q=80&w=800",
    },
    {
      id: 2,
      name: "Bunga Sakura Artificial Mini Pot",
      description: "Keindahan musim semi sakura dalam bentuk mini pot, cocok untuk meja kerja atau sudut ruangan.",
      price: "Rp 45.000",
      image: "https://images.unsplash.com/photo-1528659101235-9856cc466c9c?q=80&w=800",
    }
  ];

  return (
    <div className="min-h-screen selection:bg-brand-secondary selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav h-16 flex items-center px-6 md:px-12 justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-secondary rounded-lg flex items-center justify-center text-white">
            <Flower2 size={20} />
          </div>
          <span className="heading-serif text-xl font-bold tracking-tight">Selvy Grosir</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#home" className="hover:text-brand-secondary transition-colors">Beranda</a>
          <a href="#about" className="hover:text-brand-secondary transition-colors">Tentang</a>
          <a href="#products" className="hover:text-brand-secondary transition-colors">Produk</a>
          <a href="#contact" className="hover:text-brand-secondary transition-colors">Kontak</a>
        </div>
        <a 
          href="https://wa.me/6281234567890" 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand-secondary text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/10"
        >
          <MessageCircle size={16} />
          <span>Chat Sekarang</span>
        </a>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative h-screen flex items-center pt-16 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1920" 
              alt="Furniture Background"
              className="w-full h-full object-cover brightness-75"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/80 to-transparent"></div>
          </div>
          
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl text-white"
            >
              <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-semibold uppercase tracking-widest mb-6">
                Furniture & Dekorasi Elegan
              </span>
              <h1 className="heading-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Sentuhan Keindahan <br />
                <span className="text-brand-accent italic">Untuk Ruangan Anda</span>
              </h1>
              <p className="text-lg text-white/80 mb-8 max-w-lg leading-relaxed">
                Hadirkan kemewahan dan keasrian di hunian Anda dengan koleksi furniture dan dekorasi artificial berkualitas tinggi dari Selvy Grosir.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#products" className="bg-white text-brand-primary px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-brand-accent hover:text-white transition-all transform hover:-translate-y-1">
                  Lihat Produk <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Info Cards / Stats */}
        <section className="py-12 bg-white border-y border-zinc-100">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div {...fadeInUp} className="flex items-start gap-4">
                <div className="p-3 bg-zinc-50 rounded-2xl text-brand-secondary">
                  <Calendar size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900">Terpercaya Sejak</h3>
                  <p className="text-zinc-500 text-sm">Telah melayani sejak tahun 2023 di Mojokerto.</p>
                </div>
              </motion.div>
              <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="flex items-start gap-4">
                <div className="p-3 bg-zinc-50 rounded-2xl text-brand-secondary">
                  <Flower2 size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900">Kualitas Premium</h3>
                  <p className="text-zinc-500 text-sm">Produk artificial dengan detail realistis dan elegan.</p>
                </div>
              </motion.div>
              <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="flex items-start gap-4">
                <div className="p-3 bg-zinc-50 rounded-2xl text-brand-secondary">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900">Grosir & Eceran</h3>
                  <p className="text-zinc-500 text-sm">Melayani pembelian skala besar maupun satuan.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 overflow-hidden">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-[40px] overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?q=80&w=800" 
                    alt="Interior Showroom"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-brand-secondary text-white p-8 rounded-3xl shadow-2xl">
                  <span className="text-4xl font-bold heading-serif italic">Est. 2023</span>
                  <p className="text-emerald-100 text-xs mt-2 uppercase tracking-widest font-semibold text-center">Selvy Grosir</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-brand-accent font-bold uppercase tracking-wider text-sm">UMKM Lokal Mojokerto</span>
                <h2 className="heading-serif text-4xl md:text-5xl font-bold mt-4 mb-6 leading-tight">
                  Dedikasi Kami Untuk <br /> Keindahan Hunian Anda
                </h2>
                <div className="space-y-4 text-zinc-600 leading-relaxed">
                  <p>
                    Selvy Grosir adalah usaha UMKM yang fokus pada penyediaan furniture dan dekorasi tanaman artificial yang elegan. Berlokasi di Mojokerto, kami berkomitmen untuk menghadirkan produk berkualitas yang mampu mengubah atmosfer ruangan menjadi lebih segar dan berkelas.
                  </p>
                  <p>
                    Meskipun baru berdiri pada tahun 2023, kami telah dipercaya oleh ratusan pelanggan untuk mempercantik rumah, kantor, hingga cafe dengan sentuhan dekoratif yang timeless.
                  </p>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8">
                  <div>
                    <h4 className="font-bold text-zinc-900">Jenis Usaha</h4>
                    <p className="text-zinc-500 text-sm">Furniture & Dekorasi</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">Lokasi</h4>
                    <p className="text-zinc-500 text-sm">Mojokerto, Jawa Timur</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-24 bg-zinc-100/50">
          <div className="container mx-auto px-6 md:px-12 text-center mb-16">
            <motion.div {...fadeInUp}>
              <span className="text-brand-accent font-bold uppercase tracking-wider text-sm">Koleksi Terpopuler</span>
              <h2 className="heading-serif text-4xl md:text-5xl font-bold mt-4">Produk Unggulan</h2>
              <div className="w-20 h-1 bg-brand-secondary mx-auto mt-6 rounded-full"></div>
            </motion.div>
          </div>

          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {products.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  {...fadeInUp}
                  transition={{ delay: idx * 0.1 }}
                  className="group bg-white rounded-[32px] overflow-hidden border border-zinc-100 hover:shadow-2xl hover:shadow-zinc-200/50 transition-all flex flex-col h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="heading-serif text-xl font-bold text-zinc-900 leading-snug">{product.name}</h3>
                      <span className="bg-emerald-50 text-brand-secondary px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-zinc-500 text-sm mb-6 flex-grow leading-relaxed">
                      {product.description}
                    </p>
                    <button className="w-full py-3 rounded-2xl border border-zinc-200 font-semibold hover:bg-zinc-900 hover:text-white transition-colors flex items-center justify-center gap-2">
                      Pesan Sekarang <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Social Section */}
        <section id="contact" className="py-24 border-t border-zinc-100">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <motion.div {...fadeInUp} className="lg:col-span-1 space-y-8">
                <div>
                  <h2 className="heading-serif text-4xl font-bold mb-6">Hubungi Kami</h2>
                  <p className="text-zinc-500 mb-8">Punya pertanyaan atau ingin melakukan pemesanan? Admin kami siap melayani Anda.</p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-emerald-50 text-brand-secondary rounded-xl shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">WhatsApp</h4>
                      <p className="text-zinc-900 font-semibold">+62 812-3456-7890</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-emerald-50 text-brand-secondary rounded-xl shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Email Bisnis</h4>
                      <p className="text-zinc-900 font-semibold">kontak@selvygrosir.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-emerald-50 text-brand-secondary rounded-xl shrink-0">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Jam Operasional</h4>
                      <p className="text-zinc-900 font-semibold">Setiap Hari: 08.00 - 16.00</p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-zinc-200">
                  <h4 className="text-sm font-bold text-zinc-900 mb-4 tracking-tight">Sosial Media & Marketplace</h4>
                  <div className="flex gap-3">
                    <a href="#" className="p-3 bg-zinc-100 hover:bg-brand-secondary hover:text-white rounded-full transition-all" title="Instagram">
                      <Instagram size={20} />
                    </a>
                    <a href="#" className="p-3 bg-zinc-100 hover:bg-zinc-900 hover:text-white rounded-full transition-all" title="TikTok">
                      <Music size={20} />
                    </a>
                    <a href="#" className="p-3 bg-zinc-100 hover:bg-orange-500 hover:text-white rounded-full transition-all" title="Shopee">
                      <ShoppingBag size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Address / Map Placeholder */}
              <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="lg:col-span-2 space-y-6">
                <div className="bg-zinc-100 rounded-[40px] p-6 h-full flex flex-col">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-white text-brand-secondary rounded-xl shadow-sm shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Alamat Utama</h4>
                      <p className="text-zinc-900 font-medium leading-relaxed">
                        Dusun Sengon RT 003 RW 003, Desa Bandarasri, Kecamatan Ngoro, Kabupaten Mojokerto, Jawa Timur 61385
                      </p>
                    </div>
                  </div>
                  
                  {/* Fake Map Embed Placeholder */}
                  <div className="relative flex-grow bg-zinc-200 rounded-3xl overflow-hidden min-h-[300px]">
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                      <div className="w-16 h-16 bg-white/50 backdrop-blur rounded-full flex items-center justify-center mb-4">
                        <MapPin size={32} className="text-brand-secondary" />
                      </div>
                      <h3 className="font-bold text-zinc-900 mb-2">Lokasi Selvy Grosir</h3>
                      <p className="text-zinc-500 text-sm max-w-xs mb-6">Peta integrasi sedang dalam pengembangan untuk kenyamanan Anda.</p>
                      <button className="bg-brand-primary text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-zinc-800 transition-colors">
                        Buka di Google Maps <ExternalLink size={14} />
                      </button>
                    </div>
                    <img 
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200" 
                      alt="Map Texture"
                      className="w-full h-full object-cover opacity-20 grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-primary text-white py-12">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-secondary rounded-xl flex items-center justify-center text-white">
              <Flower2 size={24} />
            </div>
            <div>
              <span className="heading-serif font-bold text-xl leading-none">Selvy Grosir</span>
              <p className="text-zinc-400 text-[10px] uppercase tracking-[0.2em] mt-1 font-semibold">Furniture & Decoration</p>
            </div>
          </div>
          <div className="text-zinc-400 text-sm font-medium">
            &copy; 2026 Selvy Grosir. Seluruh Hak Cipta Dilindungi.
          </div>
          <div className="flex gap-6 text-xs uppercase tracking-widest font-bold text-zinc-300">
            <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
