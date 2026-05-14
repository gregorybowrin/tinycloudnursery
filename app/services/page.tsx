'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Baby, Blocks, Palette, Music, Sun, Moon, Heart, Users, BookOpen, Droplets, Cookie, Bath, Utensils, Shirt } from 'lucide-react';
import { ServiceCard } from '@/components/service-card';

const services = [
  {
    icon: Baby,
    title: 'Infant Care',
    ageRange: '0-1 Year',
    description: 'Gentle, responsive care that meets the unique needs of infants in a nurturing environment.',
    features: [
      'One-on-one attention and bonding',
      'Feeding, diaper changing, and sleep routines',
      'Sensory stimulation and tummy time',
      'Daily communication with parents',
      'Safe, clean, and calm environment',
    ],
  },
  {
    icon: Blocks,
    title: 'Toddler Program',
    ageRange: '1-2 Years',
    description: 'Encouraging exploration and independence through structured play and social interaction.',
    features: [
      'Language development activities',
      'Motor skills development',
      'Social interaction with peers',
      'Creative play and storytelling',
      'Potty training support',
    ],
  },
];

const dailySchedule = [
  { time: '7:00 - 8:00 AM', activity: 'Arrival & Greetings', icon: Sun },
  { time: '8:00 - 8:15 AM', activity: 'Devotions', icon: Heart },
  { time: '8:15 - 8:30 AM', activity: 'Story Time', icon: BookOpen },
  { time: '8:30 - 8:45 AM', activity: 'Diaper Changing & Potty Training', icon: Baby },
  { time: '8:45 - 9:15 AM', activity: 'Free Time', icon: Blocks },
  { time: '9:15 - 9:25 AM', activity: 'Wash Up Time', icon: Droplets },
  { time: '9:25 - 9:40 AM', activity: 'Snack Time & Feeding of Babies', icon: Cookie },
  { time: '9:40 - 9:45 AM', activity: 'Wash Up Time', icon: Droplets },
  { time: '9:45 - 10:00 AM', activity: 'Musical Time', icon: Music },
  { time: '10:00 - 10:45 AM', activity: 'Outside Time (Walkers)', icon: Sun },
  { time: '10:45 - 11:00 AM', activity: 'Bathing of Babies', icon: Bath },
  { time: '11:00 - 11:30 AM', activity: 'Lunch Time & Feeding of Babies', icon: Utensils },
  { time: '11:30 - 12:00 PM', activity: 'Potty Training & Bath Time', icon: Bath },
  { time: '12:00 - 2:00 PM', activity: 'Nap Time', icon: Moon },
  { time: '2:00 - 2:15 PM', activity: 'Wake Up & Wash Up Time', icon: Droplets },
  { time: '2:15 - 2:45 PM', activity: 'Snack Time & Feeding Time', icon: Cookie },
  { time: '2:45 - 3:00 PM', activity: 'Wash Up & Dress for Home', icon: Shirt },
  { time: '3:00 - 3:30 PM', activity: 'Musical Time', icon: Music },
  { time: '3:30 - 5:00 PM', activity: 'Departure', icon: Heart },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sky-50 via-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-sky-500">Services</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Age-appropriate programs designed to nurture development, inspire learning, 
              and create joyful childhood experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                {...service}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The Daily <span className="text-sky-500">Routine</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our structured daily routine ensures a balanced day of learning, care, 
              play, rest, and nourishment for every child.
            </p>
          </motion.div>
          
          <div className="space-y-4">
            {dailySchedule.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all flex items-center space-x-6"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-sky-100 rounded-xl flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-sky-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{item.activity}</p>
                    <p className="text-sm text-gray-600">{item.time}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Glimpse Into Our <span className="text-sky-500">Environment</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our bright, clean, and stimulating spaces are designed with little learners in mind.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { src: '/tiny-cloud-nursery-a.jpg', alt: 'Play area with educational toys' },
              { src: '/tiny-cloud-nursery-b.jpg', alt: 'Colorful learning materials' },
              { src: '/tiny-cloud-nursery-c.jpg', alt: 'Tiny Cloud Nursery classroom with alphabet and days of the week' },
              { src: '/tiny-cloud-nursery-d.jpg', alt: 'Reading corner with alphabet charts' },
              { src: '/tiny-cloud-nursery-e.jpg', alt: 'Learning corner with talking alphabet' },
              { src: '/tiny-cloud-nursery-f.jpg', alt: 'Cozy play space' },
              { src: '/tiny-cloud-nursery-g.jpg', alt: 'Educational wall displays' },
              { src: '/tiny-cloud-nursery-h.jpg', alt: 'Colorful alphabet and number floor mat' },
              { src: '/tiny-cloud-nursery-i.jpg', alt: 'Safe play environment' },
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-gray-100"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Hours */}
      <section className="py-20 bg-gradient-to-r from-sky-500 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Hours & Registration
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">Operating Hours</h3>
                <p className="text-xl mb-2">Monday - Friday</p>
                <p className="text-3xl font-bold">7:00 AM - 5:00 PM</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">Registration Fee</h3>
                <p className="text-xl mb-2">One-time payment</p>
                <p className="text-3xl font-bold">$50.00</p>
              </div>
            </div>
            
            <p className="mt-8 text-lg opacity-90">
              Contact us for more information about pricing and availability.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}