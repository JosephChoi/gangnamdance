'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { classes } from '@/lib/data/classes';
import { Check } from 'lucide-react';

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    classId: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedClass = classes.find(c => c.id === formData.classId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 실제로는 여기서 API 호출 등을 수행
    setSubmitted(true);
  };

  const timeSlots = [
    '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-16"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
          <Check className="h-10 w-10 text-green-600" />
        </div>
        <h2 className="font-display text-3xl font-bold text-black mb-4">
          예약이 완료되었습니다!
        </h2>
        <p className="font-body text-lg text-gray-600 mb-8">
          입력하신 이메일로 예약 확인 메일을 발송했습니다.
          <br />
          곧 연락드리겠습니다.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setStep(1);
            setFormData({
              classId: '',
              date: '',
              time: '',
              name: '',
              email: '',
              phone: '',
              message: '',
            });
          }}
          className="px-8 py-3 bg-[#d4af37] text-white font-body font-medium rounded-full hover:bg-[#c19b2b] transition-all"
        >
          새로운 예약하기
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto w-full">
      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-16">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-body font-semibold transition-all ${
                step >= s
                  ? 'bg-[#d4af37] text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {s}
            </div>
            {s < 3 && (
              <div
                className={`w-16 h-1 mx-2 transition-all ${
                  step > s ? 'bg-[#d4af37]' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: 수업 선택 */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-black text-center">
              수업 선택
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {classes.map((cls) => (
                <label
                  key={cls.id}
                  className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.classId === cls.id
                      ? 'border-[#d4af37] bg-[#d4af37]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="classId"
                    value={cls.id}
                    checked={formData.classId === cls.id}
                    onChange={(e) =>
                      setFormData({ ...formData, classId: e.target.value })
                    }
                    className="sr-only"
                  />
                  <div className="font-body font-semibold text-black mb-1">
                    {cls.name}
                  </div>
                  <div className="font-body text-sm text-gray-600">
                    {cls.instructor} · {cls.duration}분
                  </div>
                  <div className="font-body text-sm font-semibold text-[#d4af37] mt-2">
                    {cls.price.toLocaleString()}원/월
                  </div>
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!formData.classId}
              className="w-full px-8 py-4 bg-[#d4af37] text-white font-body font-medium rounded-full hover:bg-[#c19b2b] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              다음 단계
            </button>
          </motion.div>
        )}

        {/* Step 2: 날짜 및 시간 선택 */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-black text-center">
              날짜 및 시간 선택
            </h2>
            
            {selectedClass && (
              <div className="p-4 bg-[#d4af37]/10 rounded-lg">
                <p className="font-body text-sm text-gray-600">선택한 수업</p>
                <p className="font-body font-semibold text-black">
                  {selectedClass.name}
                </p>
              </div>
            )}

            <div>
              <label className="block font-body font-medium text-black mb-2">
                날짜 선택
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] font-body"
                required
              />
            </div>

            <div>
              <label className="block font-body font-medium text-black mb-3">
                시간 선택
              </label>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                {timeSlots.map((time) => (
                  <label
                    key={time}
                    className={`block p-3 border-2 rounded-lg cursor-pointer text-center transition-all ${
                      formData.time === time
                        ? 'border-[#d4af37] bg-[#d4af37]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="time"
                      value={time}
                      checked={formData.time === time}
                      onChange={(e) =>
                        setFormData({ ...formData, time: e.target.value })
                      }
                      className="sr-only"
                    />
                    <span className="font-body font-medium">{time}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 px-8 py-4 bg-gray-200 text-gray-700 font-body font-medium rounded-full hover:bg-gray-300 transition-all"
              >
                이전
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={!formData.date || !formData.time}
                className="flex-1 px-8 py-4 bg-[#d4af37] text-white font-body font-medium rounded-full hover:bg-[#c19b2b] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                다음 단계
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: 개인 정보 입력 */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-black text-center">
              개인 정보 입력
            </h2>

            <div>
              <label className="block font-body font-medium text-black mb-3">
                이름 *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] font-body"
                required
              />
            </div>

            <div>
              <label className="block font-body font-medium text-black mb-3">
                이메일 *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] font-body"
                required
              />
            </div>

            <div>
              <label className="block font-body font-medium text-black mb-3">
                전화번호 *
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] font-body"
                required
              />
            </div>

            <div>
              <label className="block font-body font-medium text-black mb-3">
                문의사항 (선택)
              </label>
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] font-body resize-none"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 px-8 py-4 bg-gray-200 text-gray-700 font-body font-medium rounded-full hover:bg-gray-300 transition-all"
              >
                이전
              </button>
              <button
                type="submit"
                className="flex-1 px-8 py-4 bg-[#d4af37] text-white font-body font-medium rounded-full hover:bg-[#c19b2b] transition-all"
              >
                예약 완료
              </button>
            </div>
          </motion.div>
        )}
      </form>
    </div>
  );
}
