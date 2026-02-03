import { Metadata } from 'next';
import { galleryImages } from '@/lib/data/gallery';
import ImageGrid from '@/components/gallery/ImageGrid';

export const metadata: Metadata = {
  title: '갤러리 | Dance Studio',
  description: '수업 현장, 공연, 스튜디오 시설 사진을 확인하세요.',
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            갤러리
          </h1>
          <p className="font-body text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            수업 현장과 공연의 순간들,
            <br />
            그리고 우리의 아름다운 스튜디오를 만나보세요.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ImageGrid images={galleryImages} />
        </div>
      </section>
    </div>
  );
}
