export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'ballet' | 'contemporary' | 'hiphop' | 'jazz' | 'studio' | 'performance';
  title: string;
}

export const galleryImages: GalleryImage[] = [
  // 발레
  {
    id: 'gallery-1',
    src: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?w=800&q=80',
    alt: '발레 수업 현장',
    category: 'ballet',
    title: '클래식 발레 클래스',
  },
  {
    id: 'gallery-2',
    src: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=800&q=80',
    alt: '발레 포인트 워크',
    category: 'ballet',
    title: '포인트 워크 연습',
  },
  {
    id: 'gallery-3',
    src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
    alt: '발레 공연',
    category: 'performance',
    title: '연말 발표회',
  },
  
  // 현대무용
  {
    id: 'gallery-4',
    src: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&q=80',
    alt: '현대무용 수업',
    category: 'contemporary',
    title: '현대무용 클래스',
  },
  {
    id: 'gallery-5',
    src: 'https://images.unsplash.com/photo-1545224144-b38cd309ef69?w=800&q=80',
    alt: '현대무용 즉흥 연기',
    category: 'contemporary',
    title: '즉흥 연기 워크샵',
  },
  {
    id: 'gallery-6',
    src: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=800&q=80',
    alt: '현대무용 공연',
    category: 'performance',
    title: '현대무용 쇼케이스',
  },
  
  // 힙합
  {
    id: 'gallery-7',
    src: 'https://images.unsplash.com/photo-1547153760-18fc9498041f?w=800&q=80',
    alt: '힙합 댄스 수업',
    category: 'hiphop',
    title: '힙합 댄스 클래스',
  },
  {
    id: 'gallery-8',
    src: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=800&q=80',
    alt: '힙합 배틀',
    category: 'hiphop',
    title: '힙합 배틀 이벤트',
  },
  {
    id: 'gallery-9',
    src: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
    alt: '스트릿 댄스',
    category: 'hiphop',
    title: '스트릿 댄스 워크샵',
  },
  
  // 재즈
  {
    id: 'gallery-10',
    src: 'https://images.unsplash.com/photo-1520452112805-c6692c840af0?w=800&q=80',
    alt: '재즈 댄스 수업',
    category: 'jazz',
    title: '재즈 댄스 클래스',
  },
  {
    id: 'gallery-11',
    src: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
    alt: '재즈 공연',
    category: 'performance',
    title: '재즈 댄스 공연',
  },
  
  // 스튜디오
  {
    id: 'gallery-12',
    src: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&q=80',
    alt: '댄스 스튜디오 인테리어',
    category: 'studio',
    title: 'Studio A',
  },
  {
    id: 'gallery-13',
    src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
    alt: '댄스 스튜디오 시설',
    category: 'studio',
    title: 'Studio B',
  },
  {
    id: 'gallery-14',
    src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80',
    alt: '댄스 스튜디오 전경',
    category: 'studio',
    title: '스튜디오 전경',
  },
  
  // 추가 공연 사진
  {
    id: 'gallery-15',
    src: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=800&q=80',
    alt: '단체 공연',
    category: 'performance',
    title: '연말 발표회',
  },
  {
    id: 'gallery-16',
    src: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&q=80',
    alt: '솔로 공연',
    category: 'performance',
    title: '솔로 퍼포먼스',
  },
];

export const getImagesByCategory = (category: GalleryImage['category']) => {
  return galleryImages.filter(img => img.category === category);
};

export const categoryNames = {
  ballet: '발레',
  contemporary: '현대무용',
  hiphop: '힙합',
  jazz: '재즈',
  studio: '스튜디오',
  performance: '공연',
};
