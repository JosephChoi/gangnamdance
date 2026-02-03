import { Metadata } from 'next';
import BookingForm from '@/components/booking/BookingForm';

export const metadata: Metadata = {
  title: '수업 예약 | Dance Studio',
  description: '무료 체험 수업을 예약하고 당신의 춤을 시작하세요.',
};

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            수업 예약
          </h1>
          <p className="font-body text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            무료 체험 수업을 예약하고
            <br />
            당신의 춤을 시작하세요.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingForm />
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black text-center mb-16">
            예약 안내
          </h2>
          <div className="space-y-6 font-body text-gray-600">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#d4af37] text-white flex items-center justify-center font-semibold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2">수업 선택</h3>
                <p>원하시는 무용 장르와 레벨의 수업을 선택해주세요.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#d4af37] text-white flex items-center justify-center font-semibold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2">날짜 및 시간</h3>
                <p>체험 수업을 받고 싶은 날짜와 시간을 선택해주세요.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#d4af37] text-white flex items-center justify-center font-semibold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2">개인 정보</h3>
                <p>연락 가능한 이메일과 전화번호를 입력해주세요.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#d4af37] text-white flex items-center justify-center font-semibold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2">확인 연락</h3>
                <p>예약 확인 후 24시간 내에 연락드립니다.</p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-[#d4af37]/10 rounded-lg">
            <h3 className="font-display text-xl font-bold text-black mb-4">
              유의사항
            </h3>
            <ul className="space-y-2 font-body text-gray-600 list-disc list-inside">
              <li>체험 수업은 1회 무료로 제공됩니다.</li>
              <li>편안한 복장과 실내화를 준비해주세요.</li>
              <li>수업 시작 10분 전까지 도착해주시기 바랍니다.</li>
              <li>예약 변경이나 취소는 수업 24시간 전까지 가능합니다.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
