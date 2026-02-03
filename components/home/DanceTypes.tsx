'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const danceTypes = [
  {
    id: 'ballet',
    name: '클래식 발레',
    description: '우아함과 정확한 테크닉을 중시하는 클래식 발레. 기초부터 고급까지 체계적인 교육.',
    image: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?w=800&q=80',
    color: 'from-purple-500/20 to-pink-500/20',
  },
  {
    id: 'contemporary',
    name: '현대무용',
    description: '자유롭고 창의적인 움직임을 탐구하는 현대무용. 감정 표현과 예술성을 개발.',
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&q=80',
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    id: 'hiphop',
    name: '힙합 댄스',
    description: '뉴욕 스트릿 스타일의 힙합 댄스. 그루브와 파워풀한 동작을 익히는 수업.',
    image: 'https://images.unsplash.com/photo-1547153760-18fc9498041f?w=800&q=80',
    color: 'from-orange-500/20 to-red-500/20',
  },
  {
    id: 'jazz',
    name: '재즈 댄스',
    description: '에너지 넘치는 브로드웨이 스타일의 재즈 댄스. 뮤지컬과 공연을 위한 교육.',
    image: 'https://images.unsplash.com/photo-1520452112805-c6692c840af0?w=800&q=80',
    color: 'from-yellow-500/20 to-amber-500/20',
  },
];

export default function DanceTypes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-black">
            수업 안내
          </h2>
          <p className="font-body text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            다양한 장르의 무용 수업을 제공합니다.
            <br />
            자신에게 맞는 스타일을 찾아보세요.
          </p>
        </motion.div>

        {/* Dance Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {danceTypes.map((dance, index) => (
            <motion.div
              key={dance.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={`/classes#${dance.id}`}
                className="group block relative h-[28rem] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <Image
                  src={dance.image}
                  alt={dance.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${dance.color} to-black/70 transition-all duration-500 group-hover:to-black/60`} />
                
                {/* Content */}
                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="font-display text-4xl font-bold text-white mb-4 group-hover:text-[#d4af37] transition-colors">
                      {dance.name}
                    </h3>
                    <p className="font-body text-lg text-white/95 mb-6 leading-relaxed">
                      {dance.description}
                    </p>
                    <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white font-body font-semibold group-hover:bg-[#d4af37] group-hover:text-white transition-all duration-300">
                      자세히 보기
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
                    </div>
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-20"
        >
          <Link
            href="/classes"
            className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-black to-gray-900 text-white font-body font-semibold text-lg rounded-full hover:from-[#d4af37] hover:to-[#c19b2b] transition-all duration-500 hover:shadow-2xl hover:scale-105"
          >
            전체 수업 보기
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
