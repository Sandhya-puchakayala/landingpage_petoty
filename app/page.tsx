'use client';
import Image from "next/image";

import { motion } from 'framer-motion';
import {
  Play,
} from 'lucide-react';
import CategoryCards from '@/components/CategoryCards';
import PetWalkersSection from '@/components/PetWalkersSection';

// Color Configuration - UPDATE COLORS HERE TO CHANGE THE ENTIRE PAGE
// const COLORS = {
//   background: '#FFFFFF',
//   foreground: '#1A1A1A',
//   navbarDark: '#F5E6D3',
//   navbarLight: '#F9F5F0',
//   navbarAccent: '#9B9B9B',
//   heroLavender: '#E8D5F2',
//   heroSwirl: '#D4C5E2',
//   card: '#FFFFFF',
//   border: '#E5E5E5',
//   muted: '#F5F5F5',
//   mutedForeground: '#808080',
// };
const COLORS = {
  background: '#FFFFFF',
  foreground: '#1A1A1A',
  navbarDark: '#F5E6D3',
  navbarLight: '#F9F5F0',
  navbarAccent: '#9B9B9B',
  heroLavender: '#810955',
  heroSwirl: '#D4C5E2',
  card: '#FFFFFF',
  border: '#E5E5E5',
  muted: '#F5F5F5',
  mutedForeground: '#808080',
};

const topBarLinks = [
  { text: "Become a Vendor", href: "/vendor" },
];

const utilityLinks = [
  { text: "Start Your Petoty Franchise", href: "/franchise" },
];

// Navbar Component
const Navbar = () => {
  return (
    <header className="w-full">

      {/* Top Bar */}
      <div
        className="w-full px-6 py-2 text-sm relative"
        style={{ backgroundColor: "#52002B", color: "#FFFFFF" }}
      >
        <div className="container mx-auto flex items-center justify-between">

          {/* Left Links */}
          <div className="flex items-center gap-4">
            {topBarLinks.map((link) => (
              <a key={link.text} href={link.href} className="hover:underline">
                {link.text}
              </a>
            ))}
          </div>

          {/* Center Icons */}
          <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-3px]">
            <Image
              src="/images/logos/img_frame_427321168.png"
              alt="Pets Icon"
              width={80}
              height={40}
              className="object-contain"
            />
          </div>
          {/* Right Links */}
          <div className="flex items-center gap-4">
            {utilityLinks.map((link) => (
              <a key={link.text} href={link.href} className="hover:underline">
                {link.text}
              </a>
            ))}
          </div>

        </div>
      </div>

      {/* Middle section */}
      {/* <div
        className="border-b px-6 py-4"
        style={{ borderColor: COLORS.border, backgroundColor: COLORS.card }}
      >
        <div className="container mx-auto flex items-center justify-between">
         
          <div className="hidden items-center gap-6 md:flex">
            <a
              href="tel:+12025559829"
              className="flex items-center gap-2 text-sm transition-colors hover:text-foreground"
              style={{ color: COLORS.navbarAccent }}
            >
              <Phone className="h-4 w-4" />
              +1-202-555-9829
            </a>
            <a
              href="mailto:noreply@petoty.com"
              className="flex items-center gap-2 text-sm transition-colors hover:text-foreground"
              style={{ color: COLORS.navbarAccent }}
            >
              <Mail className="h-4 w-4" />
              noreply@petoty.com
            </a>
          </div>

         
          <div className="flex flex-col items-center">
            <div
              className="flex items-center gap-1 text-3xl font-black tracking-wider"
              style={{ color: COLORS.navbarDark }}
            >
              🐾
              PETOTY
            </div>
            <span
              className="text-[10px] uppercase tracking-[0.3em]"
              style={{ color: COLORS.mutedForeground }}
            >
              Family &amp; More
            </span>
          </div>

         
          <div className="flex items-center gap-4">
            <button
              className="transition-colors hover:text-foreground"
              style={{ color: COLORS.navbarAccent }}
            >
              <User className="h-5 w-5" />
            </button>
            <button
              className="transition-colors hover:text-foreground"
              style={{ color: COLORS.navbarAccent }}
            >
              <MessageSquare className="h-5 w-5" />
            </button>
            <button
              className="transition-colors hover:text-foreground"
              style={{ color: COLORS.navbarAccent }}
            >
              <Heart className="h-5 w-5" />
            </button>
            <button
              className="transition-colors hover:text-foreground"
              style={{ color: COLORS.navbarAccent }}
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div> */}
      {/* Main Navbar */}
      <div
        className="border-b px-6 py-4"
        style={{ backgroundColor: "#f4efeb", borderColor: "#e5e5e5" }}
      >
        <div className="container mx-auto flex items-center justify-between">

          {/* Left Logo */}
          <div className="flex items-center">
            <Image
              src="/images/logos/img_image_3.png"
              alt="Petoty Logo"
              width={130}
              height={60}
              className="object-contain"
            />
          </div>

          {/* Middle Navigation */}
          <nav className="hidden md:flex items-center gap-10 text-base font-semibold">
            <a className="cursor-pointer hover:text-[#810955]" style={{ color: "#52002d" }}>Shop</a>
            <a className="cursor-pointer hover:text-[#810955]" style={{ color: "#52002d" }}>Services</a>
            <a className="cursor-pointer hover:text-[#810955]" style={{ color: "#52002d" }}>Pawscription</a>
            <a className="cursor-pointer hover:text-[#810955]" style={{ color: "#52002d" }}>Pawsurance</a>
            <a className="cursor-pointer hover:text-[#810955]" style={{ color: "#52002d" }}>Petfluencer</a>
            <a className="cursor-pointer hover:text-[#810955]" style={{ color: "#52002d" }}>Blog</a>
            <a className="cursor-pointer hover:text-[#810955]" style={{ color: "#52002d" }}>About Us</a>
            <a className="cursor-pointer hover:text-[#810955]" style={{ color: "#52002d" }}>Contact</a>
          </nav>

          {/* Right Buttons */}
          <div className="flex items-center gap-4">

            <button
              className="px-5 py-2 rounded-md border text-sm font-medium"
              style={{
                borderColor: "#52002d",
                color: "#52002d",
              }}
            >
              Log In
            </button>

            <button
              className="px-5 py-2 rounded-md text-sm font-semibold"
              style={{
                backgroundColor: "#810955",
                color: "#ffffff",
              }}
            >
              Sign Up
            </button>

          </div>

        </div>
      </div>

      {/* Navigation links */}
      {/* <div
        className="border-b px-6 py-3"
        style={{ borderColor: COLORS.border, backgroundColor: COLORS.navbarLight }}
      >
        <div className="container mx-auto flex items-center gap-2">
          <button className="mr-4" style={{ color: COLORS.navbarAccent }}>
            <SlidersHorizontal className="h-5 w-5" />
          </button>

          <nav className="hidden flex-1 items-center gap-6 overflow-x-auto lg:flex">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="whitespace-nowrap text-sm font-semibold transition-colors"
                style={{
                  color: COLORS.foreground,
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = COLORS.navbarAccent)}
                onMouseLeave={(e) => (e.currentTarget.style.color = COLORS.foreground)}
              >
                {link}
              </a>
            ))}
          </nav>

          <button className="ml-auto" style={{ color: COLORS.navbarAccent }}>
            <Search className="h-5 w-5" />
          </button>
        </div>
      </div> */}
    </header>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section
      className="relative overflow-hidden pt-3"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Lavender blob */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[98%] h-[60%] rounded-[2rem]"
        style={{ backgroundColor: COLORS.heroLavender }}
      />

      {/* Decorative swirl SVG */}
      <svg
        className="absolute bottom-[15%] left-[5%] w-[50%] opacity-30"
        viewBox="0 0 400 200"
        fill="none"
      >
        <path
          d="M10 180 C 80 20, 200 20, 250 100 S 380 180, 390 80"
          stroke={COLORS.heroSwirl}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <div className="container relative z-10 mx-auto flex items-center px-12 py-12">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-xl"
          >
            <h1
              className="font-display text-6xl font-black leading-[0.95] tracking-tight md:text-7xl lg:text-8xl"
              //   style={{ color: COLORS.foreground }}
              style={{ color: "#52002d" }}
            >
              PLAN YOUR
              <br />
              <span
                className="font-serif italic font-normal"
                style={{ color: COLORS.foreground, opacity: 0.8 }}
              >
                ESCAPE
              </span>
            </h1>

            <p
              className="mt-8 max-w-md text-lg leading-relaxed"
              style={{ color: COLORS.mutedForeground }}
            >
              We have the largest selection of unique tours. Try our easy and
              quick tour selection for any request. 24-hour support is always
              happy to answer all your questions.
            </p>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 rounded-full px-8 py-4 text-sm font-semibold transition-shadow hover:shadow-xl"
              style={{
                backgroundColor: COLORS.foreground,
                color: COLORS.background,
              } as React.CSSProperties}
            >
              Get Started
            </motion.button>

            {/* App store badges */}
            <div className="mt-12 flex items-center gap-4">
              <span className="text-sm" style={{ color: COLORS.mutedForeground }}>
                The mobile app
                <br />
                is available now
              </span>
              <button
                className="flex h-12 w-12 items-center justify-center rounded-full border transition-colors"
                style={{
                  borderColor: COLORS.border,
                  backgroundColor: COLORS.card,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = COLORS.muted)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = COLORS.card)}
              >
                <Play
                  className="h-5 w-5"
                  style={{ color: COLORS.foreground }}
                  fill="currentColor"
                />
              </button>
            </div>
          </motion.div>

          {/* Right phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="flex justify-center lg:justify-end"
          >

            <div className="flex justify-center items-center">
              <Image
                src="/images/logos/ChatGPT-4-Petoty-Mockup.png"
                alt="App preview"
                width={500}
                height={900}
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Cat Section Component
const CatSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, x: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      className="relative pt-16 pb-32 rounded-3xl mx-6 my-12 border-4 border-[#E8D5D5] bg-white"
    >

      <div className="container mx-auto px-12">

        {/* TOP HERO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-0">

          {/* LEFT TEXT - STAYS AT TOP */}
          <motion.div variants={itemVariants} className="max-w-xl pt-0 -mt-8">

            <h2 className="text-[48px] font-bold text-black leading-tight mb-6 max-w-[600px]">
              Give Your Pet the Love <br /> and Care They Deserve
            </h2>

            <p className="text-[15px] leading-[22px] text-[#1D1C1D] mb-8">
              Your pet&apos;s well-being is our top priority. With trusted professional care,
              you can relax knowing they&apos;re in good hands.
            </p>

            <div className="flex gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                Dog
              </button>

              <button className="border border-black px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
                Cat
              </button>
            </div>

          </motion.div>


          {/* RIGHT CAT IMAGE */}
          <motion.div variants={imageVariants} className="relative flex justify-end items-start pr-6">

            <Image
              src="/images/hero/cat.png"
              alt="cat"
              width={1600}
              height={1600}
              className="relative z-20"
            />

          </motion.div>


        </div>


        {/* BOTTOM FULL WIDTH CARD */}

        <motion.div variants={cardVariants} className="relative -mt-32 z-10 bg-[#F8F4F1] rounded-2xl shadow-xl p-10">

          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">

            {/* LEFT CONTENT */}
            <div>
              <p className="font-semibold text-[#1D1C1D] mb-2">
                Package For Your Lovely Cat
              </p>

              <p className="text-sm text-gray-500">
                Pet: Cat • Type Care: Grooming And Vet
              </p>

              <p className="mt-3 font-medium">
                IDR450.00
              </p>
            </div>


            {/* CENTER IMAGES */}
            <div className="flex items-center gap-4 justify-center">

              <Image
                src="/images/cat1.png"
                alt="cat"
                width={60}
                height={60}
                className="rounded-xl"
              />

              <Image
                src="/images/cat2.png"
                alt="cat"
                width={90}
                height={90}
                className="rounded-xl"
              />

              <Image
                src="/images/cat3.png"
                alt="cat"
                width={60}
                height={60}
                className="rounded-xl"
              />

            </div>


            {/* RIGHT CONTENT */}
            <div className="text-center md:text-right">

              <p className="font-semibold mb-3">
                Our Expert Care
              </p>

              <div className="flex justify-center md:justify-end -space-x-3">

                <Image src="/images/avatar1.png" alt="" width={36} height={36} className="rounded-full border-2 border-white" />

                <Image src="/images/avatar2.png" alt="" width={36} height={36} className="rounded-full border-2 border-white" />

                <Image src="/images/avatar3.png" alt="" width={36} height={36} className="rounded-full border-2 border-white" />

              </div>

            </div>

          </div>
        </motion.div>

      </div>

    </motion.section>
  );
};

// Main Page Component
export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <CatSection />
      <CategoryCards />
      <PetWalkersSection />
    </>
  );
}
