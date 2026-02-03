import Link from 'next/link';
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 lg:gap-12">
          {/* About */}
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold">DANCE STUDIO</h3>
            <p className="font-body text-sm text-gray-400 leading-relaxed">
              뉴욕 스타일의 모던하고 세련된 무용 교습소입니다. 
              전문 강사진과 함께 당신의 춤을 완성하세요.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#d4af37] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#d4af37] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#d4af37] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">빠른 링크</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/classes"
                  className="font-body text-sm text-gray-400 hover:text-[#d4af37] transition-colors"
                >
                  수업 안내
                </Link>
              </li>
              <li>
                <Link
                  href="/instructors"
                  className="font-body text-sm text-gray-400 hover:text-[#d4af37] transition-colors"
                >
                  강사 소개
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="font-body text-sm text-gray-400 hover:text-[#d4af37] transition-colors"
                >
                  갤러리
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="font-body text-sm text-gray-400 hover:text-[#d4af37] transition-colors"
                >
                  수업 예약
                </Link>
              </li>
            </ul>
          </div>

          {/* Classes */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">수업 종류</h3>
            <ul className="space-y-2">
              <li className="font-body text-sm text-gray-400">클래식 발레</li>
              <li className="font-body text-sm text-gray-400">현대무용</li>
              <li className="font-body text-sm text-gray-400">힙합 댄스</li>
              <li className="font-body text-sm text-gray-400">재즈 댄스</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-semibold">연락처</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-gray-400">
                  서울시 강남구 강남대로 123<br />
                  강남역 3번 출구 도보 5분
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#d4af37] flex-shrink-0" />
                <span className="font-body text-sm text-gray-400">
                  02-1234-5678
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#d4af37] flex-shrink-0" />
                <span className="font-body text-sm text-gray-400">
                  info@dancestudio.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-body text-sm text-gray-400">
              © 2026 Dance Studio. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                href="/privacy"
                className="font-body text-sm text-gray-400 hover:text-[#d4af37] transition-colors"
              >
                개인정보처리방침
              </Link>
              <Link
                href="/terms"
                className="font-body text-sm text-gray-400 hover:text-[#d4af37] transition-colors"
              >
                이용약관
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
