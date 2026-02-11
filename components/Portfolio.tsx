
import React, { useState } from 'react';
// Import Link from react-router-dom to fix the reference error on lines 121 and 123
import { Link } from 'react-router-dom';
import { FurnitureItem } from '../types';

const portfolioData: FurnitureItem[] = [
  { id: '1', title: 'The Highland Oak Table', category: 'Tables', description: 'Hand-planed oak dining table with live edge details and steel legs.', imageUrl: 'https://images.unsplash.com/photo-1577145000247-a4b1908d9bc3?q=80&w=800&auto=format&fit=crop' },
  { id: '2', title: 'Nordic Walnut Bench', category: 'Seating', description: 'Minimalist walnut bench with hand-turned legs and dovetail joints.', imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800&auto=format&fit=crop' },
  { id: '3', title: 'Heritage Bookshelf', category: 'Storage', description: 'Modular solid cherry bookshelf with integrated LED lighting.', imageUrl: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=800&auto=format&fit=crop' },
  { id: '4', title: 'Executive Cedar Desk', category: 'Office', description: 'Modern desk with hidden cable management and aromatic cedar inlays.', imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=800&auto=format&fit=crop' },
  { id: '5', title: 'Linen Collection Chair', category: 'Seating', description: 'Traditional joinery chair with premium upholstery and oak frame.', imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=800&auto=format&fit=crop' },
  { id: '6', title: 'Modernist Sideboard', category: 'Storage', description: 'Sleek white oak sideboard with push-to-open doors and adjustable shelves.', imageUrl: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800&auto=format&fit=crop' },
  { id: '7', title: 'Coffee Table No. 4', category: 'Tables', description: 'Circular ash wood coffee table with a unique tripod base.', imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop' },
  { id: '8', title: 'Study Console', category: 'Office', description: 'Minimalist console desk for compact home offices, made from maple.', imageUrl: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800&auto=format&fit=crop' },
];

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  const categories = ['All', 'Tables', 'Seating', 'Storage', 'Office'];

  const filteredItems = activeTab === 'All' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activeTab);

  return (
    <div className="py-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Our Portfolio</h1>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            A curated gallery of our recent commissions, from monolithic dining tables to delicate office accents.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeTab === cat 
                  ? 'bg-amber-900 text-white shadow-lg scale-105' 
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredItems.map(item => (
            <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-stone-100">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-stone-900 px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">View Details</span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 px-3 py-1 rounded-md">{item.category}</span>
                  <span className="text-xs text-stone-400 font-medium">Bespoke #0{item.id}</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 serif">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Timber Guide Section */}
        <div className="bg-stone-900 text-white rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
            <i className="fas fa-tree text-[20rem] translate-x-20 -translate-y-20"></i>
          </div>
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl font-bold mb-8 serif">Timber Selection Guide</h2>
            <p className="text-stone-400 mb-10 leading-relaxed">
              Choosing the right wood is the most important decision in the process. Each species brings its own personality, durability, and tone to your home.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-amber-800 flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-lg mb-1">American White Oak</h4>
                  <p className="text-xs text-stone-400 leading-relaxed">Extremely durable, classic prominent grain. Ideal for heavy-use dining tables and flooring.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#43302b] flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Black Walnut</h4>
                  <p className="text-xs text-stone-400 leading-relaxed">Luxurious chocolate tones with striking grain patterns. Perfect for statement office furniture.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#7b3e2a] flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Wild Cherry</h4>
                  <p className="text-xs text-stone-400 leading-relaxed">Slightly softer with warm red undertones that deepen beautifully with age and sunlight.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#c19a6b] flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Hard Maple</h4>
                  <p className="text-xs text-stone-400 leading-relaxed">Bright, creamy color with subtle grain. Exceptionally hard and resistant to abrasion.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <Link to="/quote" className="text-amber-400 font-bold border-b border-amber-400 pb-1 hover:text-amber-300 transition-colors">
                Unsure which to choose? Ask us in your quote request →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
