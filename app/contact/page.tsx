'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function ContactPage() {
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data.settings))
      .catch(err => console.error('Failed to fetch settings:', err));
  }, []);

  const email = settings?.email || 'tinycloudnursery@gmail.com';
  const phone = settings?.phone || '869-660-5499';
  const address = settings?.address || '119 Gillard Meadows, St. Peters - St.Kitts';
  const hours = settings?.hours || 'Monday - Friday, 7:00 AM - 5:00 PM';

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
              Get in <span className="text-sky-500">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We'd love to hear from you! Reach out with any questions about enrollment, 
              our programs, or to schedule a visit.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-sky-100 rounded-xl flex-shrink-0">
                    <Phone className="w-6 h-6 text-sky-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <a href={`tel:${phone.replace(/[^0-9]/g, '')}`} className="text-gray-600 hover:text-sky-600 transition-colors">
                      {phone}
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Mon-Fri, 7:00 AM - 5:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-sky-100 rounded-xl flex-shrink-0">
                    <Mail className="w-6 h-6 text-sky-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <a href={`mailto:${email}`} className="text-gray-600 hover:text-sky-600 transition-colors break-all">
                      {email}
                    </a>
                    <p className="text-sm text-gray-500 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-sky-100 rounded-xl flex-shrink-0">
                    <MapPin className="w-6 h-6 text-sky-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                    <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: address.replace(/\n/g, '<br />') }} />
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-sky-100 rounded-xl flex-shrink-0">
                    <Clock className="w-6 h-6 text-sky-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Hours</h3>
                    <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: hours.replace(/\n/g, '<br />') }} />
                    <p className="text-sm text-gray-500 mt-1">Closed weekends & holidays</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <Link
                  href="/inquiries"
                  className="inline-flex items-center space-x-2 bg-sky-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:bg-sky-600 hover:shadow-xl transition-all"
                >
                  <Send className="w-5 h-5" />
                  <span>Submit an Inquiry</span>
                </Link>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden shadow-xl h-full min-h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1916.5!2d-62.7209833!3d17.3137783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c121bdd15b1843f%3A0xcc014c0035262f60!2sTiny%20Cloud%20Nursery!5e0!3m2!1sen!2s!4v1705680000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '500px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Tiny Cloud Nursery Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-sky-500 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              We're Here to Help
            </h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              Whether you have questions about our programs, want to discuss your child's needs, 
              or are ready to enroll, we're just a phone call or email away. We look forward to 
              welcoming you to the Tiny Cloud Nursery family!
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}