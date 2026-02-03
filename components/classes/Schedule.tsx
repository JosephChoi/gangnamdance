'use client';

import { schedule, dayNames, ScheduleItem } from '@/lib/data/schedule';
import { motion } from 'framer-motion';

const days: (keyof typeof dayNames)[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export default function Schedule() {
  const scheduleByDay = days.map(day => ({
    day,
    dayName: dayNames[day],
    classes: schedule.filter(s => s.day === day).sort((a, b) => a.time.localeCompare(b.time)),
  }));

  return (
    <div className="space-y-12">
      <div className="text-center space-y-6">
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-black">
          주간 시간표
        </h2>
        <p className="font-body text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          요일별 수업 일정을 확인하세요
        </p>
      </div>

      {/* Desktop Schedule */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-black">
              <th className="px-4 py-4 text-left font-display text-white">시간</th>
              {scheduleByDay.map(({ dayName }) => (
                <th key={dayName} className="px-4 py-4 text-center font-display text-white">
                  {dayName}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {['10:00', '13:00', '14:00', '15:00', '16:00', '17:00', '19:00'].map((time, timeIndex) => (
              <tr key={time} className="border-b border-gray-200">
                <td className="px-4 py-3 font-body font-semibold text-gray-700 bg-gray-50">
                  {time}
                </td>
                {scheduleByDay.map(({ day, classes }) => {
                  const classAtTime = classes.find(c => c.time === time);
                  return (
                    <td key={day} className="px-4 py-3 text-center">
                      {classAtTime ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: timeIndex * 0.05 }}
                          className="bg-[#d4af37]/10 hover:bg-[#d4af37]/20 rounded-lg p-3 transition-colors"
                        >
                          <div className="font-body font-semibold text-sm text-black">
                            {classAtTime.className}
                          </div>
                          <div className="font-body text-xs text-gray-600 mt-1">
                            {classAtTime.instructor}
                          </div>
                          <div className="font-body text-xs text-gray-500 mt-1">
                            {classAtTime.room}
                          </div>
                        </motion.div>
                      ) : (
                        <div className="text-gray-300">-</div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Schedule */}
      <div className="lg:hidden space-y-6">
        {scheduleByDay.map(({ dayName, classes }, dayIndex) => (
          <motion.div
            key={dayName}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: dayIndex * 0.1 }}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            <div className="bg-black px-4 py-3">
              <h3 className="font-display text-lg font-bold text-white">
                {dayName}
              </h3>
            </div>
            <div className="p-4 space-y-3">
              {classes.length > 0 ? (
                classes.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="bg-[#d4af37]/10 rounded-lg p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-body font-bold text-black">
                        {classItem.time}
                      </span>
                      <span className="font-body text-xs text-gray-600">
                        {classItem.room}
                      </span>
                    </div>
                    <div className="font-body font-semibold text-black">
                      {classItem.className}
                    </div>
                    <div className="font-body text-sm text-gray-600">
                      {classItem.instructor} · {classItem.duration}분
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-gray-400 font-body">
                  수업 없음
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
