'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  ageRange: string;
  description: string;
  features: string[];
  delay?: number;
}

export function ServiceCard({ 
  icon: Icon, 
  title, 
  ageRange, 
  description, 
  features,
  delay = 0 
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
      className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:border-sky-200 transition-all"
    >
      <div className="flex items-center justify-center w-16 h-16 bg-sky-100 rounded-2xl mb-6">
        <Icon className="w-8 h-8 text-sky-500" />
      </div>
      
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-sky-600 font-medium mb-4">{ageRange}</p>
      <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
      
      <div className="space-y-3">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="w-1.5 h-1.5 bg-sky-500 rounded-full mt-2 flex-shrink-0" />
            <span className="text-sm text-gray-600">{feature}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}