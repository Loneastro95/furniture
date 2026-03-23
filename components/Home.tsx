import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const services = [
    "Furniture",
    "Cabinets",
    "Doors",
    "Custom Projects",
    "Tiling",
    "Ceiling"
  ];

  const features = [
    {
      title: "Custom Designs",
      desc: "Each project is tailored to the client’s vision with detailed drawings before construction.",
      icon: "fa-pencil-ruler"
    },
    {
      title: "Precision Craftsmanship",
      desc: "We ensure accurate measurements and finishes that meet your expectations.",
      icon: "fa-tools"
    },
    {
      title: "Client-Centered Approach",
      desc: "We work closely with you from concept to completion to bring your ideas to life.",
      icon: "fa-handshake"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Interior Designer",
      quote: "The custom cabinet set exceeded all expectations. Every detail matched the client's vision perfectly.",
      img: "https://i.pravatar.cc/150?u=sarah"
    },
    {
      name: "Mark Thompson",
      role: "Home Owner",
      quote: "Our bespoke dining table transformed our living room. Truly unique craftsmanship.",
      img: "https://i.pravatar.cc/150?u=mark"
    },
    {
      name: "Linda Wu",
      role: "Local Business Owner",
      quote: "Professional, punctual, and highly skilled. The work is always top-notch.",
      img: "https://i.pravatar.cc/150?u=linda"
    }
  ];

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
            GRAIN AND GLORY PTY LTD: <span className="text-amber-400 italic">Where Wood Tells a Story</span>
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-xl font-light">
            Custom furniture, cabinets, doors, and more—every design tailored to your vision, from paper to finished piece.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/quote" 
              className="bg-amber-900 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-amber-800 transition-all shadow-xl hover:-translate-y-1"
            >
              Request a Quote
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

      {/* Services Section */}
      <section className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Our Services</h2>
            <p className="text-stone-600">We specialize in high-quality custom woodworking for homes, offices, and shops.</p>
            <div className="w-20 h-1 bg-amber-900 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center text-amber-900 text-2xl rounded-full bg-amber-50">
                  <i className="fas fa-check"></i>
                </div>
                <h3 className="font-bold text-xl">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Why Choose Us?</h2>
            <div className="w-20 h-1 bg-amber-900 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feat, i) => (
              <div key={i} className="bg-stone-50 p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow group text-center">
                <div className="w-16 h-16 bg-amber-50 text-amber-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-900 group-hover:text-white transition-colors">
                  <i className={`fas ${feat.icon} text-2xl`}></i>
                </div>
                <h3 className="text-2xl font-bold mb-4">{feat.title}</h3>
                <p className="text-stone-600 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-amber-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Client Stories</h2>
            <p className="text-amber-200">What it's like to work with GRAIN AND GLORY PTY LTD.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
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

      {/* Contact / Call to Action */}
      <section className="py-24 bg-stone-50 text-stone-900 text-center">
        <h2 className="text-4xl font-bold mb-4">Start Your Project Today</h2>
        <p className="mb-6">Call or WhatsApp us at <a href="tel:0671347147" className="text-amber-900 font-bold">067 134 7147</a> to discuss your custom furniture needs.</p>
        <Link to="/quote" className="bg-amber-900 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-amber-800 transition-all shadow-xl">
          Request a Quote
        </Link>
      </section>
    </div>
  );
};

export default Home;