export interface Class {
  id: string;
  name: string;
  type: 'ballet' | 'contemporary' | 'hiphop' | 'jazz';
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  duration: number;
  price: number;
  instructor: string;
  image: string;
}

export const classes: Class[] = [
  // 발레
  {
    id: 'ballet-beginner',
    name: '클래식 발레 입문',
    type: 'ballet',
    level: 'beginner',
    description: '발레의 기초부터 체계적으로 배우는 입문 클래스입니다. 바른 자세와 기본 동작을 익히며 우아함을 표현하는 법을 배웁니다.',
    duration: 60,
    price: 150000,
    instructor: '이서연',
    image: 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?w=1200&q=80',
  },
  {
    id: 'ballet-intermediate',
    name: '클래식 발레 중급',
    type: 'ballet',
    level: 'intermediate',
    description: '포인트 워크와 고난도 테크닉을 익히는 중급 발레 클래스입니다. 더욱 섬세한 표현력을 개발합니다.',
    duration: 75,
    price: 180000,
    instructor: '이서연',
    image: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=1200&q=80',
  },
  {
    id: 'ballet-advanced',
    name: '클래식 발레 고급',
    type: 'ballet',
    level: 'advanced',
    description: '전문적인 발레 테크닉과 레퍼토리를 완성하는 고급 클래스입니다. 무대 공연을 목표로 합니다.',
    duration: 90,
    price: 200000,
    instructor: '이서연',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80',
  },
  
  // 현대무용
  {
    id: 'contemporary-beginner',
    name: '현대무용 입문',
    type: 'contemporary',
    level: 'beginner',
    description: '자유롭고 창의적인 움직임을 탐구하는 현대무용 입문 클래스입니다. 신체의 자연스러운 흐름을 발견합니다.',
    duration: 60,
    price: 140000,
    instructor: '박지민',
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=1200&q=80',
  },
  {
    id: 'contemporary-intermediate',
    name: '현대무용 중급',
    type: 'contemporary',
    level: 'intermediate',
    description: '감정 표현과 즉흥 연기를 결합한 중급 현대무용 클래스입니다. 개인의 예술성을 발전시킵니다.',
    duration: 75,
    price: 170000,
    instructor: '박지민',
    image: 'https://images.unsplash.com/photo-1545224144-b38cd309ef69?w=1200&q=80',
  },
  
  // 힙합
  {
    id: 'hiphop-beginner',
    name: '힙합 댄스 입문',
    type: 'hiphop',
    level: 'beginner',
    description: '뉴욕 스트릿 스타일의 힙합 댄스를 배우는 입문 클래스입니다. 그루브와 리듬감을 익힙니다.',
    duration: 60,
    price: 130000,
    instructor: '김태양',
    image: 'https://images.unsplash.com/photo-1547153760-18fc9498041f?w=1200&q=80',
  },
  {
    id: 'hiphop-intermediate',
    name: '힙합 댄스 중급',
    type: 'hiphop',
    level: 'intermediate',
    description: '파워풀한 동작과 프리스타일을 익히는 중급 힙합 클래스입니다. 자신만의 스타일을 개발합니다.',
    duration: 75,
    price: 160000,
    instructor: '김태양',
    image: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=1200&q=80',
  },
  {
    id: 'hiphop-advanced',
    name: '힙합 댄스 고급',
    type: 'hiphop',
    level: 'advanced',
    description: '브레이킹과 고난도 기술을 마스터하는 고급 힙합 클래스입니다. 배틀과 공연을 준비합니다.',
    duration: 90,
    price: 190000,
    instructor: '김태양',
    image: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=1200&q=80',
  },
  
  // 재즈
  {
    id: 'jazz-beginner',
    name: '재즈 댄스 입문',
    type: 'jazz',
    level: 'beginner',
    description: '에너지 넘치는 재즈 댄스의 기본을 배우는 입문 클래스입니다. 브로드웨이 스타일의 움직임을 익힙니다.',
    duration: 60,
    price: 140000,
    instructor: '최유나',
    image: 'https://images.unsplash.com/photo-1520452112805-c6692c840af0?w=1200&q=80',
  },
  {
    id: 'jazz-intermediate',
    name: '재즈 댄스 중급',
    type: 'jazz',
    level: 'intermediate',
    description: '뮤지컬과 공연을 위한 중급 재즈 댄스 클래스입니다. 표현력과 테크닉을 동시에 향상시킵니다.',
    duration: 75,
    price: 170000,
    instructor: '최유나',
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=1200&q=80',
  },
];

export const getClassesByType = (type: Class['type']) => {
  return classes.filter(c => c.type === type);
};

export const getClassesByLevel = (level: Class['level']) => {
  return classes.filter(c => c.level === level);
};

export const getClassById = (id: string) => {
  return classes.find(c => c.id === id);
};
