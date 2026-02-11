
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[85vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1581428982868-e410dd047a90?q=80&w=2000&auto=format&fit=crop" 
            alt="Woodworking workshop" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-start text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 max-w-2xl leading-tight">
            Handcrafted <span className="text-amber-400 italic">Furniture</span> for Modern Living
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-xl font-light">
            Each piece is a testament to timeless craftsmanship, sustainably sourced and built to last generations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/quote" 
              className="bg-amber-900 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-amber-800 transition-all shadow-xl hover:-translate-y-1"
            >
              Get Your Quote
            </Link>
            <Link 
              to="/portfolio" 
              className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-amber-900 font-bold tracking-widest uppercase text-sm">How We Work</span>
            <h2 className="text-4xl font-bold mt-2 text-stone-900 mb-4">The Journey of a Custom Piece</h2>
            <div className="w-20 h-1 bg-amber-900 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "We discuss your vision, dimensions, and functional needs to create a perfect blueprint.", icon: "fa-comments" },
              { step: "02", title: "Sourcing", desc: "Hand-picking the finest timber from sustainable forests, ensuring unique grain patterns.", icon: "fa-tree" },
              { step: "03", title: "Creation", desc: "Masterful cutting, joining, and assembly using traditional and modern techniques.", icon: "fa-tools" },
              { step: "04", title: "Refining", desc: "Multiple stages of hand-sanding followed by natural oil finishes for lasting beauty.", icon: "fa-sparkles" }
            ].map((item, idx) => (
              <div key={idx} className="relative p-8 rounded-2xl bg-stone-50 border border-stone-100 hover:border-amber-900/20 transition-all">
                <span className="text-6xl font-black text-stone-200 absolute -top-4 -right-2 select-none">{item.step}</span>
                <div className="text-amber-900 text-3xl mb-4"><i className={`fas ${item.icon}`}></i></div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values/Features */}
      <section className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Why Choose Artisan Oak?</h2>
            <div className="w-20 h-1 bg-amber-900 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow group text-center">
              <div className="w-16 h-16 bg-amber-50 text-amber-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-900 group-hover:text-white transition-colors">
                <i className="fas fa-leaf text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Sustainably Sourced</h3>
              <p className="text-stone-600 leading-relaxed">
                We only use FSC-certified timber and reclaim wood from local sources to minimize environmental impact and preserve our forests.
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow group text-center">
              <div className="w-16 h-16 bg-amber-50 text-amber-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-900 group-hover:text-white transition-colors">
                <i className="fas fa-pencil-ruler text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Bespoke Design</h3>
              <p className="text-stone-600 leading-relaxed">
                Every client is unique. We work closely with you to design furniture that fits your space, storage needs, and lifestyle perfectly.
              </p>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow group text-center">
              <div className="w-16 h-16 bg-amber-50 text-amber-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-900 group-hover:text-white transition-colors">
                <i className="fas fa-certificate text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Lifetime Guarantee</h3>
              <p className="text-stone-600 leading-relaxed">
                Built with robust mortise and tenon joinery, our pieces are designed to survive daily life and become family heirlooms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project Sneak Peek */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?q=80&w=1200&auto=format&fit=crop" 
                alt="Craftsman working" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-4 -left-4 bg-amber-900 text-white p-6 rounded-xl hidden lg:block">
                <span className="text-4xl font-bold">15+</span>
                <p className="text-xs uppercase tracking-widest font-bold">Years Experience</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-amber-900/20 rounded-2xl -z-0"></div>
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-amber-900 font-bold tracking-widest uppercase text-sm">About Our Craft</span>
            <h2 className="text-4xl font-bold mt-4 mb-6 leading-tight">Mastering the Art of Woodworking for Over 15 Years</h2>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              Founded by master carpenter Elias Thorne, Artisan Oak was born from a passion for bringing out the natural beauty in wood. We don't just build furniture; we tell stories through grain, texture, and form.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { label: "Dining Tables", icon: "fa-utensils" },
                { label: "Built-in Units", icon: "fa-th-large" },
                { label: "Bespoke Chairs", icon: "fa-chair" },
                { label: "Office Suites", icon: "fa-briefcase" },
              ].map((serv, i) => (
                <div key={i} className="flex items-center gap-3 text-stone-800 font-medium">
                  <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-amber-900 text-xs">
                    <i className={`fas ${serv.icon}`}></i>
                  </div>
                  {serv.label}
                </div>
              ))}
            </div>
            <Link to="/portfolio" className="inline-block bg-stone-900 text-white px-8 py-3 rounded-full font-bold hover:bg-stone-800 transition-colors shadow-lg">
              View Full Gallery <i className="fas fa-arrow-right ml-2"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-amber-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Client Stories</h2>
            <p className="text-amber-200">What it's like to have an Artisan Oak piece in your home.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Sarah Jenkins", role: "Interior Designer", quote: "The attention to detail on the dining table Elias built for my client was unmatched. Truly a master of his craft.", img: "https://i.pravatar.cc/150?u=sarah" },
              { name: "Mark Thompson", role: "Home Owner", quote: "Our built-in bookshelves transformed the entire living room. They look like they were always meant to be there.", img: "https://i.pravatar.cc/150?u=mark" },
              { name: "Linda Wu", role: "Local Business Owner", quote: "Professional, punctual, and highly skilled. The reclaimed desk he made for my studio is a conversation starter.", img: "https://i.pravatar.cc/150?u=linda" }
            ].map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full border-2 border-amber-400" />
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-xs text-amber-200">{t.role}</p>
                  </div>
                </div>
                <p className="italic text-stone-100 leading-relaxed">"{t.quote}"</p>
                <div className="mt-6 flex text-amber-400 text-xs gap-1">
                  {[...Array(5)].map((_, j) => <i key={j} className="fas fa-star"></i>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
