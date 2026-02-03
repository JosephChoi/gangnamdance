import { Metadata } from 'next';
import { instructors } from '@/lib/data/instructors';
import InstructorCard from '@/components/instructors/InstructorCard';

export const metadata: Metadata = {
  title: '강사 소개 | Dance Studio',
  description: '뉴욕에서 수학하고 활동한 경력을 가진 전문 무용수들이 직접 지도합니다.',
};

export default function InstructorsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            강사 소개
          </h1>
          <p className="font-body text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            뉴욕에서 수학하고 활동한 경력을 가진
            <br />
            전문 무용수들이 직접 지도합니다.
          </p>
        </div>
      </section>

      {/* Instructors Grid */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {instructors.map((instructor, index) => (
              <InstructorCard
                key={instructor.id}
                instructor={instructor}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-black text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            전문 강사진과 함께<br />당신의 춤을 완성하세요
          </h2>
          <p className="font-body text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            각 분야의 전문가들이 학생 개개인의 수준과 목표에 맞춰
            <br />
            체계적이고 세심한 지도를 제공합니다.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/booking"
              className="px-8 py-4 bg-[#d4af37] text-white font-body font-medium rounded-full hover:bg-[#c19b2b] transition-all hover:shadow-xl"
            >
              무료 체험 수업 신청
            </a>
            <a
              href="/contact"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-body font-medium rounded-full border-2 border-white/30 hover:bg-white/20 transition-all"
            >
              문의하기
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
