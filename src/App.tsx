/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Coffee, 
  MapPin, 
  Clock, 
  Phone, 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Sparkles, 
  BookOpen, 
  Quote, 
  Compass,
  ArrowRight
} from "lucide-react";
import { MENU_ITEMS, GALLERY_ITEMS, REVIEWS } from "./data";
import DustCanvas from "./components/DustCanvas";
import MenuCard from "./components/MenuCard";

export default function App() {
  // State for scroll parallax
  const [scrollY, setScrollY] = useState(0);
  
  // State for mouse parallax in hero
  const [heroMouse, setHeroMouse] = useState({ x: 0, y: 0 });
  
  // State for rotating reviews
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewFade, setReviewFade] = useState(true);

  // State for Reservation Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    guests: "2",
    date: "",
    time: "16:00",
    note: ""
  });
  const [submitted, setSubmitted] = useState(false);

  // Gallery horizontal scroll ref
  const galleryRef = useRef<HTMLDivElement | null>(null);

  // Track scrolling for parallax layers
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track mouse over Hero section for subtle 3D panning
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth - 0.5) * 24; // -12px to 12px
    const y = (clientY / window.innerHeight - 0.5) * 24; // -12px to 12px
    setHeroMouse({ x, y });
  };

  // Review Rotator Loop (5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setReviewFade(false);
      setTimeout(() => {
        setReviewIndex((prev) => (prev + 1) % REVIEWS.length);
        setReviewFade(true);
      }, 600); // Match transit times
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Scroll Reveal Intersection Observer
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal-on-scroll");
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Gallery slider control helpers
  const scrollGallery = (direction: "left" | "right") => {
    if (!galleryRef.current) return;
    const scrollAmount = 400;
    galleryRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth"
    });
  };

  // Form submit handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setSubmitted(false);
      setFormData({ name: "", guests: "2", date: "", time: "16:00", note: "" });
    }, 2500);
  };

  return (
    <div className="relative min-h-screen bg-burnt-umber overflow-x-hidden selection:bg-gold selection:text-burnt-umber font-body">
      {/* Film Grain & Stardust Cinematic Overlays */}
      <div className="film-grain" />
      <div className="stardust-overlay" />

      {/* Floating Ambient Light Leaks (Breathe effect) */}
      <div className="fixed top-0 left-0 w-[50vw] h-[50vw] rounded-full light-leak-one blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[60vw] h-[60vw] rounded-full light-leak-two blur-[140px] pointer-events-none z-0" />

      {/* FIXED NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-gradient-to-b from-burnt-umber via-burnt-umber/90 to-transparent border-b border-gold/10 backdrop-blur-md py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
        <a href="#" className="group flex flex-col">
          <span className="font-display text-xl md:text-2xl text-cream tracking-wide font-semibold group-hover:text-gold transition-colors duration-300">
            Triveni Terrace Café
          </span>
          <span className="font-mono text-[8px] uppercase tracking-widest text-gold/60">
            Heritage Art Refuge · Delhi
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-mono text-[10px] tracking-widest text-cream/70 uppercase">
          <a href="#about" className="hover:text-gold transition-colors duration-300">STORY</a>
          <a href="#menu" className="hover:text-gold transition-colors duration-300">MENU</a>
          <a href="#gallery" className="hover:text-gold transition-colors duration-300">AMBIENCE</a>
          <a href="#reviews" className="hover:text-gold transition-colors duration-300">REVIEWS</a>
          <a href="#visit" className="hover:text-gold transition-colors duration-300">VISIT</a>
        </div>

        {/* Reserve CTA */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="relative px-4 py-2 border border-gold text-gold font-mono text-[10px] tracking-widest uppercase hover:bg-gold hover:text-burnt-umber transition-all duration-500 overflow-hidden group rounded"
        >
          <span className="relative z-10">Reserve a Table</span>
          <span className="absolute inset-0 bg-gold/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
        </button>
      </nav>

      {/* HERO SECTION */}
      <section 
        id="hero"
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 pt-24 pb-16 overflow-hidden perspective-container"
      >
        {/* Dust Particles */}
        <DustCanvas />

        {/* Parallax Layer 1 (Back): Warm circular sun burst */}
        <div 
          style={{
            transform: `translate3d(${heroMouse.x * 0.3}px, ${heroMouse.y * 0.3 + scrollY * 0.15}px, 0)`,
            transition: "transform 0.1s ease-out"
          }}
          className="absolute w-[500px] h-[500px] bg-gradient-to-r from-gold/15 to-terracotta/10 rounded-full blur-[100px] pointer-events-none z-0 opacity-80"
        />

        {/* Parallax Layer 2 (Mid): Faint architectural arches illustration */}
        <div 
          style={{
            transform: `translate3d(${heroMouse.x * 0.15}px, ${scrollY * 0.08}px, 0)`,
            transition: "transform 0.1s ease-out"
          }}
          className="absolute inset-0 w-full h-full flex items-end justify-center pointer-events-none z-10 max-h-[100vh]"
        >
          <div className="w-full max-w-5xl h-[80%] md:h-[70%] px-4">
            {/* SVG arches */}
            <svg className="w-full h-full opacity-[0.14] text-gold" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="100" y1="0" x2="100" y2="800" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
              <line x1="1100" y1="0" x2="1100" y2="800" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
              <line x1="0" y1="650" x2="1200" y2="650" stroke="currentColor" strokeWidth="1" />
              
              {/* Central Arch */}
              <path d="M 450 650 L 450 400 A 150 150 0 0 1 750 400 L 750 650" stroke="currentColor" strokeWidth="2.5" />
              <path d="M 470 650 L 470 410 A 130 130 0 0 1 730 410 L 730 650" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

              {/* Left Arch */}
              <path d="M 120 650 L 120 400 A 150 150 0 0 1 420 400 L 420 650" stroke="currentColor" strokeWidth="2" />
              <path d="M 140 650 L 140 410 A 130 130 0 0 1 400 410 L 400 650" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

              {/* Right Arch */}
              <path d="M 780 650 L 780 400 A 150 150 0 0 1 1080 400 L 1080 650" stroke="currentColor" strokeWidth="2" />
              <path d="M 800 650 L 800 410 A 130 130 0 0 1 1060 410 L 1060 650" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

              {/* Pillars details */}
              <rect x="440" y="385" width="20" height="15" stroke="currentColor" strokeWidth="1" />
              <rect x="740" y="385" width="20" height="15" stroke="currentColor" strokeWidth="1" />
              <rect x="110" y="385" width="20" height="15" stroke="currentColor" strokeWidth="1" />
              <rect x="1070" y="385" width="20" height="15" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </div>

        {/* Parallax Layer 3 (Front): Hero headlines */}
        <div 
          style={{
            transform: `translate3d(${-heroMouse.x * 0.1}px, ${-scrollY * 0.05}px, 0)`,
            transition: "transform 0.1s ease-out"
          }}
          className="relative z-20 text-center max-w-4xl mx-auto flex flex-col items-center"
        >
          {/* Subtitle tag */}
          <div className="flex items-center gap-2 mb-6 font-mono text-[10px] tracking-[0.25em] text-gold uppercase animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-gold animate-spin-slow" />
            <span>Triveni Terrace Café</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span>Mandi House</span>
          </div>

          {/* Majestic Hero Headline */}
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-cream font-medium tracking-tight leading-[0.95] mb-6 text-glow-gold">
            Where Delhi <br />
            <span className="italic text-gold font-light">Slows Down</span>
          </h1>

          {/* Hero Subtext */}
          <p className="font-body text-sm md:text-lg text-cream/75 max-w-xl mx-auto leading-relaxed mb-10 tracking-wide font-light px-4">
            A quiet, sun-dappled courtyard inside Triveni Kala Sangam. 
            Serving comfort food, warm chai, and 40 years of Delhi's artistic history.
          </p>

          {/* Quick Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-4 bg-terracotta text-cream font-mono text-xs tracking-widest uppercase hover:bg-gold hover:text-burnt-umber shadow-lg hover:shadow-gold/20 hover:scale-[1.02] transition-all duration-300 font-semibold rounded w-56 sm:w-auto"
            >
              Reserve a Table
            </button>
            <a
              href="tel:09971566904"
              className="flex items-center justify-center gap-2 px-8 py-4 border border-gold/30 hover:border-gold text-cream font-mono text-xs tracking-widest uppercase hover:bg-gold/5 hover:scale-[1.02] transition-all duration-300 rounded w-56 sm:w-auto"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>Call 099715 66904</span>
            </a>
          </div>
        </div>

        {/* Dynamic bottom scroll hint */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-cream/60 font-mono text-[9px] tracking-widest uppercase pointer-events-none">
          <div className="w-10 h-10 border border-gold/40 rounded-full flex items-center justify-center mb-1 bg-mahogany/40 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 bg-gold rounded-full animate-ping" />
          </div>
          <span>Scroll for Story</span>
        </div>
      </section>

      {/* STORY SECTION */}
      <section 
        id="about" 
        className="reveal-on-scroll py-24 md:py-36 px-6 md:px-12 bg-gradient-to-b from-transparent to-mahogany/40 relative z-20 border-t border-gold/5"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20 items-center">
            
            {/* Story copy (Editorial) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="font-mono text-[9px] tracking-widest text-gold uppercase mb-3">ESTABLISHED 1986</span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-medium leading-[1.1] mb-8">
                A sanctuary under the trees, <br />
                <span className="italic font-light text-gold">carved in red brick.</span>
              </h2>
              
              <div className="space-y-6 text-cream/80 text-sm md:text-base leading-relaxed font-light">
                <p>
                  Tucked safely inside the timeless quiet of <strong className="text-gold font-normal">Triveni Kala Sangam</strong>, 
                  our terrace has served as a sanctuary for Delhi's artists, writers, theatre veterans, and quiet 
                  wanderers for over four decades. Here, time moves differently—measured not by clock ticking, but by 
                  how long a terracotta cup of chai remains warm under the afternoon shade.
                </p>
                <p>
                  Surrounded by climbing green foliage, red-sandstone amphitheaters, and the echoing chatter of 
                  rehearsals from neighboring Mandi House theatres, we believe in simplicity. We serve comforting heritage food that 
                  tastes like someone’s grandmother made it. Because indeed, they did.
                </p>
              </div>

              {/* Decorative signature label */}
              <div className="mt-10 pt-8 border-t border-gold/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center bg-mahogany">
                  <Compass className="w-4 h-4 text-gold animate-spin-slow" />
                </div>
                <div>
                  <h4 className="font-display text-lg text-cream tracking-wide">The Terrace Legacy</h4>
                  <p className="font-mono text-[9px] text-gold/60 uppercase tracking-widest">Where art meets afternoon peace</p>
                </div>
              </div>
            </div>

            {/* Faded vintage photo with film frame */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-4 bg-terracotta/5 rounded-2xl blur-xl pointer-events-none" />
              
              {/* Traditional Vintage Framed Photographic Board */}
              <div className="film-frame rotate-1 transform hover:rotate-0 transition-transform duration-500 rounded">
                <img 
                  src="https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=80" 
                  alt="Triveni's vintage dapple table" 
                  className="w-full aspect-[4/5] object-cover grayscale opacity-90 contrast-[1.1] sepia-[0.35]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Vintage text imprint under image */}
                <div className="p-4 pt-5 pb-1 flex justify-between items-center bg-mahogany font-mono text-[9px] text-cream/60 tracking-wider select-none border-t border-burnt-umber">
                  <span>TRIVENI TERRACE</span>
                  <span>DEC 1986</span>
                  <span>FRAME #024</span>
                </div>
              </div>

              {/* Decorative small sticker badge */}
              <div className="absolute -bottom-6 -left-6 bg-gold text-burnt-umber px-4 py-2 rotate-[-6deg] font-mono text-[9px] uppercase tracking-widest font-bold shadow-lg">
                DELHI RETRO
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MENU SECTION */}
      <section 
        id="menu" 
        className="reveal-on-scroll py-24 md:py-36 px-6 md:px-12 bg-burnt-umber relative z-20 border-t border-gold/5"
      >
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
            <span className="font-mono text-[9px] tracking-[0.25em] text-gold uppercase mb-3 block">HOMESTYLE REFRESHMENTS</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-medium tracking-tight mb-6">
              Terrace <span className="italic font-light text-gold">Favorites</span>
            </h2>
            <p className="text-cream/70 text-sm md:text-base font-light">
              Simple, delicious meals cooked slow using local spices. Our recipes have 
              remained unaltered, providing consistent comfort to generations of guests.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-container">
            {MENU_ITEMS.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          {/* Footnote menu note */}
          <div className="mt-16 text-center border-t border-gold/10 pt-10">
            <p className="font-mono text-[9px] text-gold/60 uppercase tracking-widest max-w-lg mx-auto leading-relaxed">
              * GST @ 5% applicable · All items cooked with pure sunflower oil and fresh dairy ingredients. 
              Last food orders are taken at 9:15 PM.
            </p>
          </div>

        </div>
      </section>

      {/* GALLERY / AMBIENCE FILM STRIP SECTION */}
      <section 
        id="gallery" 
        className="reveal-on-scroll py-24 md:py-36 bg-gradient-to-b from-burnt-umber via-mahogany/30 to-burnt-umber relative z-20 overflow-hidden border-t border-gold/5"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex justify-between items-end mb-12">
          <div>
            <span className="font-mono text-[9px] tracking-widest text-gold uppercase mb-2 block">THE AMBIENCE</span>
            <h2 className="font-display text-4xl md:text-5xl text-cream font-semibold">
              Captures from <span className="italic font-light text-gold">the Courtyard</span>
            </h2>
          </div>
          
          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button
              onClick={() => scrollGallery("left")}
              className="p-3 border border-gold/30 hover:border-gold text-gold rounded-full transition-colors duration-300 hover:bg-gold/10"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollGallery("right")}
              className="p-3 border border-gold/30 hover:border-gold text-gold rounded-full transition-colors duration-300 hover:bg-gold/10"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Film Strip Horizontal Row */}
        <div className="relative w-full overflow-hidden px-4 md:px-12">
          
          {/* Transparent gradient side fades to mimic dark light leaks */}
          <div className="absolute left-0 top-0 bottom-0 w-8 md:w-24 bg-gradient-to-r from-burnt-umber to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 md:w-24 bg-gradient-to-l from-burnt-umber to-transparent z-10 pointer-events-none" />

          <div 
            ref={galleryRef}
            className="flex gap-10 overflow-x-auto py-10 px-4 md:px-12 scrollbar-none snap-x snap-mandatory"
            style={{ scrollbarWidth: "none" }}
          >
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                style={{
                  transform: `rotate(${item.angle}deg)`,
                }}
                className="flex-shrink-0 w-[280px] sm:w-[350px] snap-center hover:rotate-0 transition-transform duration-500 hover:scale-[1.02]"
              >
                {/* Traditional Cinematic Photographic Card Frame */}
                <div className="film-frame">
                  <div className="overflow-hidden bg-burnt-umber">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-[220px] sm:h-[280px] object-cover opacity-90 grayscale-[20%] sepia-[15%] transition-all duration-700 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="pt-4 pb-1 font-mono text-[9px] text-cream/70 flex justify-between items-center">
                    <span className="font-semibold tracking-wide text-gold">{item.title.toUpperCase()}</span>
                    <span className="text-cream/40">{item.subtitle}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cinematic caption underneath */}
        <div className="text-center mt-12">
          <p className="font-display text-2xl md:text-3xl italic text-cream/80 tracking-wide font-light">
            “Dine under the sky. Talk under the trees.”
          </p>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section 
        id="reviews" 
        className="reveal-on-scroll py-28 md:py-36 bg-mahogany/80 border-y border-gold/5 relative z-20 flex flex-col justify-center items-center overflow-hidden"
      >
        {/* Soft centered light radial glow */}
        <div className="absolute w-[400px] h-[400px] bg-gradient-to-r from-gold/10 to-transparent rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
          
          <div className="w-12 h-12 rounded-full border border-gold/20 bg-burnt-umber flex items-center justify-center mb-8 shadow-md">
            <Quote className="w-5 h-5 text-gold" />
          </div>

          {/* Large dynamic quoting slider */}
          <div className="min-h-[160px] md:min-h-[120px] flex items-center justify-center">
            <p 
              className={`font-display text-2xl md:text-4xl text-cream leading-relaxed transition-all duration-500 font-light max-w-3xl
                ${reviewFade ? "opacity-100 transform translate-y-0" : "opacity-0 transform -translate-y-4"}`}
            >
              “{REVIEWS[reviewIndex].quote}”
            </p>
          </div>

          {/* Author info */}
          <div className="mt-8">
            <h4 className={`font-mono text-xs text-gold uppercase tracking-widest font-semibold transition-opacity duration-500 ${reviewFade ? "opacity-100" : "opacity-0"}`}>
              {REVIEWS[reviewIndex].author}
            </h4>
            <p className={`font-mono text-[9px] text-cream/40 tracking-wider mt-1.5 transition-opacity duration-500 ${reviewFade ? "opacity-100" : "opacity-0"}`}>
              {REVIEWS[reviewIndex].rating}
            </p>
          </div>

          {/* Rotator dots indicator */}
          <div className="flex gap-2.5 mt-10">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setReviewFade(false);
                  setTimeout(() => {
                    setReviewIndex(idx);
                    setReviewFade(true);
                  }, 300);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 
                  ${idx === reviewIndex ? "bg-gold w-4" : "bg-gold/20"}`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* VISIT / INFO FOOTER */}
      <section 
        id="visit" 
        className="reveal-on-scroll py-24 md:py-32 px-6 md:px-12 bg-burnt-umber relative z-20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Column 1: Info */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[9px] tracking-widest text-gold uppercase mb-3 block">VISIT US</span>
                <h2 className="font-display text-4xl md:text-5xl text-cream font-medium tracking-tight mb-8">
                  Where Delhi <br />
                  <span className="italic font-light text-gold">meets to breathe.</span>
                </h2>
                
                {/* Specific details */}
                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex gap-4 items-start">
                    <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-mono text-[10px] tracking-wider text-cream/50 uppercase mb-1">ADDRESS</h4>
                      <p className="text-cream text-xs md:text-sm font-light leading-relaxed">
                        Triveni Kala Sangam, 205, Tansen Marg, Mandi House, New Delhi 110001
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex gap-4 items-start">
                    <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-mono text-[10px] tracking-wider text-cream/50 uppercase mb-1">TIMINGS</h4>
                      <p className="text-cream text-xs md:text-sm font-light">
                        Open Daily · 11:00 AM to 9:30 PM <br />
                        <span className="text-gold/60 text-[10px] font-mono tracking-wide">(Kitchen closes at 9:15 PM)</span>
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4 items-start">
                    <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-mono text-[10px] tracking-wider text-cream/50 uppercase mb-1">CONTACTS</h4>
                      <a href="tel:09971566904" className="text-cream hover:text-gold text-xs md:text-sm font-light transition-colors duration-300 block">
                        +91 99715 66904
                      </a>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="flex gap-4 items-start">
                    <Coffee className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-mono text-[10px] tracking-wider text-cream/50 uppercase mb-1">AVERAGE COST</h4>
                      <p className="text-cream text-xs md:text-sm font-light">
                        ₹400 – ₹600 per person
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-12 flex gap-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 py-3.5 bg-terracotta hover:bg-gold text-cream hover:text-burnt-umber font-mono text-[10px] tracking-widest uppercase transition-all duration-300 font-semibold rounded"
                >
                  Book a Table
                </button>
                <a
                  href="https://maps.google.com/?q=Triveni+Terrace+Cafe+Mandi+House+New+Delhi"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 border border-gold/30 hover:border-gold text-cream hover:bg-gold/5 font-mono text-[10px] tracking-widest uppercase transition-all duration-300 rounded flex items-center gap-1.5"
                >
                  <span>Get Directions</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold" />
                </a>
              </div>
            </div>

            {/* Column 2: Maps Embed */}
            <div className="lg:col-span-7 h-[300px] lg:h-[450px] relative">
              <div className="absolute -inset-4 bg-gold/5 rounded-2xl blur-xl pointer-events-none" />
              
              {/* Maps Framed board */}
              <div className="w-full h-full bg-mahogany p-3 rounded-xl border border-gold/20 shadow-2xl relative">
                {/* Decorative retro brass label on top edge */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gold text-burnt-umber text-[8px] font-mono uppercase tracking-widest font-bold px-3 py-1 rounded shadow">
                  LOCATOR
                </div>
                
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2133282464137!2d77.23190897621063!3d28.62331587567087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd2bf076594b%3A0xe5aefec2b656360c!2sTriveni%20Terrace%20Cafe!5e0!3m2!1sen!2sin!4v1719230000000!5m2!1sen!2sin" 
                  className="w-full h-full rounded border-0 opacity-80 invert-[0.9] grayscale contrast-[1.2]" 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Triveni Terrace Cafe Google Maps Locator"
                />
              </div>
            </div>

          </div>

          {/* Footer Copyright credits */}
          <div className="mt-20 md:mt-28 pt-8 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-4 text-cream/40 font-mono text-[9px] tracking-widest uppercase">
            <div>
              <span>© {new Date().getFullYear()} TRIVENI TERRACE CAFÉ.</span>
              <span className="hidden md:inline ml-2 border-l border-gold/20 pl-2">ALL RIGHTS RESERVED.</span>
            </div>
            <div className="flex gap-4">
              <span>DESIGNED FOR DELHI ARTISTS</span>
              <span className="w-1 h-1 rounded-full bg-gold/40 self-center" />
              <span>MANDI HOUSE</span>
            </div>
          </div>

        </div>
      </section>

      {/* RESERVATION DRAWER MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Modal Backdrop with cinematic blur */}
          <div 
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-burnt-umber/95 backdrop-blur-sm transition-opacity duration-300"
          />
          
          {/* Main card box */}
          <div className="relative bg-mahogany border border-gold/40 rounded-xl p-6 md:p-8 w-full max-w-lg shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-10 overflow-hidden box-glow-terracotta">
            
            {/* Dust effect inside modal */}
            <div className="absolute inset-0 opacity-30 pointer-events-none">
              <DustCanvas />
            </div>

            {/* Corner highlights */}
            <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-gold" />
            <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-gold" />
            <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-gold" />
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-gold" />

            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="font-mono text-[9px] tracking-[0.2em] text-gold uppercase block">SECURE BOOKING</span>
                <h3 className="font-display text-3xl text-cream font-medium mt-1">Reserve a Courtyard Table</h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-cream/40 hover:text-gold transition-colors duration-300"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center bg-gold/10 mb-6 text-gold animate-pulse">
                  <Calendar className="w-6 h-6" />
                </div>
                <h4 className="font-display text-2xl text-cream mb-2">Request Submitted!</h4>
                <p className="text-cream/70 text-sm max-w-xs mx-auto leading-relaxed">
                  We've received your request for {formData.guests} people on {formData.date || "today"}. 
                  A staff member will call you shortly to confirm.
                </p>
                <p className="font-mono text-[10px] text-gold mt-6 tracking-wide animate-pulse">
                  PREPARING THE KITCHEN...
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block font-mono text-[9px] tracking-wider text-cream/50 uppercase mb-1.5">NAME FOR THE TABLE</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full bg-burnt-umber border border-gold/20 focus:border-gold rounded px-4 py-2.5 text-cream text-sm placeholder-cream/30 focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                  />
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="block font-mono text-[9px] tracking-wider text-cream/50 uppercase mb-1.5">NUMBER OF GUEST COVERS</label>
                  <select 
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full bg-burnt-umber border border-gold/20 focus:border-gold rounded px-4 py-2.5 text-cream text-sm focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                  >
                    <option value="1" className="bg-mahogany">1 Person</option>
                    <option value="2" className="bg-mahogany">2 People</option>
                    <option value="3" className="bg-mahogany">3 People</option>
                    <option value="4" className="bg-mahogany">4 People</option>
                    <option value="5" className="bg-mahogany">5+ People (Group)</option>
                  </select>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[9px] tracking-wider text-cream/50 uppercase mb-1.5">DATE OF VISIT</label>
                    <input 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-burnt-umber border border-gold/20 focus:border-gold rounded px-4 py-2.5 text-cream text-sm focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] tracking-wider text-cream/50 uppercase mb-1.5">PREFERRED TIME</label>
                    <input 
                      type="time" 
                      required
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-burnt-umber border border-gold/20 focus:border-gold rounded px-4 py-2.5 text-cream text-sm focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                    />
                  </div>
                </div>

                {/* Note */}
                <div>
                  <label className="block font-mono text-[9px] tracking-wider text-cream/50 uppercase mb-1.5">SPECIAL SEATING REQUEST (OPTIONAL)</label>
                  <textarea 
                    rows={2}
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    placeholder="e.g. Under the large Peepal tree, wheelchair accessible"
                    className="w-full bg-burnt-umber border border-gold/20 focus:border-gold rounded px-4 py-2.5 text-cream text-sm placeholder-cream/30 focus:outline-none focus:ring-1 focus:ring-gold transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 mt-2 bg-terracotta hover:bg-gold text-cream hover:text-burnt-umber font-mono text-xs tracking-widest uppercase transition-all duration-300 font-bold rounded shadow-lg"
                >
                  Confirm Table Request
                </button>

                <p className="text-center font-mono text-[8px] text-cream/40 uppercase tracking-widest leading-relaxed">
                  * Table slots are held for up to 15 minutes after the booked timing slot. 
                  Direct assistance: <a href="tel:09971566904" className="text-gold hover:underline">099715 66904</a>
                </p>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
