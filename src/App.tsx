import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  ChevronRight, 
  Star, 
  Check, 
  ShieldCheck, 
  Truck, 
  Heart, 
  Camera, 
  Zap, 
  ChevronDown,
  Menu,
  X,
  Plus,
  Minus,
  ShoppingBag
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-xl font-serif font-bold tracking-tight text-brand-dark">
          Luminate<span className="text-brand-primary">.</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-4 lg:space-x-8 text-[10px] font-bold uppercase tracking-widest text-brand-dark/70">
          <a href="#how-it-works" className="hover:text-brand-primary transition-colors">How it works</a>
          <a href="#perfect-for" className="hover:text-brand-primary transition-colors">Occasions</a>
          <a href="#configurator" className="bg-brand-dark text-white px-4 lg:px-5 py-2 rounded-full hover:bg-brand-primary transition-all">Create Yours</a>
        </div>

        <div className="flex items-center space-x-5">
          <button className="text-brand-dark/70 hover:text-brand-dark transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </button>
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-[#FDF8F6] flex items-center pt-20 overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] aspect-square border border-brand-dark rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[30%] aspect-square border border-brand-dark rounded-full" />
        <svg className="absolute top-1/2 left-1/4 w-32 h-32 text-brand-dark" viewBox="0 0 100 100">
          <path d="M10,50 Q30,20 50,50 T90,50" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.8fr] gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6">
              Handcrafted with Love
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-6 text-brand-dark tracking-tight">
              Wear the Moment <br />
              <span className="italic text-brand-primary">That Matters</span>
            </h1>
            <p className="text-sm text-brand-dark/60 mb-8 max-w-sm mx-auto md:mx-0 leading-relaxed">
              Turn your favorite photo into a hidden projection bracelet you can carry with you every day.
            </p>
            <div className="relative inline-block">
              <a 
                href="#configurator" 
                className="bg-brand-dark text-white px-8 py-3.5 rounded-full text-sm font-bold hover:bg-brand-primary transition-all flex items-center justify-center group"
              >
                Create Yours Now
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="absolute -right-12 top-0 hidden sm:block">
                <svg className="w-12 h-12 text-pink-200" viewBox="0 0 50 50">
                  <path d="M10,40 Q25,10 40,40" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Center Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative order-first md:order-none"
          >
            <div className="aspect-[4/5] max-w-[320px] lg:max-w-none mx-auto rounded-t-full rounded-b-[100px] overflow-hidden border-[1px] border-orange-200 p-2">
              <img 
                src="https://i.ibb.co/FLxdVYmV/Generated-Image-December-03-2025-7-31-PM.png" 
                className="w-full h-full object-cover rounded-t-full rounded-b-[90px]"
                alt="Product"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Right Content / Stats */}
          <div className="flex md:flex-col justify-center gap-8 md:gap-12 lg:space-y-12 md:col-span-2 lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center mb-4 border border-beige-200">
                <Truck className="w-5 h-5 text-brand-primary" />
              </div>
              <h3 className="text-2xl font-serif text-brand-dark">650k+</h3>
              <p className="text-[9px] text-brand-dark/40 font-bold uppercase tracking-widest">Product Delivered</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center mb-4 border border-beige-200">
                <div className="w-5 h-5 bg-pink-100 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />
                </div>
              </div>
              <h3 className="text-2xl font-serif text-brand-dark">100+</h3>
              <p className="text-[9px] text-brand-dark/40 font-bold uppercase tracking-widest">Cities and Areas</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Vertical Text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block">
        <span className="text-4xl font-serif uppercase tracking-[0.2em] text-transparent opacity-10 select-none" style={{ WebkitTextStroke: '1px #2c2420', writingMode: 'vertical-rl' }}>
          Luminate Keepsakes
        </span>
      </div>
    </section>
  );
};

const EmotionalHook = () => {
  return (
    <section className="py-20 bg-brand-dark text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative max-w-md mx-auto"
          >
            <img 
              src="https://i.ibb.co/mCXCNNGp/Generated-Image-December-14-2025-9-33-PM.png" 
              className="rounded-2xl shadow-xl"
              alt="Emotional Moment"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-primary rounded-full flex items-center justify-center p-4 text-center leading-tight font-serif italic text-base">
              Revealed only by light
            </div>
          </motion.div>
          
          <div className="pl-0 md:pl-8">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight tracking-tight">
              More Than Jewelry. <br />
              <span className="text-brand-primary italic">It’s a Memory.</span>
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed max-w-md">
              Every bracelet holds a hidden photo — revealed only when light shines through.
            </p>
            
            <div className="space-y-4">
              {['A child.', 'A partner.', 'A pet.', 'Someone you miss.'].map((text, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                  <span className="text-xl font-serif italic opacity-80">{text}</span>
                </motion.div>
              ))}
            </div>
            
            <p className="mt-10 text-base font-medium border-l border-brand-primary pl-5 py-1 italic opacity-90">
              Because the most powerful gifts aren’t expensive. They’re meaningful.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Step 1 – Upload Your Photo",
      desc: "Choose a clear, well-lit image of your favorite person, pet, or moment."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Step 2 – We Miniaturize & Seal",
      desc: "Your image is embedded inside a tiny projection lens by our master craftsmen."
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Step 3 – Shine Light & Reveal",
      desc: "Hold it to light or use your phone flashlight to project your memory anywhere."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif mb-4 tracking-tight">A Hidden Photo Inside Every Bracelet</h2>
          <p className="text-base text-brand-dark/60 italic">It feels like magic. But it’s personal.</p>
        </div>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-6 lg:p-8 rounded-2xl bg-beige-50 border border-beige-100 text-center hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-brand-primary text-white rounded-xl flex items-center justify-center mx-auto mb-6 shadow-md shadow-brand-primary/10">
                {React.cloneElement(step.icon as React.ReactElement, { className: "w-6 h-6" })}
              </div>
              <h3 className="text-xl font-serif mb-3">{step.title}</h3>
              <p className="text-sm text-brand-dark/70 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const UseCases = () => {
  const cases = [
    "Anniversaries", "Mother’s Day", "Birthdays", 
    "Memorial Keepsakes", "Long Distance Relationships", "Best Friends"
  ];

  return (
    <section id="perfect-for" className="py-20 bg-beige-100">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-10 tracking-tight">Perfect For</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cases.map((item, i) => (
                <div key={i} className="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-beige-200/50">
                  <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-brand-dark/80">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <a href="#configurator" className="inline-flex items-center text-brand-primary font-bold text-base hover:underline">
                Create a Bracelet They’ll Never Forget
                <ChevronRight className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="relative max-w-md mx-auto">
            <img 
              src="https://i.ibb.co/23wLw3bS/Generated-Image-December-13-2025-7-56-PM.png" 
              className="rounded-2xl shadow-xl rotate-2 hover:rotate-0 transition-transform duration-500"
              alt="Gift Giving"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductConfigurator = () => {
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [giftMessage, setGiftMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('Photo must be under 10MB');
        return;
      }
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
      setError('');
    }
  };

  const handleSubmitInquiry = async () => {
    if (!name || !email || !phone || !photo) {
      setError('Please fill in all required fields and upload a photo');
      return;
    }

    setIsUploading(true);
    setError('');

    try {
      // 1. Upload Photo
      const formData = new FormData();
      formData.append('photo', photo);
      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const { url: photoUrl } = await uploadRes.json();

      // 2. Submit Inquiry
      const inquiryRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          photoUrl,
          message: giftMessage,
        }),
      });
      
      if (inquiryRes.ok) {
        setSuccess(true);
      } else {
        throw new Error('Failed to submit inquiry');
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  if (success) {
    return (
      <section id="configurator" className="py-12 bg-white flex items-center">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-md mx-auto bg-beige-50 p-12 rounded-[32px] border border-beige-200 shadow-xl">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-serif mb-4">Inquiry Received!</h2>
            <p className="text-brand-dark/60 mb-8">
              Thank you for your interest. We've received your details and will contact you shortly.
            </p>
            <button 
              onClick={() => setSuccess(false)}
              className="bg-brand-dark text-white px-8 py-3 rounded-full font-bold hover:bg-brand-primary transition-all"
            >
              Back to Form
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="configurator" className="py-12 lg:py-20 bg-white flex items-center">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-beige-50 rounded-[32px] overflow-hidden border border-beige-200 shadow-xl flex flex-col md:flex-row">
          <div className="grid md:grid-cols-2 w-full">
            {/* Left Side: Visual / Info */}
            <div className="p-8 lg:p-12 bg-beige-100 flex flex-col justify-center items-center text-center">
              <div className="relative w-full aspect-square max-w-[200px] lg:max-w-[240px] mb-8">
                <AnimatePresence mode="wait">
                  <motion.img 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    src="https://i.ibb.co/FLxdVYmV/Generated-Image-December-03-2025-7-31-PM.png" 
                    className="w-full h-full object-cover rounded-2xl shadow-lg"
                    alt="Product Preview"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                {photoPreview && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute bottom-4 right-4 w-16 h-16 rounded-full border-2 border-white shadow-lg overflow-hidden"
                  >
                    <img src={photoPreview} className="w-full h-full object-cover" alt="Uploaded" />
                  </motion.div>
                )}
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-serif">Custom Keepsake</h3>
                <p className="text-sm text-brand-dark/60 max-w-xs">
                  Your personal photo sealed inside a projection lens. Handmade. Meaningful. One of a kind.
                </p>
              </div>
            </div>

            {/* Right Side: Contact Form */}
            <div className="p-8 lg:p-12 bg-white">
              <div className="mb-8">
                <h2 className="text-3xl font-serif mb-2 tracking-tight">Send an Inquiry</h2>
                <p className="text-xs text-brand-dark/60 italic">Fill in your details and we'll get back to you.</p>
              </div>

              <div className="space-y-6">
                {/* Personal Details */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 mb-2">Full Name *</label>
                    <input 
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full p-3.5 rounded-xl border border-beige-200 focus:border-brand-primary outline-none transition-all text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 mb-2">Email *</label>
                      <input 
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email"
                        className="w-full p-3.5 rounded-xl border border-beige-200 focus:border-brand-primary outline-none transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 mb-2">Phone *</label>
                      <input 
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your phone"
                        className="w-full p-3.5 rounded-xl border border-beige-200 focus:border-brand-primary outline-none transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Photo Upload */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 mb-2">Upload Your Photo *</label>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handlePhotoChange}
                    accept="image/*"
                    className="hidden"
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      "w-full p-6 rounded-xl border border-dashed transition-all flex flex-col items-center justify-center space-y-3 group",
                      photo ? "border-green-500 bg-green-50" : "border-beige-200 hover:border-brand-primary bg-beige-50"
                    )}
                  >
                    {photo ? (
                      <>
                        <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center">
                          <Check className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm text-green-700">{photo.name}</span>
                        <span className="text-[10px] text-green-600">Click to change</span>
                      </>
                    ) : (
                      <>
                        <div className="w-10 h-10 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Upload className="w-5 h-5" />
                        </div>
                        <div className="text-center">
                          <span className="block font-bold text-sm text-brand-dark">Choose a clear image</span>
                          <span className="text-[10px] text-brand-dark/40">JPG, PNG up to 10MB</span>
                        </div>
                      </>
                    )}
                  </button>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 mb-2">Message (Optional)</label>
                  <textarea 
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    placeholder="Tell us more about your custom piece..."
                    className="w-full p-3.5 rounded-xl border border-beige-200 focus:border-brand-primary outline-none transition-all min-h-[100px] text-sm resize-none"
                  />
                </div>

                {/* CTA */}
                <div className="pt-4">
                  {error && <p className="text-red-500 text-[11px] font-bold mb-3 flex items-center"><X className="w-3.5 h-3.5 mr-1.5" /> {error}</p>}
                  <button 
                    onClick={handleSubmitInquiry}
                    disabled={isUploading}
                    className={cn(
                      "w-full py-4 rounded-full text-base font-bold transition-all flex items-center justify-center space-x-2 shadow-lg",
                      isUploading ? "bg-brand-dark/50 cursor-not-allowed" : "bg-brand-dark text-white hover:bg-brand-primary"
                    )}
                  >
                    {isUploading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const reviews = [
    {
      name: "Sarah M.",
      text: "I gave this to my mom with a photo of her and my dad. She cried. Best gift I've ever given.",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "James L.",
      text: "The quality is amazing. The projection is crystal clear. My girlfriend carries our dog's photo everywhere now.",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Elena R.",
      text: "Perfect memorial keepsake for my grandmother. It's subtle but so powerful when you see the photo.",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <section className="py-20 bg-beige-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif mb-4 tracking-tight">Thousands of Memories, One Bracelet at a Time</h2>
          <div className="flex justify-center items-center space-x-2 text-yellow-500">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            <span className="text-brand-dark text-sm font-bold ml-2">4.9/5 Rating</span>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-beige-100"
            >
              <div className="flex items-center space-x-3 mb-4">
                <img src={review.img} className="w-10 h-10 rounded-full object-cover" alt={review.name} />
                <span className="font-bold text-sm text-brand-dark">{review.name}</span>
              </div>
              <p className="text-sm text-brand-dark/70 italic leading-relaxed">"{review.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How do I see the photo?",
      a: "Shine light through the lens bead or use your phone flashlight to project it onto a wall. You can also look directly into the bead."
    },
    {
      q: "What photo works best?",
      a: "Clear, centered, well-lit images work best. Try to avoid photos with too much background detail."
    },
    {
      q: "How long does it take?",
      a: "Each bracelet is handcrafted with care. Production takes 3-5 business days, and shipping takes another 3-7 days depending on location."
    },
    {
      q: "Is it waterproof?",
      a: "It is water-resistant, but we recommend removing it before swimming or showering to preserve the metal finish and lens clarity."
    },
    {
      q: "Can I return it?",
      a: "Since each bracelet is custom-made with your personal photo, we cannot accept returns. However, we guarantee quality and will fix any manufacturing issues."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-serif mb-12 text-center tracking-tight">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-beige-100">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex justify-between items-center text-left group"
              >
                <span className="text-lg font-serif group-hover:text-brand-primary transition-colors">{faq.q}</span>
                <ChevronDown className={cn("w-5 h-5 transition-transform opacity-30", openIndex === i && "rotate-180 opacity-100")} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-sm text-brand-dark/60 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="text-2xl font-serif font-bold mb-4">Luminate<span className="text-brand-primary">.</span></div>
            <p className="text-white/50 max-w-sm mb-6 text-sm">
              Wear the moment that matters. We turn your favorite memories into hidden projection jewelry you can carry forever.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholder */}
              <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-primary transition-colors cursor-pointer" />
              <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-primary transition-colors cursor-pointer" />
              <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-primary transition-colors cursor-pointer" />
            </div>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-[10px] mb-6 opacity-50">Shop</h4>
            <ul className="space-y-3 text-white/70 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">All Bracelets</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bundle & Save</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-[10px] mb-6 opacity-50">Support</h4>
            <ul className="space-y-3 text-white/70 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/30">
          <p>© 2024 Luminate Keepsakes. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Admin Dashboard ---

const AdminDashboard = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/orders')
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center text-sm">Loading orders...</div>;

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-serif tracking-tight">Inquiry Dashboard</h1>
          <a href="/" className="text-brand-primary font-bold hover:underline flex items-center text-xs uppercase tracking-widest">
            <ChevronRight className="w-3 h-3 rotate-180 mr-2" />
            Back to Site
          </a>
        </div>
        
        <div className="grid gap-4">
          {orders.length === 0 ? (
            <div className="p-16 text-center bg-beige-50 rounded-2xl border border-beige-200 text-brand-dark/40 italic text-sm">
              No inquiries yet.
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="bg-beige-50 p-6 rounded-2xl border border-beige-200 flex flex-col md:flex-row gap-6 items-start">
                <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-white shadow-md flex-shrink-0">
                  <img src={order.photo_url} className="w-full h-full object-cover" alt="Inquiry Photo" />
                </div>
                <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <div>
                      <span className="block text-[8px] font-bold uppercase tracking-widest text-brand-dark/40 mb-1">Contact Details</span>
                      <p className="font-bold text-xs">{order.name}</p>
                      <p className="text-xs text-brand-dark/60">{order.email}</p>
                      <p className="text-xs text-brand-dark/60">{order.phone}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <span className="block text-[8px] font-bold uppercase tracking-widest text-brand-dark/40 mb-1">Date</span>
                      <span className="text-xs">{new Date(order.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-widest text-brand-dark/40 mb-1">Message</span>
                    <p className="text-xs text-brand-dark/70 italic leading-relaxed">
                      {order.message || "No message provided."}
                    </p>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest",
                    order.status === 'pending' ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"
                  )}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isAdmin, setIsAdmin] = useState(window.location.pathname === '/admin');

  useEffect(() => {
    const handleLocationChange = () => {
      setIsAdmin(window.location.pathname === '/admin');
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  if (isAdmin) return <AdminDashboard />;

  return (
    <div className="min-h-screen selection:bg-brand-primary/30">
      <Navbar />
      <Hero />
      <EmotionalHook />
      <HowItWorks />
      <UseCases />
      <ProductConfigurator />
      <SocialProof />
      <FAQ />
      
      {/* Final CTA */}
      <section className="py-20 bg-brand-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif mb-6 tracking-tight">Give a Gift They’ll Treasure Forever.</h2>
          <p className="text-lg mb-10 opacity-80 italic">Create Yours Today.</p>
          <a 
            href="#configurator" 
            className="inline-block bg-white text-brand-primary px-10 py-4 rounded-full text-lg font-bold hover:bg-brand-dark hover:text-white transition-all shadow-lg"
          >
            Start Your Creation
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
