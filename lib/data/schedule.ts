export interface ScheduleItem {
  id: string;
  classId: string;
  className: string;
  instructor: string;
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
  time: string;
  duration: number;
  room: string;
}

export const schedule: ScheduleItem[] = [
  // 월요일
  {
    id: 'mon-1',
    classId: 'ballet-beginner',
    className: '클래식 발레 입문',
    instructor: '이서연',
    day: 'monday',
    time: '10:00',
    duration: 60,
    room: 'Studio A',
  },
  {
    id: 'mon-2',
    classId: 'hiphop-intermediate',
    className: '힙합 댄스 중급',
    instructor: '김태양',
    day: 'monday',
    time: '14:00',
    duration: 75,
    room: 'Studio B',
  },
  {
    id: 'mon-3',
    classId: 'jazz-beginner',
    className: '재즈 댄스 입문',
    instructor: '최유나',
    day: 'monday',
    time: '19:00',
    duration: 60,
    room: 'Studio A',
  },
  
  // 화요일
  {
    id: 'tue-1',
    classId: 'contemporary-beginner',
    className: '현대무용 입문',
    instructor: '박지민',
    day: 'tuesday',
    time: '10:00',
    duration: 60,
    room: 'Studio A',
  },
  {
    id: 'tue-2',
    classId: 'ballet-intermediate',
    className: '클래식 발레 중급',
    instructor: '이서연',
    day: 'tuesday',
    time: '14:00',
    duration: 75,
    room: 'Studio A',
  },
  {
    id: 'tue-3',
    classId: 'hiphop-beginner',
    className: '힙합 댄스 입문',
    instructor: '김태양',
    day: 'tuesday',
    time: '19:00',
    duration: 60,
    room: 'Studio B',
  },
  
  // 수요일
  {
    id: 'wed-1',
    classId: 'jazz-intermediate',
    className: '재즈 댄스 중급',
    instructor: '최유나',
    day: 'wednesday',
    time: '10:00',
    duration: 75,
    room: 'Studio A',
  },
  {
    id: 'wed-2',
    classId: 'contemporary-intermediate',
    className: '현대무용 중급',
    instructor: '박지민',
    day: 'wednesday',
    time: '14:00',
    duration: 75,
    room: 'Studio A',
  },
  {
    id: 'wed-3',
    classId: 'hiphop-advanced',
    className: '힙합 댄스 고급',
    instructor: '김태양',
    day: 'wednesday',
    time: '19:00',
    duration: 90,
    room: 'Studio B',
  },
  
  // 목요일
  {
    id: 'thu-1',
    classId: 'ballet-beginner',
    className: '클래식 발레 입문',
    instructor: '이서연',
    day: 'thursday',
    time: '10:00',
    duration: 60,
    room: 'Studio A',
  },
  {
    id: 'thu-2',
    classId: 'jazz-beginner',
    className: '재즈 댄스 입문',
    instructor: '최유나',
    day: 'thursday',
    time: '14:00',
    duration: 60,
    room: 'Studio A',
  },
  {
    id: 'thu-3',
    classId: 'contemporary-beginner',
    className: '현대무용 입문',
    instructor: '박지민',
    day: 'thursday',
    time: '19:00',
    duration: 60,
    room: 'Studio B',
  },
  
  // 금요일
  {
    id: 'fri-1',
    classId: 'ballet-advanced',
    className: '클래식 발레 고급',
    instructor: '이서연',
    day: 'friday',
    time: '10:00',
    duration: 90,
    room: 'Studio A',
  },
  {
    id: 'fri-2',
    classId: 'hiphop-intermediate',
    className: '힙합 댄스 중급',
    instructor: '김태양',
    day: 'friday',
    time: '14:00',
    duration: 75,
    room: 'Studio B',
  },
  {
    id: 'fri-3',
    classId: 'jazz-intermediate',
    className: '재즈 댄스 중급',
    instructor: '최유나',
    day: 'friday',
    time: '19:00',
    duration: 75,
    room: 'Studio A',
  },
  
  // 토요일
  {
    id: 'sat-1',
    classId: 'ballet-intermediate',
    className: '클래식 발레 중급',
    instructor: '이서연',
    day: 'saturday',
    time: '10:00',
    duration: 75,
    room: 'Studio A',
  },
  {
    id: 'sat-2',
    classId: 'hiphop-beginner',
    className: '힙합 댄스 입문',
    instructor: '김태양',
    day: 'saturday',
    time: '13:00',
    duration: 60,
    room: 'Studio B',
  },
  {
    id: 'sat-3',
    classId: 'contemporary-intermediate',
    className: '현대무용 중급',
    instructor: '박지민',
    day: 'saturday',
    time: '15:00',
    duration: 75,
    room: 'Studio A',
  },
  {
    id: 'sat-4',
    classId: 'jazz-beginner',
    className: '재즈 댄스 입문',
    instructor: '최유나',
    day: 'saturday',
    time: '17:00',
    duration: 60,
    room: 'Studio B',
  },
  
  // 일요일
  {
    id: 'sun-1',
    classId: 'ballet-beginner',
    className: '클래식 발레 입문',
    instructor: '이서연',
    day: 'sunday',
    time: '11:00',
    duration: 60,
    room: 'Studio A',
  },
  {
    id: 'sun-2',
    classId: 'hiphop-advanced',
    className: '힙합 댄스 고급',
    instructor: '김태양',
    day: 'sunday',
    time: '14:00',
    duration: 90,
    room: 'Studio B',
  },
  {
    id: 'sun-3',
    classId: 'contemporary-beginner',
    className: '현대무용 입문',
    instructor: '박지민',
    day: 'sunday',
    time: '16:00',
    duration: 60,
    room: 'Studio A',
  },
];

export const dayNames = {
  monday: '월요일',
  tuesday: '화요일',
  wednesday: '수요일',
  thursday: '목요일',
  friday: '금요일',
  saturday: '토요일',
  sunday: '일요일',
};

export const getScheduleByDay = (day: ScheduleItem['day']) => {
  return schedule.filter(s => s.day === day).sort((a, b) => a.time.localeCompare(b.time));
};

export const getScheduleByInstructor = (instructor: string) => {
  return schedule.filter(s => s.instructor === instructor);
};
