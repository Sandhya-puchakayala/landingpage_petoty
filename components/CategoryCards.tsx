'use client';

import Image from "next/image";
import { motion } from "framer-motion";

const categories = [
    { name: "BIRDS", image: "/images/mockups/category-birds.png", bg: "bg-[#E8F5E9]", highlight: "hover:border-[#4CAF50]", dot: "bg-[#4CAF50]" },
    { name: "TURTLES", image: "/images/mockups/category-turtles.png", bg: "bg-[#FCE4EC]", highlight: "hover:border-[#E91E63]", dot: "bg-[#E91E63]" },
    { name: "RABBITS", image: "/images/mockups/category-rabbits.png", bg: "bg-[#E8F5E9]", highlight: "hover:border-[#4CAF50]", dot: "bg-[#4CAF50]" },
    { name: "FISH", image: "/images/mockups/category-fish.png", bg: "bg-[#FCE4EC]", highlight: "hover:border-[#E91E63]", dot: "bg-[#E91E63]" },
    { name: "DOGS", image: "/images/mockups/category-dogs.png", bg: "bg-[#E8F5E9]", highlight: "hover:border-[#4CAF50]", dot: "bg-[#4CAF50]" },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring", stiffness: 100, damping: 15 },
    },
};

const CategoryCards = () => {
    return (
        <section className="py-20 bg-background overflow-hidden relative">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
                >
                    {categories.map((cat) => (
                        <motion.a
                            key={cat.name}
                            href="#"
                            variants={cardVariants}
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            className="group flex flex-col items-center gap-4"
                        >
                            <div
                                className={`
                  ${cat.bg} 
                  rounded-3xl overflow-hidden w-full aspect-square flex items-center justify-center p-6 
                  shadow-sm group-hover:shadow-xl transition-all duration-300 relative
                  border-4 border-transparent ${cat.highlight}
                `}
                            >
                                <div className="w-full h-full relative">
                                    {/* Using unoptimized to allow smooth rendering even if image doesn't exist or is external */}
                                    <Image
                                        src={cat.image}
                                        alt={cat.name}
                                        fill
                                        unoptimized
                                        className="object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-500 ease-in-out"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect fill="%23f0f0f0" width="100" height="100"/><text fill="%23999999" font-family="sans-serif" font-size="12" x="50" y="50" text-anchor="middle" dominant-baseline="middle">No Image</text></svg>';
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className={`w-2.5 h-2.5 rounded-full ${cat.dot} shadow-sm`} />
                                <span className="font-display font-bold text-sm text-foreground tracking-widest uppercase">
                                    {cat.name}
                                </span>
                                <span className={`w-2.5 h-2.5 rounded-full ${cat.dot} shadow-sm`} />
                            </div>
                        </motion.a>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default CategoryCards;
