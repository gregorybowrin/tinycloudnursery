'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Heart, GraduationCap, Clock, MapPin, Phone, ArrowRight, Baby, Star, Sparkles } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

const defaultHeroImages = [
  {
    src: '/hero-children.jpg',
    alt: 'Happy children playing at Tiny Cloud Nursery',
  },
  {
    src: '/tiny-cloud-nursery-child1.jpg',
    alt: 'Child learning with blocks at Tiny Cloud Nursery',
  },
  {
    src: '/tiny-cloud-nursery-child2.jpg',
    alt: 'Toddler playing with toy car at Tiny Cloud Nursery',
  },
];

const features = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Secure, clean, and monitored environment with trained staff',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: Heart,
    title: 'Nurturing Care',
    description: 'Loving attention that supports emotional and social growth',
    color: 'bg-pink-100 text-pink-600',
  },
  {
    icon: GraduationCap,
    title: 'Play-Based Learning',
    description: 'Age-appropriate activities that spark curiosity and creativity',
    color: 'bg-sky-100 text-sky-600',
  },
];

function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      let startTime: number | null = null;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [heroImages, setHeroImages] = useState(defaultHeroImages);

  useEffect(() => {
    // Fetch carousel images from CMS
    fetch('/api/carousel')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setHeroImages(data.map((img: { src: string; alt: string }) => ({
            src: img.src,
            alt: img.alt,
          })));
        }
      })
      .catch(() => {
        // Keep default images on error
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <main className="min-h-screen">
      {/* Hero Section with Background Image */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        {/* Background Images with Fade Effect */}
        <div className="absolute inset-0">
          <AnimatePresence mode="sync">
            {heroImages.map((image, index) => (
              index === currentImageIndex && (
                <motion.div
                  key={image.src}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover brightness-[0.85]"
                    priority={index === 0}
                  />
                </motion.div>
              )
            ))}
          </AnimatePresence>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-sky-900/70 via-blue-900/50 to-transparent z-10" />
          
          {/* Decorative Elements */}
          <div className="absolute top-20 right-20 w-16 h-16 bg-yellow-300 rounded-full opacity-60 animate-float z-10" />
          <div className="absolute bottom-40 left-10 w-8 h-8 bg-sky-300 rounded-full opacity-70 animate-float-slow z-10" />
          <svg className="absolute top-32 right-1/3 opacity-50 animate-spin-slow z-10" width="100" height="100">
            <circle cx="50" cy="50" r="40" stroke="#93C5FD" strokeWidth="3" fill="none" strokeDasharray="10,5" />
          </svg>
          {/* Additional floating elements */}
          <div className="absolute top-1/2 right-10 w-6 h-6 bg-pink-300 rounded-full opacity-50 animate-float z-10" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-32 right-1/4 w-10 h-10 bg-purple-300 rounded-full opacity-40 animate-float-slow z-10" style={{ animationDelay: '2s' }} />
        </div>

        {/* Content */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-block mb-6">
              <span className="bg-green-500 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg">
                ✨ Now Open
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              A Safe, Nurturing Place for Little Learners to Grow
            </h1>
            
            <p className="text-xl md:text-2xl text-white/95 mb-10 leading-relaxed drop-shadow-md max-w-2xl">
              Where every child receives the care, attention, and encouragement 
              they need to thrive during their most formative years.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <Link 
                href="/inquiries"
                className="group inline-flex items-center space-x-2 bg-sky-500 text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:bg-sky-600 hover:shadow-2xl transition-all"
              >
                <span>Make an Inquiry</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/about"
                className="inline-flex items-center space-x-2 bg-white text-sky-600 px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl hover:bg-gray-50 transition-all"
              >
                <span>Learn More</span>
              </Link>
            </div>
            
            <div className="flex flex-wrap gap-6 text-white/90">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span className="font-medium">Mon-Fri, 7am-5pm</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">St. Peters, St.Kitts</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-5 h-5" />
                <span className="font-medium">869-660-5499</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Cloud Wave Border at Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg 
            viewBox="0 0 1440 120" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path 
              d="M0,64 C240,100 480,100 720,64 C960,28 1200,28 1440,64 L1440,120 L0,120 Z" 
              fill="white"
            />
            <path 
              d="M0,80 C120,95 240,95 360,80 C480,65 600,65 720,80 C840,95 960,95 1080,80 C1200,65 1320,65 1440,80 L1440,120 L0,120 Z" 
              fill="white"
              opacity="0.5"
            />
          </svg>
        </div>
      </section>

      {/* Virtual Tour & CTA Section - Side by Side */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Grid Layout: Video Left, CTA Right */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Video Section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 bg-sky-100 rounded-full shadow-sm text-sm font-semibold text-sky-600">
                  🎥 Take a Look Inside
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Experience Our <span className="text-sky-500">Nursery</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Take a virtual tour of our beautiful facility and see where your little ones will learn, play, and grow.
              </p>

              {/* Video Container - Portrait Format */}
              <div className="relative max-w-sm">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-900">
                  <div className="aspect-[9/16]">
                    <video
                      controls
                      className="w-full h-full object-cover"
                      poster="https://cdn.abacus.ai/images/ce10cf87-ab4d-4220-b862-9f74cf4e5efc.png"
                    >
                      <source src="/nursery-tour.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-sky-200 rounded-full opacity-40 blur-2xl -z-10" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-pink-200 rounded-full opacity-40 blur-2xl -z-10" />
              </div>
            </motion.div>

            {/* Right: CTA Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-10 md:p-12 text-white shadow-2xl relative overflow-hidden">
                {/* Decorative Background Circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2" />
                
                <div className="relative z-10">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Ready to Join Our Nursery Family?
                  </h2>
                  <p className="text-xl mb-8 opacity-95 leading-relaxed">
                    Get in touch today to learn more about enrollment and our opening date.
                  </p>
                  
                  {/* Nursery Icons */}
                  <div className="flex justify-center items-center gap-6 mb-8 pb-8 border-b border-white/20">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-float">
                      <Baby className="w-6 h-6" />
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-float-slow" style={{ animationDelay: '0.5s' }}>
                      <Heart className="w-6 h-6" />
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                      <Star className="w-6 h-6" />
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-float-slow" style={{ animationDelay: '1.5s' }}>
                      <Sparkles className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <Link 
                      href="/inquiries"
                      className="block w-full text-center bg-white text-sky-600 px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all"
                    >
                      <span className="inline-flex items-center space-x-2">
                        <span>Submit an Inquiry</span>
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    </Link>
                    <Link 
                      href="/contact"
                      className="block w-full text-center bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-sky-600 transition-all"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-200 rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-pink-200 rounded-full opacity-20 blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-36 h-36 bg-sky-200 rounded-full opacity-20 blur-3xl" />
          
          {/* Floating Shapes */}
          <div className="absolute top-20 right-1/4 w-12 h-12 border-4 border-purple-200 rounded-lg rotate-12 opacity-30 animate-float-slow" />
          <div className="absolute bottom-32 left-1/4 w-16 h-16 border-4 border-sky-200 rounded-full opacity-30 animate-float" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-4"
            >
              <span className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-md text-sm font-semibold text-sky-600">
                ✨ Our Unique Approach
              </span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Makes Us <span className="text-sky-500">Special</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We combine safety, care, and education to create the perfect 
              environment for early childhood development.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="group relative"
              >
                {/* Card Background with Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-400 via-purple-400 to-pink-400 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500" />
                
                {/* Main Card */}
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-white h-full"
                >
                  {/* Icon Container with Animation */}
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`inline-flex items-center justify-center w-20 h-20 ${feature.color} rounded-2xl mb-6 shadow-lg group-hover:shadow-xl transition-all`}
                  >
                    <feature.icon className="w-10 h-10" strokeWidth={2.5} />
                  </motion.div>
                  
                  {/* Decorative Corner Element */}
                  <div className="absolute top-4 right-4 w-8 h-8 opacity-20">
                    <div className={`w-full h-full ${feature.color} rounded-full`} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-sky-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    {feature.description}
                  </p>
                  
                  {/* Bottom Accent Line */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.5, duration: 0.8 }}
                    className={`h-1 ${feature.color.replace('bg-', 'bg-gradient-to-r from-').replace(' text-', ' to-')} rounded-full mt-6 opacity-50`}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-16"
          >
            <Link 
              href="/services"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:from-sky-600 hover:to-blue-700 transition-all"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Preview Services */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tailored Care for Every <span className="text-sky-500">Age Group</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From infants to toddlers, we provide age-appropriate care and learning experiences for children aged 0-2 years.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { title: 'Infants', age: '0-1 Year', img: '/infant_care_4x3.jpg' },
              { title: 'Toddlers', age: '1-2 Years', img: '/toddler_learning_4x3.jpg' },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[4/3] bg-gray-100">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-sky-600 font-medium mb-4">{service.age}</p>
                  <Link 
                    href="/services"
                    className="inline-flex items-center space-x-2 text-sky-600 hover:text-sky-700 font-semibold"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </main>
  );
}