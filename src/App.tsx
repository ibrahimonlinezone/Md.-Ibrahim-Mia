import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ExternalLink, 
  Github, 
  Twitter, 
  Instagram, 
  Mail, 
  Menu, 
  X,
  ChevronRight,
  Sparkles
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-black/5 py-3' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-sm rotate-45" />
          </div>
          <span>NOVA</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-black/60 hover:text-black transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-black/80 transition-all">
            Let's Talk
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-black/5 p-6 md:hidden flex flex-col gap-4 shadow-xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-black text-white px-5 py-3 rounded-xl text-center font-medium mt-2">
              Let's Talk
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-xs font-bold tracking-widest uppercase mb-6">
            <Sparkles size={12} />
            Available for new projects
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium leading-[0.9] tracking-tight mb-8">
            Crafting <br />
            <span className="italic text-black/40">Digital</span> <br />
            Experiences.
          </h1>
          <p className="max-w-xl text-lg md:text-xl text-black/60 leading-relaxed mb-10">
            Nova is a boutique design studio specializing in high-end digital products, 
            brand identities, and immersive web experiences.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="group bg-black text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-black/80 transition-all">
              View Our Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full font-medium border border-black/10 hover:bg-black/5 transition-all">
              Our Story
            </button>
          </div>
        </motion.div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-indigo-100/30 rounded-full blur-3xl -z-10" />
    </section>
  );
};

const ProjectCard = ({ title, category, image, index }: { title: string, category: string, image: string, index: number, key?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100 mb-6">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
            <ExternalLink size={20} />
          </div>
        </div>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-black/40 mb-1">{category}</p>
          <h3 className="text-2xl font-serif font-medium">{title}</h3>
        </div>
        <div className="p-2 rounded-full border border-black/5 group-hover:bg-black group-hover:text-white transition-all">
          <ChevronRight size={20} />
        </div>
      </div>
    </motion.div>
  );
};

const Work = () => {
  const projects = [
    { title: "Lumina Brand", category: "Identity", image: "https://picsum.photos/seed/lumina/800/1000" },
    { title: "Aether App", category: "UI/UX Design", image: "https://picsum.photos/seed/aether/800/1000" },
    { title: "Oasis Resort", category: "Web Design", image: "https://picsum.photos/seed/oasis/800/1000" },
    { title: "Vortex Motion", category: "Motion Graphics", image: "https://picsum.photos/seed/vortex/800/1000" },
  ];

  return (
    <section id="work" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-4">Selected Work</h2>
            <p className="text-black/60 max-w-md">A collection of our favorite projects where design meets purpose.</p>
          </div>
          <a href="#" className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
            View All Projects <ArrowRight size={16} />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 lg:gap-16">
          {projects.map((project, i) => (
            <ProjectCard 
              key={project.title} 
              title={project.title}
              category={project.category}
              image={project.image}
              index={i} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: "Brand Strategy", desc: "Defining the core essence of your brand to resonate with your audience." },
    { title: "Visual Identity", desc: "Creating memorable logos, color palettes, and typography systems." },
    { title: "Digital Design", desc: "Designing intuitive and beautiful interfaces for web and mobile apps." },
    { title: "Development", desc: "Building fast, responsive, and accessible websites using modern tech." },
  ];

  return (
    <section id="services" className="py-20 px-6 bg-black text-white rounded-[3rem] mx-4 my-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-medium mb-8">What we do best.</h2>
            <p className="text-white/60 text-lg mb-12 max-w-md">
              We help brands stand out in the digital noise by creating 
              meaningful connections through design and technology.
            </p>
            <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all">
              Our Process
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div key={service.title} className="p-8 rounded-3xl border border-white/10 hover:border-white/30 transition-colors">
                <span className="text-white/20 text-4xl font-serif mb-4 block">0{i + 1}</span>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <h2 className="text-5xl md:text-7xl font-serif font-medium mb-8 leading-tight">
              Let's create <br /> something <span className="italic text-black/30">iconic</span>.
            </h2>
            <a href="mailto:hello@nova.studio" className="text-2xl md:text-3xl font-medium underline underline-offset-8 hover:text-black/60 transition-colors">
              hello@nova.studio
            </a>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Social</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="flex items-center gap-2 text-black/60 hover:text-black transition-colors"><Instagram size={18} /> Instagram</a></li>
              <li><a href="#" className="flex items-center gap-2 text-black/60 hover:text-black transition-colors"><Twitter size={18} /> Twitter</a></li>
              <li><a href="#" className="flex items-center gap-2 text-black/60 hover:text-black transition-colors"><Github size={18} /> Github</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Office</h4>
            <address className="not-italic text-black/60 leading-relaxed">
              123 Design Avenue <br />
              Creative District <br />
              London, UK
            </address>
          </div>
        </div>
        
        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold tracking-tighter">
            <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-sm rotate-45" />
            </div>
            <span>NOVA</span>
          </div>
          <p className="text-sm text-black/40">© 2026 Nova Creative Studio. All rights reserved.</p>
          <div className="flex gap-8 text-sm font-medium text-black/40">
            <a href="#" className="hover:text-black transition-colors">Privacy</a>
            <a href="#" className="hover:text-black transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Services />
        
        {/* About / Stats Section */}
        <section id="about" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/studio/800/800" 
                  alt="Studio" 
                  className="rounded-3xl w-full aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-10 -right-10 hidden md:block w-48 h-48 bg-white p-8 rounded-3xl shadow-2xl border border-black/5">
                  <p className="text-4xl font-serif font-bold mb-2">12+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-black/40">Years of Experience</p>
                </div>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-black/40 mb-4 block">About Nova</span>
                <h2 className="text-4xl md:text-5xl font-serif font-medium mb-8">We believe design is the silent ambassador of your brand.</h2>
                <div className="space-y-6 text-black/60 text-lg leading-relaxed">
                  <p>
                    Founded in 2014, Nova has grown from a two-person workshop into a globally recognized 
                    creative studio. We've partnered with startups and Fortune 500 companies alike to 
                    solve complex problems through elegant design.
                  </p>
                  <p>
                    Our approach is rooted in minimalism and functionality. We strip away the unnecessary 
                    to reveal the core message, ensuring your brand speaks clearly and authentically.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-8 mt-12">
                  <div>
                    <p className="text-3xl font-serif font-bold mb-1">150+</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40">Projects Completed</p>
                  </div>
                  <div>
                    <p className="text-3xl font-serif font-bold mb-1">45</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40">Design Awards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto bg-indigo-600 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-serif font-medium mb-8">Ready to start your next project?</h2>
              <p className="text-white/80 text-lg mb-12 max-w-xl mx-auto">
                Join 50+ successful brands that have elevated their digital presence with Nova.
              </p>
              <button className="bg-white text-indigo-600 px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform">
                Get in Touch
              </button>
            </div>
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white rounded-full" />
              <div className="absolute bottom-10 right-10 w-96 h-96 border-4 border-white rounded-full" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
