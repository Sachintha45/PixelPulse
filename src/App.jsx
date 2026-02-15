import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import {
    Instagram, Facebook, Play, X, ArrowRight, Menu, Mail,
    Camera, Film, GraduationCap, Heart, ChevronRight
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Refined Utility
function cn(...inputs) {
    return twMerge(clsx(inputs));
}

// --- Premium Components ---

const GrainOverlay = () => (
    <div className="fixed inset-0 z-[999] pointer-events-none opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <filter id="noiseFilter">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
    </div>
);

const CustomCursor = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };
        const handleMouseOver = (e) => {
            const target = e.target;
            if (target.closest('a, button, .clickable, input, select, textarea')) setIsHovering(true);
            else setIsHovering(false);
        };
        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseover', handleMouseOver);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isVisible]);

    const smoothX = useSpring(mousePos.x, { damping: 20, stiffness: 250 });
    const smoothY = useSpring(mousePos.y, { damping: 20, stiffness: 250 });

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 w-12 h-12 rounded-full border border-white/20 z-[9999] pointer-events-none mix-blend-difference"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: '-50%',
                    translateY: '-50%',
                    opacity: isVisible ? 1 : 0
                }}
                animate={{
                    scale: isHovering ? 2.5 : isClicking ? 0.8 : 1,
                    backgroundColor: isHovering ? 'rgba(255,255,255,0.1)' : 'transparent',
                }}
                transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.5 }}
            />
            <motion.div
                className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full z-[9999] pointer-events-none"
                style={{
                    x: mousePos.x,
                    y: mousePos.y,
                    translateX: '-50%',
                    translateY: '-50%',
                    opacity: isVisible ? 1 : 0
                }}
            />
        </>
    );
};

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 100);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Gallery', href: '#gallery' },
        { name: 'About Us', href: '#experience' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <nav className={cn(
            "fixed top-0 left-0 w-full z-[100] transition-all duration-700 py-10 px-8",
            scrolled ? "bg-dark/80 backdrop-blur-2xl py-6" : "bg-transparent"
        )}>
            <div className="max-w-[1700px] mx-auto flex justify-between items-center">
                <motion.a
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    href="#"
                    className="font-heading text-2xl font-extrabold tracking-tighter"
                >
                    PIXEL<span className="text-white/30 font-light">PULSE</span>
                </motion.a>

                <div className="hidden md:flex gap-16 items-center">
                    {navLinks.map((item, i) => (
                        <motion.a
                            key={item.name}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            href={item.href}
                            className="group relative text-[14px] uppercase tracking-[0.3em] font-medium text-white/50 hover:text-white transition-all overflow-hidden"
                        >
                            <span className="block transition-transform duration-500 group-hover:-translate-y-full">{item.name}</span>
                            <span className="absolute top-full left-0 block transition-transform duration-500 group-hover:-translate-y-full text-white">{item.name}</span>
                        </motion.a>
                    ))}
                    <motion.a
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        href="#contact"
                        className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] rounded-full hover:invert transition-all active:scale-95"
                    >
                        Inquire Now
                    </motion.a>
                </div>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white/70 hover:text-white"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-0 left-0 w-full h-screen bg-dark flex flex-col items-center justify-center gap-12 z-[-1]"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="font-heading text-5xl font-bold hover:text-white/50 transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 800], [0, 300]);
    const opacity = useTransform(scrollY, [0, 600], [1, 0]);

    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = [
        "/assets/images/1 (13).jpg",
        "/assets/images/1 (14).jpg",
        "/assets/images/1 (10).jpg"
    ];

    useEffect(() => {
        const timer = setInterval(() => setCurrentSlide(s => (s + 1) % slides.length), 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={currentSlide}
                        src={slides[currentSlide]}
                        alt="Background"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 0.7, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="w-full h-full object-cover contrast-110"
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-black/40" />
            </motion.div>

            <div className="relative z-10 text-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-12"
                >
                    <motion.span
                        animate={{ y: [0, -8, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="inline-block text-sm uppercase tracking-[0.8em] text-white/50 mb-8"
                    >
                        {/* Est. MMXXVI — Creative Studio */}
                    </motion.span>
                    <h1 className="font-heading text-[clamp(2.2rem,6vw,4.5rem)] leading-[1.1] uppercase flex flex-col items-center">
                        <span className="font-black tracking-tighter text-white">Your Story,</span>
                        <span className="font-light tracking-[0.3em] text-white/30 mt-2">Told Through Our Lens</span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1.5 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-12"
                >
                    <p className="max-w-md text-white/60 text-lg font-light leading-relaxed tracking-wider">
                        Capturing the unique pulse of every moment through cinematic photography across graduations, events, and high-end branding in Sri Lanka.
                    </p>
                    <motion.a
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        href="#gallery"
                        className="group relative flex items-center gap-6 clickable"
                    >
                        <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500 overflow-hidden">
                            <ArrowRight className="text-white group-hover:text-black transition-transform duration-500 -translate-x-1 group-hover:translate-x-0" size={24} />
                        </div>
                        <span className="text-xs uppercase tracking-[0.4em] font-bold group-hover:translate-x-2 transition-transform duration-500">View Stories</span>
                    </motion.a>
                </motion.div>
            </div>

            <motion.div
                animate={{ y: [0, 15, 0], opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
            >
                <div className="w-[1px] h-20 bg-gradient-to-b from-white/30 via-white/10 to-transparent" />
            </motion.div>
        </section>
    );
};

const PortfolioItem = ({ item, index, onClick }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onClick(item)}
            className={cn(
                "group relative overflow-hidden rounded-2xl cursor-none mb-10 clickable bg-card",
                item.large ? "aspect-[4/6]" : "aspect-[1/1]"
            )}
        >
            <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-10">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="text-white/40 text-[12px] uppercase tracking-[0.3em] mb-4 block">{item.category}</span>
                    <h3 className="font-heading text-3xl font-bold tracking-tight mb-6">{item.title}</h3>
                    <div className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold">
                        Explore Project <ChevronRight size={14} />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedItem, setSelectedItem] = useState(null);

    const categories = ['All', 'Events', 'Graduation', 'Shoots', 'Branding'];
    const items = [
        // --- FEATURED (Shows in 'All' Section) ---
        { id: 1, src: '/assets/images/1 (17).jpg', title: 'Modern Workspace', category: 'Events', large: true, featured: true },
        { id: 15, src: '/assets/images/1 (40).jpg', title: 'Silent Party', large: true, featured: true },
        { id: 7, src: '/assets/images/PXPLDSC02962.jpg', title: 'The Milestone', category: 'Graduation', large: true, featured: true },
        { id: 10, src: '/assets/images/PXPLDSC03011.jpg', title: 'New Chapters', category: 'Graduation', large: true, featured: true },
        { id: 13, src: '/assets/images/1 (18).jpg', title: 'Night Vibration', category: 'Events', large: true, featured: true },
        { id: 19, src: '/assets/images/1 (24).jpg', title: 'Brand Identity', category: 'Branding', large: true, featured: true },

        // Graduation
        { id: 8, src: '/assets/images/PXPLDSC08383.jpg', title: 'Future Bright', category: 'Graduation', large: true },
        { id: 9, src: '/assets/images/PXPLDSC03094.jpg', title: 'Success Path', category: 'Graduation', large: true },
        { id: 11, src: '/assets/images/1 (29).jpg', title: 'The Gown', category: 'Graduation', large: true },
        { id: 12, src: '/assets/images/PXPLDSC03146.jpg', title: 'Dream Realized', category: 'Graduation', large: true },

        // Events
        { id: 14, src: '/assets/images/1 (5).jpg', title: 'Golden Hour', category: 'Events' },
        { id: 16, src: '/assets/images/1 (34).jpg', title: 'Echo Rhythm', category: 'Events', large: true },
        { id: 17, src: '/assets/images/1 (12).jpg', title: 'Stage Light', category: 'Events', large: true },
        { id: 18, src: '/assets/images/1 (21).jpg', title: 'Crowd Pulse', category: 'Events', large: true },

        // Shoots
        { id: 25, src: '/assets/images/1 (11).png', title: 'Studio Session', category: 'Shoots' },
        { id: 26, src: '/assets/images/DSC08646.jpg', title: 'Portrait Pulse', category: 'Shoots', large: true },
        { id: 27, src: '/assets/images/1 (42).jpg', title: 'Street Style', category: 'Shoots' },
        { id: 28, src: '/assets/images/1 (8).png', title: 'Cinematic Frame', category: 'Shoots', large: true },
        { id: 29, src: '/assets/images/1 (6).png', title: 'Vogue Vibes', category: 'Shoots' },
        { id: 31, src: '/assets/images/1 (10).png', title: 'Vogue Vibes', category: 'Shoots', large: true },


        // Branding
        { id: 20, src: '/assets/images/1 (26).jpg', title: 'Style Guide', category: 'Branding', large: true },
        { id: 21, src: '/assets/images/1 (25).jpg', title: 'Visual Core', category: 'Branding', large: true },
        // { id: 22, src: '/assets/images/1 (36).jpg', title: 'Marketing Soul', category: 'Branding', large: true },
        // { id: 23, src: '/assets/images/1 (37).jpg', title: 'Logo Motion', category: 'Branding' },
        // { id: 24, src: '/assets/images/1 (38).jpg', title: 'Brand Story', category: 'Branding' },
        // { id: 30, src: '/assets/images/1 (39).jpg', title: 'Corporate Identity', category: 'Branding' },
    ];

    const filteredItems = activeCategory === 'All'
        ? items.filter(item => item.featured)
        : items.filter(i => i.category === activeCategory);

    return (
        <section id="gallery" className="py-40 px-8">
            <div className="max-w-[1700px] mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-28 gap-12">
                    <div className="space-y-4">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-white/30 uppercase tracking-[0.5em] text-[10px] block"
                        >
                            Curated Masterpieces
                        </motion.span>
                        <h2 className="font-heading text-6xl md:text-8xl font-bold uppercase tracking-tighter">Gallery</h2>
                    </div>

                    <div className="flex gap-10 overflow-x-auto pb-4 no-scrollbar border-b border-white/5">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "text-[10px] uppercase tracking-[0.3em] font-bold transition-all pb-6 relative",
                                    activeCategory === cat ? "text-white" : "text-white/20 hover:text-white/50"
                                )}
                            >
                                {cat}
                                {activeCategory === cat && (
                                    <motion.div layoutId="underline" className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-white" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-10">
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item, idx) => (
                            <PortfolioItem key={item.id} item={item} index={idx} onClick={setSelectedItem} />
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[2000] bg-dark/95 backdrop-blur-3xl flex items-center justify-center p-6 md:p-20"
                        onClick={() => setSelectedItem(null)}
                    >
                        <button className="absolute top-12 right-12 text-white/30 hover:text-white transition-all transform hover:rotate-90">
                            <X size={40} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 30 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="max-w-[1400px] w-full h-full flex flex-col lg:flex-row gap-16 items-center lg:items-center justify-center"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="flex-[1.5] h-[50vh] lg:h-full flex items-center justify-center">
                                <img src={selectedItem.src} alt={selectedItem.title} className="max-w-full max-h-full object-contain rounded-lg shadow-[0_0_100px_rgba(255,255,255,0.05)]" />
                            </div>
                            <div className="flex-1 text-left space-y-10">
                                <div>
                                    <span className="text-white/30 text-xs uppercase tracking-[0.4em] mb-6 block">{selectedItem.category}</span>
                                    <h2 className="font-heading text-5xl md:text-7xl font-bold tracking-tight mb-8">{selectedItem.title}</h2>
                                    <p className="text-white/50 text-lg leading-relaxed font-light">
                                        Every frame is a dialogue between light and emotion. This sequence was captured to preserve the vibrant essence of the subject, treated with our signature cinematic post-processing.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex justify-between border-b border-white/5 pb-4">
                                        <span className="text-white/20 text-[10px] uppercase tracking-widest">Captured For</span>
                                        <span className="text-white/80 text-[10px] uppercase tracking-widest">PixelPulse Studio</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/5 pb-4">
                                        <span className="text-white/20 text-[10px] uppercase tracking-widest">Year</span>
                                        {/* <span className="text-white/80 text-[10px] uppercase tracking-widest">MMXXVI</span> */}
                                    </div>
                                </div>

                                <button className="group relative w-full py-6 bg-white text-black font-bold uppercase tracking-[0.3em] text-xs overflow-hidden transition-all">
                                    <span className="relative z-10">Inquire About Project</span>
                                    <div className="absolute inset-0 bg-dark opacity-0 group-hover:opacity-10 transition-opacity" />
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

const Experience = () => (
    <section id="experience" className="py-40 px-8 bg-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/[0.02] blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />

        <div className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-32 items-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2 }}
                viewport={{ once: true }}
                className="relative aspect-[4/5] overflow-hidden rounded-3xl group"
            >
                <img
                    src="/assets/images/1 (11).png"
                    alt="Experience"
                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-dark/20 mix-blend-color" />
                <div className="absolute bottom-12 left-12">
                    <div className="w-24 h-24 rounded-full glass flex items-center justify-center animate-pulse-slow">
                        <Play className="text-white fill-white" size={24} />
                    </div>
                </div>
            </motion.div>

            <div className="space-y-16">
                <div className="space-y-6">
                    <span className="text-white/20 uppercase tracking-[0.5em] text-[10px] block">About Us</span>
                    <h2 className="font-heading text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter">The Heart Behind<br />the Pulse.</h2>
                </div>

                <p className="text-2xl text-white/40 font-light leading-relaxed">
                    At PixelPulse, we don’t just take photos; we capture the "pulse" of the moment. From the nervous smile of a graduate to capturing corporate essence, we specialize in visual storytelling that feels real and looks timeless. Every frame we capture is a blend of light, emotion, and art.
                </p>

                <div className="grid grid-cols-2 gap-x-16 gap-y-12">
                    {[
                        { id: 'F', label: 'Frames Captured', val: '100K+' },
                        // { id: 'A', label: 'Global Awards', val: '18' },
                        { id: 'S', label: 'Stories Told', val: '100+' },
                        // { id: 'E', label: 'Efficiency', val: '100%' }
                    ].map((stat) => (
                        <div key={stat.id} className="space-y-3 group clickable">
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-[1px] bg-white/20 group-hover:w-12 transition-all duration-500" />
                                <span className="text-xs uppercase tracking-widest text-white/30 font-bold">{stat.label}</span>
                            </div>
                            <p className="text-4xl font-heading font-extrabold tracking-tight group-hover:translate-x-2 transition-transform duration-500">{stat.val}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

const Contact = () => {
    const [status, setStatus] = useState('idle'); // idle, transmitting, success, error

    // REPLACE 'your-id' with your actual Formspree ID
    const FORMSPREE_ID = 'your-id';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('transmitting');

        const formData = new FormData(e.target);

        try {
            const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatus('success');
                e.target.reset();
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 5000);
            }
        } catch (error) {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    return (
        <section id="contact" className="py-40 px-8">
            <div className="max-w-[1500px] mx-auto">
                <div className="mb-24 text-center space-y-4">
                    <span className="text-white/20 uppercase tracking-[0.6em] text-xs block">Contact Studio</span>
                    <h2 className="font-heading text-7xl md:text-9xl font-bold uppercase tracking-tighter">Get Pulsed</h2>
                </div>

                <div className="grid lg:grid-cols-5 gap-24">
                    <div className="lg:col-span-2 space-y-16">
                        <div className="space-y-8 p-12 glass rounded-[40px] relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                            <h3 className="text-3xl font-heading font-bold">The Office</h3>
                            <p className="text-white/40 font-light leading-relaxed">Based in the heart of cinematic inspiration. Available for global travel and high-end collaborations.</p>

                            <div className="space-y-6 pt-6">
                                <a href="mailto:pulse@pixel.com" className="group flex items-center gap-6 text-xl text-white/60 hover:text-white transition-all">
                                    <div className="w-16 h-16 rounded-full border border-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                                        <Mail size={24} />
                                    </div>
                                    pixelpulse@gmail.com
                                </a>
                            </div>

                            <div className="flex gap-6 pt-10">
                                {[Instagram, Facebook, Play].map((Icon, i) => (
                                    <a key={i} href="#" className="w-16 h-16 rounded-full glass flex items-center justify-center hover:bg-white hover:text-black transition-all transform hover:-translate-y-2">
                                        <Icon size={24} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <label className="text-xs uppercase tracking-[0.3em] font-bold text-white/30 ml-4">Full Name</label>
                                <input required name="name" type="text" placeholder="Your Name" className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-8 py-6 outline-none focus:border-white/20 transition-all font-body" />
                            </div>
                            <div className="space-y-4">
                                <label className="text-xs uppercase tracking-[0.3em] font-bold text-white/30 ml-4">Email Address</label>
                                <input required name="email" type="email" placeholder="john@doe.com" className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-8 py-6 outline-none focus:border-white/20 transition-all font-body" />
                            </div>
                            <div className="space-y-4 md:col-span-2">
                                <label className="text-xs uppercase tracking-[0.3em] font-bold text-white/30 ml-4">Service Required</label>
                                <select required name="service" className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-8 py-6 outline-none focus:border-white/20 transition-all font-body appearance-none text-white/50">
                                    <option value="cinematography">Event Coverage</option>
                                    <option value="fashion">Fashion Photography</option>
                                    <option value="events">Graduation</option>
                                    <option value="branding">Brand Story</option>
                                </select>
                            </div>
                            <div className="space-y-4 md:col-span-2">
                                <label className="text-xs uppercase tracking-[0.3em] font-bold text-white/30 ml-4">Tell Us Your Vision</label>
                                <textarea required name="message" rows={6} placeholder="Briefly describe your story..." className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-8 py-6 outline-none focus:border-white/20 transition-all font-body resize-none"></textarea>
                            </div>
                            <button
                                disabled={status !== 'idle'}
                                className={cn(
                                    "md:col-span-2 py-8 font-extrabold uppercase tracking-[0.4em] text-xs transition-all rounded-2xl relative overflow-hidden",
                                    status === 'idle' ? "bg-white text-black hover:invert active:scale-[0.98]" : "bg-white/10 text-white/40 cursor-wait"
                                )}
                            >
                                <AnimatePresence mode="wait">
                                    {status === 'idle' && (
                                        <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                            Transmit Message
                                        </motion.span>
                                    )}
                                    {status === 'transmitting' && (
                                        <motion.span key="transmitting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                            Transmitting Pulse...
                                        </motion.span>
                                    )}
                                    {status === 'success' && (
                                        <motion.span key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-green-400">
                                            Message Received.
                                        </motion.span>
                                    )}
                                    {status === 'error' && (
                                        <motion.span key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-red-400">
                                            Transmission Failed.
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer className="py-24 border-t border-white/5 px-8">
        <div className="max-w-[1700px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="space-y-2">
                <p className="text-[14px] uppercase tracking-[0.2em] font-bold text-white/80 mb-4">Ready to capture your next big moment?</p>
                {/* <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/20">© MMXXVI PixelPulse Studio</p> */}
                <p className="text-[8px] uppercase tracking-[0.2em] font-light text-white/10">All Rights Reserved. High Fidelity Visuals. 2026.</p>
            </div>

            <div className="flex gap-16">
                {['Press', 'Collaborate', 'Legal'].map(item => (
                    <a key={item} href="#" className="text-[10px] text-white/30 uppercase tracking-[0.3em] hover:text-white transition-colors">{item}</a>
                ))}
            </div>

            <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold">Built for Excellence</p>
            </div>
        </div>
    </footer>
);

export default function App() {
    return (
        <div className="bg-dark text-white selection:bg-white selection:text-black">
            <GrainOverlay />
            <CustomCursor />
            <Navbar />
            <Hero />
            <Gallery />
            <Experience />
            <Contact />
            <Footer />
        </div>
    );
}
