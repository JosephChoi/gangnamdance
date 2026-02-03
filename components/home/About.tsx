'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Users, Heart, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: '전문 강사진',
    description: '뉴욕에서 수학하고 활동한 경력을 가진 전문 무용수들이 직접 지도합니다.',
  },
  {
    icon: Users,
    title: '소규모 클래스',
    description: '개인별 맞춤 지도가 가능한 소규모 정예 수업으로 진행됩니다.',
  },
  {
    icon: Heart,
    title: '체계적인 커리큘럼',
    description: '입문부터 고급까지 단계별로 설계된 체계적인 교육 프로그램을 제공합니다.',
  },
  {
    icon: Sparkles,
    title: '최고급 시설',
    description: '뉴욕 스타일의 모던한 인테리어와 최신 음향 시설을 갖춘 스튜디오입니다.',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-black">
            Dance Studio
          </h2>
          <p className="font-body text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            강남역 인근에 위치한 프리미엄 무용 교습소입니다.
            <br />
            뉴욕의 예술적 감성과 한국의 정서를 결합한 독특한 교육 철학으로
            <br />
            학생 개개인의 잠재력을 최대한 끌어냅니다.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group text-center space-y-5 p-8 rounded-3xl bg-white hover:bg-gradient-to-br hover:from-[#d4af37]/5 hover:to-transparent transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#d4af37]/20 to-[#d4af37]/5 group-hover:from-[#d4af37] group-hover:to-[#c19b2b] transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                <feature.icon className="h-10 w-10 text-[#d4af37] group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="font-display text-xl font-bold text-black group-hover:text-[#d4af37] transition-colors">
                {feature.title}
              </h3>
              <p className="font-body text-base text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12"
        >
          {[
            { number: '15+', label: '년 경력' },
            { number: '6', label: '전문 강사' },
            { number: '500+', label: '수강생' },
            { number: '4', label: '무용 장르' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-[#d4af37]">
                {stat.number}
              </div>
              <div className="font-body text-sm text-gray-600 mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
