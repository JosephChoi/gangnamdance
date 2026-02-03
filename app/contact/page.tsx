'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            오시는 길 & 문의
          </h1>
          <p className="font-body text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            궁금한 점이 있으시면 언제든지 연락주세요.
            <br />
            친절하게 안내해드리겠습니다.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-3xl font-bold text-black mb-8">
                  연락처 정보
                </h2>
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-[#d4af37]" />
                    </div>
                    <div>
                      <h3 className="font-body font-semibold text-black mb-1">
                        주소
                      </h3>
                      <p className="font-body text-gray-600">
                        서울시 강남구 강남대로 123
                        <br />
                        강남역 3번 출구 도보 5분
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                      <Phone className="h-6 w-6 text-[#d4af37]" />
                    </div>
                    <div>
                      <h3 className="font-body font-semibold text-black mb-1">
                        전화번호
                      </h3>
                      <p className="font-body text-gray-600">02-1234-5678</p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                      <Mail className="h-6 w-6 text-[#d4af37]" />
                    </div>
                    <div>
                      <h3 className="font-body font-semibold text-black mb-1">
                        이메일
                      </h3>
                      <p className="font-body text-gray-600">
                        info@dancestudio.com
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                      <Clock className="h-6 w-6 text-[#d4af37]" />
                    </div>
                    <div>
                      <h3 className="font-body font-semibold text-black mb-1">
                        운영 시간
                      </h3>
                      <p className="font-body text-gray-600">
                        월-금: 10:00 - 22:00
                        <br />
                        토-일: 10:00 - 20:00
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="h-80 bg-gray-200 rounded-lg overflow-hidden"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.4029853642937!2d127.02557831531762!3d37.49794997981054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca15a1f3b7b6f%3A0x6d1f3e9e7e9e7e9e!2z6rCV64Ko7Jet!5e0!3m2!1sko!2skr!4v1234567890123!5m2!1sko!2skr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dance Studio Location"
                />
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="font-display text-3xl font-bold text-black mb-6">
                문의하기
              </h2>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                    <Send className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-black mb-2">
                    문의가 접수되었습니다!
                  </h3>
                  <p className="font-body text-gray-600">
                    빠른 시일 내에 답변드리겠습니다.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block font-body font-medium text-black mb-2">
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
                    <label className="block font-body font-medium text-black mb-2">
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
                    <label className="block font-body font-medium text-black mb-2">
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
                    <label className="block font-body font-medium text-black mb-2">
                      문의 내용 *
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] font-body resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-[#d4af37] text-white font-body font-medium rounded-full hover:bg-[#c19b2b] transition-all hover:shadow-xl flex items-center justify-center space-x-2"
                  >
                    <span>문의 보내기</span>
                    <Send className="h-5 w-5" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Directions */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-black text-center mb-16">
            오시는 길
          </h2>
          <div className="space-y-6 font-body text-gray-600">
            <div>
              <h3 className="font-semibold text-black mb-2">지하철</h3>
              <p>2호선 강남역 3번 출구에서 도보 5분</p>
            </div>
            <div>
              <h3 className="font-semibold text-black mb-2">버스</h3>
              <p>
                간선: 146, 360, 740
                <br />
                지선: 3422, 4319
                <br />
                광역: 9303, 9407
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-black mb-2">주차</h3>
              <p>건물 지하 주차장 이용 가능 (2시간 무료)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
