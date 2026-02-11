
import React, { useState } from 'react';
import { QuoteRequest, AIResponse } from '../types';
import { analyzeQuoteRequest } from '../services/geminiService';

const QuoteForm: React.FC = () => {
  const [formData, setFormData] = useState<QuoteRequest>({
    fullName: '',
    email: '',
    furnitureType: '',
    material: '',
    dimensions: '',
    description: '',
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<AIResponse | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || !formData.furnitureType) {
      alert("Please provide the furniture type and a brief description first.");
      return;
    }
    
    setIsAnalyzing(true);
    const feedback = await analyzeQuoteRequest(formData);
    setAiFeedback(feedback);
    setIsAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <i className="fas fa-check text-4xl"></i>
        </div>
        <h2 className="text-4xl font-bold mb-4 serif">Request Received!</h2>
        <p className="text-lg text-stone-600 mb-10 leading-relaxed">
          Thank you, {formData.fullName}. Your vision has been shared with Elias Thorne. We'll review your details—along with the AI craftsman's insights—and get back to you within 2 business days.
        </p>
        <div className="p-8 bg-stone-100 rounded-2xl mb-10 text-left">
          <h4 className="font-bold mb-4">What's Next?</h4>
          <ol className="space-y-4 text-stone-600 text-sm">
            <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-amber-900 text-white flex items-center justify-center flex-shrink-0 text-xs">1</span> We'll send a confirmation email with a summary of your request.</li>
            <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-amber-900 text-white flex items-center justify-center flex-shrink-0 text-xs">2</span> We may ask for photos of the space where the piece will live.</li>
            <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-amber-900 text-white flex items-center justify-center flex-shrink-0 text-xs">3</span> A formal quote and estimated start date will be provided.</li>
          </ol>
        </div>
        <button 
          onClick={() => window.location.hash = '/'}
          className="bg-amber-900 text-white px-10 py-4 rounded-full font-bold hover:bg-amber-800 transition-all shadow-xl"
        >
          Return to Workshop Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <h1 className="text-5xl font-bold mb-6 serif">Start Your Project</h1>
          <p className="text-stone-600 text-lg mb-10 leading-relaxed">
            Every masterpiece begins with a conversation. Tell us about your space, your aesthetic preferences, and how you plan to use this piece.
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 space-y-6">
              <h3 className="text-xl font-bold border-b border-stone-100 pb-4">Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Full Name</label>
                  <input
                    required
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-900 focus:border-transparent outline-none transition-all"
                    placeholder="E.g. Alexander Hamilton"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Email Address</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-900 focus:border-transparent outline-none transition-all"
                    placeholder="alex@hamilton.com"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 space-y-6">
              <h3 className="text-xl font-bold border-b border-stone-100 pb-4">Project Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Type of Furniture</label>
                  <select
                    required
                    name="furnitureType"
                    value={formData.furnitureType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-900 focus:border-transparent outline-none bg-white font-medium"
                  >
                    <option value="">Select...</option>
                    <option value="Dining Table">Dining Table</option>
                    <option value="Coffee Table">Coffee Table</option>
                    <option value="Bookshelf">Bookshelf / Built-in</option>
                    <option value="Cabinet">Storage Cabinet</option>
                    <option value="Bed Frame">Bed Frame</option>
                    <option value="Desk">Work Desk</option>
                    <option value="Other">Other (Custom Project)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Rough Dimensions (L x W x H)</label>
                  <input
                    type="text"
                    name="dimensions"
                    value={formData.dimensions}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-900 focus:border-transparent outline-none transition-all"
                    placeholder="E.g. 200cm x 90cm x 75cm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Material Preference (Optional)</label>
                <input
                  type="text"
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-900 focus:border-transparent outline-none transition-all"
                  placeholder="E.g. European Oak, Reclaimed Pine, Dark Walnut"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Vision & Functional Requirements</label>
                <textarea
                  required
                  name="description"
                  rows={5}
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-900 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Describe your project... E.g. 'A 6-seater dining table with a minimalist aesthetic, durable for family use, potentially with breadboard ends.'"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className={`flex-1 flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-bold transition-all shadow-md active:scale-95 ${
                  isAnalyzing ? 'bg-stone-200 text-stone-500 cursor-not-allowed' : 'bg-stone-900 text-white hover:bg-stone-800'
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <i className="fas fa-circle-notch animate-spin"></i> Analyzing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-wand-magic-sparkles text-amber-400"></i> Get Craft Insight
                  </>
                )}
              </button>
              
              <button
                type="submit"
                className="flex-1 px-8 py-5 bg-amber-900 text-white rounded-2xl font-bold hover:bg-amber-800 transition-all shadow-xl active:scale-95 border-2 border-amber-900"
              >
                Submit Project Request
              </button>
            </div>
          </form>

          {/* FAQs Section */}
          <div className="mt-24">
            <h2 className="text-3xl font-bold mb-10 serif">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {[
                { q: "How long does a typical build take?", a: "Once the design is finalized, most pieces take 4-8 weeks depending on the complexity and wood drying requirements." },
                { q: "Do you offer delivery and installation?", a: "Yes, we handle professional delivery and on-site assembly for all local orders. Long-distance shipping is also available." },
                { q: "Can you replicate a design from a photo?", a: "We use photos as inspiration, but we always add our unique Artisan Oak touches to ensure structural integrity and original artistry." }
              ].map((faq, i) => (
                <div key={i} className="bg-stone-50 p-6 rounded-2xl border border-stone-100">
                  <h4 className="font-bold text-stone-900 mb-2">Q: {faq.q}</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insight Column */}
        <div className="lg:col-span-5 relative">
          <div className="sticky top-28 space-y-8">
            <div className="bg-white rounded-3xl p-10 border-2 border-amber-900/10 shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-900/5 -translate-y-1/2 translate-x-1/2 rounded-full"></div>
              
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 serif">
                <i className="fas fa-sparkles text-amber-600"></i>
                AI Estimator Insight
              </h3>

              {aiFeedback ? (
                <div className="space-y-8 animate-in slide-in-from-right duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-amber-900 flex-shrink-0">
                      <i className="fas fa-gauge-high"></i>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-stone-400 mb-1">Complexity Level</h4>
                      <p className="text-stone-900 font-bold text-lg">{aiFeedback.estimatedDifficulty}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-amber-900 flex-shrink-0">
                      <i className="fas fa-tree"></i>
                    </div>
                    <div className="w-full">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-stone-400 mb-2">Best Wood Candidates</h4>
                      <div className="flex flex-wrap gap-2">
                        {aiFeedback.suggestedWoods.map(wood => (
                          <span key={wood} className="bg-stone-900 text-stone-100 px-4 py-1.5 rounded-lg text-xs font-bold">
                            {wood}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-amber-900 flex-shrink-0">
                      <i className="fas fa-calendar-alt"></i>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-stone-400 mb-1">Projected Timeline</h4>
                      <p className="text-stone-800 font-medium leading-relaxed">{aiFeedback.approximateTimeline}</p>
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-100 p-8 rounded-2xl relative shadow-inner">
                    <div className="absolute top-4 right-4 text-amber-200/50">
                      <i className="fas fa-quote-right text-4xl"></i>
                    </div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-amber-900/50 mb-3">Master Carpenter Tip</h4>
                    <p className="text-amber-900 italic font-medium leading-relaxed text-lg">"{aiFeedback.advice}"</p>
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center text-stone-300">
                  <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i className="fas fa-pencil-ruler text-4xl opacity-20"></i>
                  </div>
                  <p className="text-stone-400 font-medium px-8">
                    Describe your dream project on the left to unlock an instant artisan assessment of materials and timeline.
                  </p>
                </div>
              )}
            </div>

            <div className="bg-stone-900 text-white rounded-3xl p-8 shadow-xl">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <i className="fas fa-shield-check text-green-400"></i>
                Our Commitment
              </h4>
              <p className="text-xs text-stone-400 leading-relaxed">
                We respect your privacy and provide no-obligation insights. By submitting, you're starting a dialogue with a real person, not an automated sales machine.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuoteForm;
