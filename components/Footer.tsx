import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-20 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          {/* Branding */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-amber-900 rounded-lg flex items-center justify-center text-white">
                <i className="fas fa-hammer"></i>
              </div>
              <span className="text-2xl font-bold text-white serif tracking-tight">GRAIN AND GLORY</span>
            </Link>
            <p className="text-stone-400 leading-relaxed mb-8">
              Based in Kimberley, we create custom furniture, cabinets, and doors. Every design is personalized to tell your story.
            </p>
            <div className="flex gap-4">
              {['instagram', 'facebook-f', 'pinterest-p', 'whatsapp'].map(soc => (
                <a key={soc} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-900 transition-all hover:-translate-y-1">
                  <i className={`fab fa-${soc} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/" className="hover:text-amber-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-[10px] text-amber-900"></i> Home</Link></li>
              <li><Link to="/portfolio" className="hover:text-amber-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-[10px] text-amber-900"></i> Our Portfolio</Link></li>
              <li><Link to="/quote" className="hover:text-amber-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-[10px] text-amber-900"></i> Get a Quote</Link></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-[10px] text-amber-900"></i> Care Guide</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-[10px] text-amber-900"></i> Sustainability</a></li>
            </ul>
          </div>

          {/* Workshop Hours */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Workshop Hours</h4>
            <ul className="space-y-4 text-sm text-stone-400">
              <li className="flex justify-between"><span>Mon - Fri:</span> <span className="text-white">08:00 - 18:00</span></li>
              <li className="flex justify-between"><span>Saturday:</span> <span className="text-white">09:00 - 14:00</span></li>
              <li className="flex justify-between"><span>Sunday:</span> <span className="text-white">Closed (Rest Day)</span></li>
              <li className="mt-6 pt-6 border-t border-white/5 italic">
                Visits by appointment only to give each client our full attention.
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Contact & Location</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-900 transition-colors">
                  <i className="fas fa-map-marker-alt text-amber-700"></i>
                </div>
                <div>
                  <span className="block font-bold text-white mb-1">Our Studio</span>
                  870 Hamilton Masiza Street, <br/>Tswelelang, Kimberley, 8345
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-900 transition-colors">
                  <i className="fas fa-phone-alt text-amber-700"></i>
                </div>
                <div>
                  <span className="block font-bold text-white mb-1">Cell & WhatsApp</span>
                  067 134 7147
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-900 transition-colors">
                  <i className="fas fa-envelope text-amber-700"></i>
                </div>
                <div>
                  <span className="block font-bold text-white mb-1">Inquiries</span>
                  info@grainandglory.co.za
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="text-xs text-stone-500">
            <p>© {new Date().getFullYear()} GRAIN AND GLORY PTY LTD. Bespoke Carpentry & Design.</p>
            <p className="mt-1">FSC License: C012345 | Certified Master Craftsman</p>
          </div>
          <div className="flex gap-8 text-[10px] uppercase font-bold tracking-widest text-stone-600">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;