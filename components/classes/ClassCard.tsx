'use client';

import Image from 'next/image';
import { Clock, DollarSign, User } from 'lucide-react';
import { Class } from '@/lib/data/classes';
import { motion } from 'framer-motion';

interface ClassCardProps {
  classData: Class;
  index: number;
}

const levelLabels = {
  beginner: '입문',
  intermediate: '중급',
  advanced: '고급',
};

const levelColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-blue-100 text-blue-800',
  advanced: 'bg-purple-100 text-purple-800',
};

export default function ClassCard({ classData, index }: ClassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={classData.image}
          alt={classData.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
        <div className="absolute top-6 right-6">
          <span className={`px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-md ${levelColors[classData.level]}`}>
            {levelLabels[classData.level]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-5">
        <h3 className="font-display text-2xl font-bold text-black group-hover:text-[#d4af37] transition-colors duration-300">
          {classData.name}
        </h3>
        
        <p className="font-body text-gray-600 leading-relaxed line-clamp-3 text-base">
          {classData.description}
        </p>

        {/* Info */}
        <div className="space-y-3 pt-6 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-700">
            <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center mr-3">
              <User className="h-4 w-4 text-[#d4af37]" />
            </div>
            <span className="font-body font-medium">{classData.instructor}</span>
          </div>
          <div className="flex items-center text-sm text-gray-700">
            <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center mr-3">
              <Clock className="h-4 w-4 text-[#d4af37]" />
            </div>
            <span className="font-body">{classData.duration}분</span>
          </div>
          <div className="flex items-center text-lg text-black pt-2">
            <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center mr-3">
              <DollarSign className="h-5 w-5 text-[#d4af37]" />
            </div>
            <span className="font-display font-bold">
              {classData.price.toLocaleString()}<span className="text-sm font-body font-normal text-gray-600">원/월</span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
