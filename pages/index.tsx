"use client";
import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValue } from "framer-motion";

// --- 1. COMPONENTE DE REVELADO DE TEXTO (ESTILO VOGUN) ---
const TextReveal = ({ text }) => {
  const words = text.split(" ");
  return (
    <motion.div className="flex flex-wrap justify-center" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
      {words.map((word, i) => (
        <motion.span key={i} className="font-serif text-7xl md:text-9xl mr-6 lowercase" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

// --- 2. COMPONENTE DE TARJETA CON GLOW (PRECIO) ---
const PricingCard = () => {
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);
  return (
    <div onMouseMove={({ currentTarget, clientX, clientY }) => {
      let { left, top } = currentTarget.getBoundingClientRect();
      mouseX.set(clientX - left);
      mouseY.set(clientY - top);
    }} className="group relative max-w-sm mx-auto rounded-xl border border-[var(--border)] bg-white p-8 overflow-hidden">
      <motion.div className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition group-hover:opacity-100"
        style={{ background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, var(--primary), transparent 80%)`, padding: "2px" }}
      />
      <div className="relative z-10 text-center">
        <h3 className="font-serif text-4xl mb-4">Plan Vogun</h3>
        <p className="text-6xl font-serif">49€<span className="text-sm font-sans">/mes</span></p>
        <button className="mt-8 w-full bg-black text-white py-3 rounded-full font-bold">Reservar ahora</button>
      </div>
    </div>
  );
};

// --- 3. PÁGINA PRINCIPAL ---
export default function Page() {
  return (
    <main className="min-h-screen bg-[#fcfaf7] text-[#1a1a1a]">
      {/* Estilos embebidos para que no tengas que buscar el archivo CSS */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Prata&display=swap');
        :root {
          --primary: oklch(0.6242 0.0859 232.1578);
          --border: rgba(0,0,0,0.1);
        }
        .font-serif { font-family: 'Prata', serif; }
      `}</style>

      <nav className="p-8 flex justify-between items-center">
        <span className="font-serif text-2xl">vogun.</span>
        <button className="border border-black px-6 py-2 rounded-full text-sm">Menú</button>
      </nav>

      <section className="py-20 text-center">
        <TextReveal text="vogun dental studio" />
        <p className="mt-10 text-[var(--muted-foreground)] max-w-md mx-auto">
          Excelencia dental con un enfoque minimalista y editorial.
        </p>
      </section>

      <section className="py-20 px-4">
        <PricingCard />
      </section>
    </main>