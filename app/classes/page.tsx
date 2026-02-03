import { Metadata } from 'next';
import { classes } from '@/lib/data/classes';
import ClassCard from '@/components/classes/ClassCard';
import Schedule from '@/components/classes/Schedule';

export const metadata: Metadata = {
  title: '수업 안내 | Dance Studio',
  description: '발레, 현대무용, 힙합, 재즈 댄스 수업 안내. 입문부터 고급까지 다양한 레벨의 수업을 제공합니다.',
};

export default function ClassesPage() {
  const balletClasses = classes.filter(c => c.type === 'ballet');
  const contemporaryClasses = classes.filter(c => c.type === 'contemporary');
  const hiphopClasses = classes.filter(c => c.type === 'hiphop');
  const jazzClasses = classes.filter(c => c.type === 'jazz');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            수업 안내
          </h1>
          <p className="font-body text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            다양한 장르와 레벨의 무용 수업을 제공합니다.
            <br />
            자신에게 맞는 수업을 찾아보세요.
          </p>
        </div>
      </section>

      {/* Ballet Section */}
      <section id="ballet" className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-black mb-4">
              클래식 발레
            </h2>
            <p className="font-body text-lg md:text-xl text-gray-600">
              우아함과 정확한 테크닉을 중시하는 클래식 발레
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {balletClasses.map((classData, index) => (
              <ClassCard key={classData.id} classData={classData} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contemporary Section */}
      <section id="contemporary" className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-black mb-4">
              현대무용
            </h2>
            <p className="font-body text-lg md:text-xl text-gray-600">
              자유롭고 창의적인 움직임을 탐구하는 현대무용
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {contemporaryClasses.map((classData, index) => (
              <ClassCard key={classData.id} classData={classData} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Hip Hop Section */}
      <section id="hiphop" className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-black mb-4">
              힙합 댄스
            </h2>
            <p className="font-body text-lg md:text-xl text-gray-600">
              뉴욕 스트릿 스타일의 역동적인 힙합 댄스
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {hiphopClasses.map((classData, index) => (
              <ClassCard key={classData.id} classData={classData} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Jazz Section */}
      <section id="jazz" className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-black mb-4">
              재즈 댄스
            </h2>
            <p className="font-body text-lg md:text-xl text-gray-600">
              에너지 넘치는 브로드웨이 스타일의 재즈 댄스
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {jazzClasses.map((classData, index) => (
              <ClassCard key={classData.id} classData={classData} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Schedule />
        </div>
      </section>
    </div>
  );
}
