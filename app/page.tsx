"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import data from "../content.json";
import Magnetic from "@/components/Magnetic";

function isVideo(url: string) {
  return url.endsWith(".mp4") || url.endsWith(".webm") || url.endsWith(".mov");
}

export default function Home() {
  const { profile, contact, portfolio } = data;
  
  // Hero Scroll
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0]);
  const heroScale = useTransform(heroScroll, [0, 1], [1, 1.1]);
  const maskSize = useTransform(heroScroll, [0, 1], ["100%", "50%"]);

  // Horizontal Scroll
  const horizontalRef = useRef(null);
  const { scrollYProgress: horizontalScroll } = useScroll({
    target: horizontalRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(horizontalScroll, [0, 1], ["0%", `-${(portfolio.length - 1) * 100}%`]);

  return (
    <main className="bg-black text-white">
      {/* Header / Nav */}
      <header className="fixed top-0 left-0 w-full p-6 md:p-10 flex justify-between items-center z-50 mix-blend-difference">
        <Magnetic>
          <div className="hover-target cursor-pointer p-4 -m-4">
            <h1 className="text-sm md:text-base font-medium tracking-[0.2em] uppercase">{profile.name}</h1>
          </div>
        </Magnetic>
        <div className="text-xs md:text-sm tracking-[0.1em] uppercase flex gap-6">
          <Magnetic><a href="#work" className="hover-target hover:opacity-50 transition-opacity p-2">Work</a></Magnetic>
          <Magnetic><a href="#contact" className="hover-target hover:opacity-50 transition-opacity p-2">Contact</a></Magnetic>
        </div>
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[150vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          <motion.div 
            className="absolute inset-0 w-full h-full origin-center"
            style={{ 
              y: heroY, 
              opacity: heroOpacity, 
              scale: heroScale,
              clipPath: useTransform(maskSize, (s) => `circle(${s} at 50% 50%)`)
            }}
          >
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            {isVideo(profile.profileImage) ? (
              <video
                src={profile.profileImage}
                autoPlay
                loop
                muted
                playsInline
                className="object-cover object-center w-full h-full"
              />
            ) : (
              <Image
                src={profile.profileImage}
                alt={profile.name}
                fill
                className="object-cover object-center"
                priority
              />
            )}
          </motion.div>

          <div className="relative z-20 text-center px-4 w-full mix-blend-difference">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 2.5, ease: [0.76, 0, 0.24, 1] }}
              className="flex flex-col items-center"
            >
              <h2 className="text-[15vw] font-bold tracking-tighter uppercase leading-[0.8] w-full text-center hover-target">
                {profile.name.split(' ')[0]} <br/>
                <span className="text-transparent" style={{ WebkitTextStroke: "2px white" }}>
                  {profile.name.split(' ').slice(1).join(' ')}
                </span>
              </h2>
              <p className="mt-6 md:mt-10 text-xs md:text-sm tracking-[0.3em] uppercase text-zinc-300">
                {profile.title}
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white hover-target cursor-pointer"
          >
            <ArrowDown className="w-8 h-8 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* Intro / Statement */}
      <section className="py-40 px-6 md:px-10 max-w-6xl mx-auto text-center relative z-10 bg-black">
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="text-3xl md:text-5xl lg:text-7xl font-light leading-tight text-zinc-200 uppercase hover-target"
        >
          "{profile.bio}"
        </motion.p>
      </section>

      {/* Portfolio Gallery - Advanced Horizontal Scroll */}
      <section id="work" ref={horizontalRef} className="relative z-10" style={{ height: `${portfolio.length * 100}vh` }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-zinc-950 flex flex-col justify-center">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 mix-blend-difference pointer-events-none w-full text-center">
            <h2 className="text-[15vw] font-bold tracking-tighter uppercase opacity-10 whitespace-nowrap">
              Selected Work
            </h2>
          </div>
          
          <motion.div className="flex h-full items-center z-10" style={{ x }}>
            {portfolio.map((item, index) => (
              <div
                key={item.id}
                className="w-screen h-screen flex-shrink-0 relative group hover-target overflow-hidden"
              >
                {/* Media Container - Full Screen but whole image visible */}
                <div className="absolute inset-0 w-full h-full bg-black flex items-center justify-center p-8 md:p-0 overflow-hidden">
                  <div 
                    className="flex items-center justify-center"
                    style={{
                      width: item.rotation ? '100vh' : '100vw',
                      height: item.rotation ? '100vw' : '100vh',
                      transform: `rotate(${item.rotation || 0}deg)`
                    }}
                  >
                    {isVideo(item.mediaUrl) ? (
                      <video
                        src={item.mediaUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-contain transition-transform duration-1000 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative w-full h-full">
                        <Image
                          src={item.mediaUrl}
                          alt={item.title}
                          fill
                          className="object-contain transition-transform duration-1000 group-hover:scale-105"
                        />
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Text Overlay */}
                <div className="absolute inset-0 p-8 md:p-24 flex flex-col items-start justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20">
                  <p className="text-xs md:text-sm tracking-[0.2em] uppercase mb-1 md:mb-2 text-zinc-300">
                    {item.category}
                  </p>
                  <h3 className="text-3xl md:text-8xl font-bold tracking-tighter uppercase">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer / Contact */}
      <section id="contact" className="py-40 px-6 md:px-20 bg-black relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="flex flex-col"
          >
            <h2 className="text-[12vw] font-bold tracking-tighter leading-[0.8] hover-target cursor-pointer">
              LET'S CREATE
            </h2>
            <h2 className="text-[12vw] font-bold tracking-tighter text-zinc-600 leading-[0.8] hover-target cursor-pointer">
              TOGETHER.
            </h2>
          </motion.div>
          
          <div className="flex flex-col md:flex-row gap-12 text-2xl md:text-4xl font-light mt-10">
            <Magnetic>
              <div className="p-4">
                <a href={`mailto:${contact.email}`} className="hover-target hover:text-zinc-400 transition-colors">
                  {contact.email}
                </a>
              </div>
            </Magnetic>
            <Magnetic>
              <div className="p-4">
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="hover-target hover:text-zinc-400 transition-colors">
                  Instagram ↗
                </a>
              </div>
            </Magnetic>
          </div>
        </div>
      </section>
      
      <footer className="py-10 px-6 md:px-10 bg-black flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 uppercase tracking-widest relative z-10 border-t border-zinc-900">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        <p>Built with Vision</p>
      </footer>
    </main>
  );
}
