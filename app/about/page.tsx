'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Users, BookOpen, Sparkles, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';

const values = [
  {
    icon: Heart,
    title: 'Compassionate Care',
    description: 'Every child receives individualized attention and emotional support in a warm, loving environment.',
  },
  {
    icon: Shield,
    title: 'Safety & Security',
    description: 'State-of-the-art facilities with stringent safety protocols and constant supervision.',
  },
  {
    icon: BookOpen,
    title: 'Learning Through Play',
    description: 'Age-appropriate activities designed to stimulate curiosity, creativity, and cognitive development.',
  },
  {
    icon: Users,
    title: 'Family Partnership',
    description: 'Open communication with parents to ensure continuity of care between home and nursery.',
  },
];

// Default values (used as fallback)
const defaultCaregiver = {
  name: 'Ophelia Gardiner',
  role: 'Principal Caregiver & Founder',
  description: 'With a passion for early childhood development, Ophelia brings warmth, dedication, and care to create a safe and loving environment where every child can thrive.',
  image: '/ophelia-gardiner.jpg',
};

export default function AboutPage() {
  const [caregiver, setCaregiver] = useState(defaultCaregiver);

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch('/api/content');
        if (res.ok) {
          const data = await res.json();
          setCaregiver({
            name: data.caregiver_name || defaultCaregiver.name,
            role: data.caregiver_role || defaultCaregiver.role,
            description: data.caregiver_description || defaultCaregiver.description,
            image: data.caregiver_image || defaultCaregiver.image,
          });
        }
      } catch (error) {
        console.error('Failed to fetch caregiver content:', error);
      }
    }
    fetchContent();
  }, []);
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
              About <span className="text-sky-500">Tiny Cloud Nursery</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We believe in creating a foundation for lifelong learning through nurturing care, 
              structured play, and meaningful interactions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gray-100">
                <Image
                  src="/tiny-clouds-nursery-1.jpg"
                  alt="Tiny Cloud Nursery learning environment with educational toys"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Sparkles className="w-8 h-8 text-sky-500" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Our Philosophy
                </h2>
              </div>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Tiny Cloud Nursery, we understand that the first three years of life are 
                critical for brain development and emotional growth. Our approach combines 
                the latest research in early childhood education with time-tested nurturing practices.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We create a home-like environment where children feel safe, loved, and free 
                to explore. Through carefully designed activities and spontaneous play, we 
                foster curiosity, independence, and social skills.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every child is unique, and we celebrate their individual personalities, 
                learning styles, and developmental pace. Our small group sizes ensure that 
                each child receives the attention they deserve.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core <span className="text-sky-500">Values</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do at Tiny Cloud Nursery.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-center w-14 h-14 bg-sky-100 rounded-2xl mb-6">
                  <value.icon className="w-7 h-7 text-sky-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Principal Caregiver */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="text-sky-500">Principal Caregiver</span>
            </h2>
          </motion.div>
          
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden shadow-xl"
            >
              <div className="grid md:grid-cols-5 gap-8">
                <div className="md:col-span-2 relative aspect-[3/4] bg-gray-100">
                  <Image
                    src={caregiver.image}
                    alt={caregiver.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="md:col-span-3 p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{caregiver.name}</h3>
                  <p className="text-sky-600 font-medium mb-4">{caregiver.role}</p>
                  <p className="text-gray-600 leading-relaxed">{caregiver.description}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-r from-sky-500 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose Tiny Cloud Nursery?
            </h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              We combine professional expertise with genuine care to create an environment 
              where every child can flourish. Our commitment to excellence in early childhood 
              education sets us apart.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}