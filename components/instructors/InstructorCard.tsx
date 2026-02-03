'use client';

import Image from 'next/image';
import { Instructor } from '@/lib/data/instructors';
import { motion } from 'framer-motion';
import { Award, BookOpen } from 'lucide-react';

interface InstructorCardProps {
  instructor: Instructor;
  index: number;
}

export default function InstructorCard({ instructor, index }: InstructorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
    >
      {/* Image */}
      <div className="relative h-96 overflow-hidden">
        <Image
          src={instructor.image}
          alt={instructor.name}
          fill
          className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="p-8 space-y-5">
        <div>
          <h3 className="font-display text-2xl font-bold text-black mb-3 group-hover:text-[#d4af37] transition-colors">
            {instructor.name}
          </h3>
          <div className="flex flex-wrap gap-2">
            {instructor.specialty.map((spec) => (
              <span
                key={spec}
                className="px-4 py-1.5 bg-[#d4af37]/10 text-[#d4af37] rounded-full text-sm font-semibold"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        <p className="font-body text-gray-600 leading-relaxed text-base">
          {instructor.bio}
        </p>

        {/* Experience */}
        <div className="flex items-center text-sm text-gray-700 pt-5 border-t border-gray-100">
          <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center mr-3">
            <Award className="h-5 w-5 text-[#d4af37]" />
          </div>
          <span className="font-body font-bold text-lg text-black">경력 {instructor.experience}</span>
        </div>

        {/* Education */}
        <div className="space-y-3">
          <div className="flex items-center text-sm text-black">
            <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center mr-3">
              <BookOpen className="h-5 w-5 text-[#d4af37]" />
            </div>
            <span className="font-body font-bold text-base">학력 및 경력</span>
          </div>
          <ul className="space-y-2 ml-2 pl-4 border-l-2 border-[#d4af37]/20">
            {instructor.education.map((edu, idx) => (
              <li key={idx} className="font-body text-sm text-gray-600 leading-relaxed">
                {edu}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
