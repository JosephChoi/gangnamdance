export interface Instructor {
  id: string;
  name: string;
  specialty: string[];
  bio: string;
  experience: string;
  image: string;
  education: string[];
}

export const instructors: Instructor[] = [
  {
    id: 'lee-seoyeon',
    name: '이서연',
    specialty: ['클래식 발레', '포인트 워크', '발레 테크닉'],
    bio: 'Juilliard School에서 발레를 전공하고 뉴욕 City Ballet에서 활동한 경력을 가진 전문 발레리나입니다. 우아함과 정확한 테크닉을 중시하며, 학생 개개인의 잠재력을 끌어내는 것을 목표로 합니다.',
    experience: '15년',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
    education: [
      'Juilliard School 발레 전공',
      'New York City Ballet 단원',
      '국립발레단 수석 무용수',
    ],
  },
  {
    id: 'park-jimin',
    name: '박지민',
    specialty: ['현대무용', '즉흥 연기', '안무'],
    bio: 'Alvin Ailey American Dance Theater에서 수학하고 뉴욕 현대무용계에서 활동한 안무가입니다. 감정 표현과 창의적인 움직임을 통해 학생들의 예술성을 개발합니다.',
    experience: '12년',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80',
    education: [
      'Alvin Ailey American Dance Theater',
      'Martha Graham School of Contemporary Dance',
      '서울예술대학교 현대무용과',
    ],
  },
  {
    id: 'kim-taeyang',
    name: '김태양',
    specialty: ['힙합', '브레이킹', '스트릿 댄스'],
    bio: '뉴욕 브루클린에서 스트릿 댄스를 시작하여 국제 배틀 대회에서 다수 수상한 힙합 댄서입니다. 진정한 그루브와 자신만의 스타일을 찾도록 돕습니다.',
    experience: '10년',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
    education: [
      'Broadway Dance Center NYC',
      'Peridance Capezio Center',
      '국제 힙합 배틀 챔피언십 우승',
    ],
  },
  {
    id: 'choi-yuna',
    name: '최유나',
    specialty: ['재즈 댄스', '뮤지컬', '공연 안무'],
    bio: 'Broadway에서 뮤지컬 댄서로 활동하며 다양한 작품에 참여한 경험을 가진 재즈 댄스 전문가입니다. 에너지 넘치는 수업으로 학생들에게 무대의 즐거움을 전달합니다.',
    experience: '13년',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80',
    education: [
      'Steps on Broadway',
      'Broadway 뮤지컬 "Chicago" 출연',
      '한국예술종합학교 무용원',
    ],
  },
  {
    id: 'han-minjae',
    name: '한민재',
    specialty: ['컨템포러리 발레', '모던 댄스', '안무'],
    bio: 'New York University Tisch School of the Arts에서 안무를 전공하고 현대적인 발레 스타일을 개척하고 있는 안무가입니다. 전통과 현대의 조화를 추구합니다.',
    experience: '11년',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    education: [
      'NYU Tisch School of the Arts',
      'American Ballet Theatre',
      '국립현대무용단 안무가',
    ],
  },
  {
    id: 'song-haeun',
    name: '송하은',
    specialty: ['재즈 펑크', '걸스 힙합', '안무'],
    bio: 'LA와 뉴욕에서 활동하며 K-pop 아티스트들의 안무를 담당한 경력을 가진 댄서입니다. 트렌디하고 파워풀한 스타일로 학생들의 자신감을 키워줍니다.',
    experience: '9년',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80',
    education: [
      'Millennium Dance Complex LA',
      'Broadway Dance Center NYC',
      'K-pop 안무가 (SM, YG, JYP)',
    ],
  },
];

export const getInstructorById = (id: string) => {
  return instructors.find(i => i.id === id);
};

export const getInstructorsBySpecialty = (specialty: string) => {
  return instructors.filter(i => i.specialty.includes(specialty));
};
