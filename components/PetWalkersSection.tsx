'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Calendar, Search, ChevronDown } from "lucide-react";

// For the generic dog/cat face icons on tabs we use simple SVG
const DogIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .081.705 1.538 3.1 3.5 4z" />
        <path d="M14 5.172C14 3.782 15.577 2.679 17.5 3c2.823.47 4.113 6.006 4 7-.081.705-1.538 3.1-3.5 4z" />
        <path d="M12 15c-3.5 0-6 2-6 5v1h12v-1c0-3-2.5-5-6-5z" />
        <circle cx="9" cy="11" r="1.5" />
        <circle cx="15" cy="11" r="1.5" />
        <path d="M11 13.5a1.5 1.5 0 002 0" />
    </svg>
);

const CatIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.5 0 5-4.48 9-10 9s-10-4-10-9c0-1.26.43-2.43 1-3.5 0 0-1.82-6.42-.42-7 1.39-.58 4.64.26 6.42 2.26.65-.17 1.33-.26 2-.26z" />
        <circle cx="9" cy="11" r="1.5" />
        <circle cx="15" cy="11" r="1.5" />
        <path d="M12 14c-.66 0-1.5-.2-2-.5" />
        <path d="M12 14c.66 0 1.5-.2 2-.5" />
    </svg>
);

const PawIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21c-4.418 0-8-3.08-8-7.5C4 9.08 7.582 6 12 6s8 3.08 8 7.5c0 4.42-3.582 7.5-8 7.5z" />
        <circle cx="6.5" cy="8.5" r="2.5" />
        <circle cx="17.5" cy="8.5" r="2.5" />
        <circle cx="11.5" cy="4.5" r="2.5" />
    </svg>
);

const PetWalkersSection = () => {

    return (
        <section className="py-20 relative bg-[#BD7FA6] overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">

                {/* Title Block */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-12"
                >
                    <h2 className="font-serif text-[60px] md:text-[80px] lg:text-[120px] font-black leading-none text-[#0A1A2A] tracking-tighter">
                        Pet Walkers
                    </h2>
                </motion.div>

                {/* Main Image Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 50 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="relative w-full max-w-6xl mx-auto rounded-[40px] overflow-hidden shadow-2xl h-[500px] md:h-[600px] lg:h-[700px] bg-gray-200"
                >
                    {/* Main Background Image */}
                    <Image
                        src="/images/hero/dog-walker.png"
                        alt="Dog walker in the park"
                        fill
                        className="object-cover"
                        unoptimized
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544600645-b4fed03798af?auto=format&fit=crop&q=80&w=1600';
                        }}
                    />

                    {/* Floating Search Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.6, type: "spring", stiffness: 80 }}
                        className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 flex flex-col items-start"
                    >
                        {/* Tabs */}
                        <div className="flex bg-white rounded-t-xl overflow-hidden shadow-md -mb-1 relative z-0">
                            <button className="flex items-center gap-2 px-6 py-3 bg-[#001D2D] text-white font-medium text-sm transition-colors cursor-pointer">
                                <DogIcon /> Dog
                            </button>
                            <button className="flex items-center gap-2 px-6 py-3 bg-white text-gray-500 hover:bg-gray-50 font-medium text-sm transition-colors cursor-pointer">
                                <CatIcon /> Cat
                            </button>
                        </div>

                        {/* Form Fields */}
                        <div className="w-full bg-white rounded-b-3xl rounded-tr-3xl shadow-xl flex flex-col md:flex-row items-center p-4 md:p-6 gap-6 md:gap-4 justify-between z-10 relative">

                            {/* Location */}
                            <div className="flex-1 w-full flex flex-col justify-center px-4 border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0">
                                <div className="flex items-center gap-2 text-gray-400 mb-1">
                                    <MapPin className="w-4 h-4" />
                                    <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase">Location</span>
                                </div>
                                <div className="flex items-center justify-between cursor-pointer group">
                                    <span className="font-semibold text-gray-900 group-hover:text-gray-600 transition-colors">New york</span>
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                </div>
                            </div>

                            {/* Pet Size */}
                            <div className="flex-1 w-full flex flex-col justify-center px-4 border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0">
                                <div className="flex items-center gap-2 text-gray-400 mb-1">
                                    <PawIcon />
                                    <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase">Pet Size</span>
                                </div>
                                <div className="flex items-center justify-between cursor-pointer group">
                                    <span className="font-semibold text-gray-900 group-hover:text-gray-600 transition-colors">Small (0-15 lbs)</span>
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                </div>
                            </div>

                            {/* Drop Off */}
                            <div className="flex-1 w-full flex flex-col justify-center px-4 border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0">
                                <div className="flex items-center gap-2 text-gray-400 mb-1">
                                    <Calendar className="w-4 h-4" />
                                    <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase">Drop Off</span>
                                </div>
                                <div className="flex items-center justify-between cursor-pointer group">
                                    <span className="font-semibold text-gray-900 group-hover:text-gray-600 transition-colors">12 Jan 2025</span>
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                </div>
                            </div>

                            {/* Pick Up */}
                            <div className="flex-1 w-full flex flex-col justify-center px-4 md:border-r-0 border-gray-100 pb-4 md:pb-0">
                                <div className="flex items-center gap-2 text-gray-400 mb-1">
                                    <Calendar className="w-4 h-4" />
                                    <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase">Pick Up</span>
                                </div>
                                <div className="flex items-center justify-between cursor-pointer group">
                                    <span className="font-semibold text-gray-900 group-hover:text-gray-600 transition-colors">16 Jan 2025</span>
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                </div>
                            </div>

                            {/* CTA Button */}
                            <div className="w-full md:w-auto px-4 pt-2 md:pt-0">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full md:w-auto bg-[#F98E5E] hover:bg-[#F07D4C] text-white px-8 py-4 rounded-2xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#F98E5E]/30"
                                >
                                    <Search className="w-5 h-5" />
                                    Search Walkers
                                </motion.button>
                            </div>

                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

export default PetWalkersSection;
