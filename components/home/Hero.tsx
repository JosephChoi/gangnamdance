'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?w=1920&q=80"
          alt="Dance Studio Hero"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8 max-w-5xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight px-4">
              뉴욕에서 온<br />춤의 예술
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-body text-lg md:text-xl text-white/90 max-w-3xl mx-auto px-4"
          >
            모던하고 세련된 뉴욕 스타일의 무용 교육
            <br />
            전문 강사진과 함께 당신의 춤을 완성하세요
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          >
            <Link
              href="/booking"
              className="group relative px-10 py-5 bg-gradient-to-r from-[#d4af37] to-[#c19b2b] text-white font-body font-semibold text-lg rounded-full overflow-hidden transition-all hover:shadow-2xl hover:shadow-[#d4af37]/50 hover:scale-105"
            >
              <span className="relative z-10">무료 체험 수업 신청</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#c19b2b] to-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link
              href="/classes"
              className="px-10 py-5 bg-white/10 backdrop-blur-md text-white font-body font-semibold text-lg rounded-full border-2 border-white/40 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
            >
              수업 둘러보기
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors"
        aria-label="스크롤 다운"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="h-8 w-8" />
        </motion.div>
      </motion.button>
    </section>
  );
}
