import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'tinycloudnursery@gmail.com' },
    update: {},
    create: {
      email: 'tinycloudnursery@gmail.com',
      password: adminPassword,
      name: 'Admin',
      role: 'admin',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create test user (required for testing)
  const testPassword = await bcrypt.hash('johndoe123', 10);
  const testUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      password: testPassword,
      name: 'John Doe',
      role: 'admin',
    },
  });
  console.log('✅ Test user created:', testUser.email);

  // Seed Settings (contact info, hours, etc.)
  const settings = [
    { key: 'site_name', value: 'Tiny Cloud Nursery', type: 'text' },
    { key: 'phone', value: '869-660-5499', type: 'text' },
    { key: 'email', value: 'tinycloudnursery@gmail.com', type: 'text' },
    { key: 'address', value: '119 Gillard Meadows, St. Peters - St.Kitts', type: 'text' },
    { key: 'hours', value: 'Monday - Friday, 7:00 AM - 5:00 PM', type: 'text' },
    { key: 'registration_fee', value: '50.00', type: 'number' },
    { key: 'age_range', value: '0-2 Years old', type: 'text' },
    { key: 'coming_soon', value: 'false', type: 'boolean' },
  ];

  for (const setting of settings) {
    await prisma.settings.upsert({
      where: { key: setting.key },
      update: { value: setting.value, type: setting.type },
      create: setting,
    });
  }
  console.log('✅ Settings seeded');

  // Seed Content (page text content)
  const content = [
    // Home Page
    { key: 'home_hero_title', value: 'A Safe, Nurturing Place for Little Learners to Grow', type: 'text' },
    { key: 'home_hero_subtitle', value: 'Where every child is cherished, supported, and inspired to explore the world with curiosity and confidence.', type: 'text' },
    { key: 'home_coming_soon_text', value: 'Now Open', type: 'text' },
    
    // About Page
    { key: 'about_title', value: 'About Tiny Cloud Nursery', type: 'text' },
    { key: 'about_intro', value: 'At Tiny Cloud Nursery, we believe that the earliest years of a child\'s life are the most formative. Our mission is to provide a warm, safe, and stimulating environment where infants and toddlers can thrive emotionally, socially, and cognitively.', type: 'text' },
    { key: 'about_philosophy_title', value: 'Our Philosophy', type: 'text' },
    { key: 'about_philosophy_text', value: 'We are guided by a play-based, child-centered approach that honors each child\'s unique development. Our experienced educators create nurturing routines that balance structured learning with free exploration, fostering curiosity, creativity, and confidence.', type: 'textarea' },
    { key: 'about_safety_title', value: 'Safety & Well-being First', type: 'text' },
    { key: 'about_safety_text', value: 'Your child\'s safety is our top priority. Our facility is designed with age-appropriate spaces, secure entry systems, and rigorous health and hygiene protocols. All staff members are trained in first aid, CPR, and early childhood development.', type: 'textarea' },
    { key: 'about_team_title', value: 'Our Team', type: 'text' },
    { key: 'about_team_text', value: 'Our educators are passionate, qualified professionals who genuinely care about each child. With years of experience in early childhood education, they create a loving atmosphere where children feel valued and supported every day.', type: 'textarea' },
    
    // Principal Caregiver
    { key: 'caregiver_name', value: 'Ophelia Gardiner', type: 'text' },
    { key: 'caregiver_role', value: 'Principal Caregiver & Founder', type: 'text' },
    { key: 'caregiver_description', value: 'With a passion for early childhood development, Ophelia brings warmth, dedication, and care to create a safe and loving environment where every child can thrive.', type: 'textarea' },
    { key: 'caregiver_image', value: '/ophelia-gardiner.jpg', type: 'text' },
    
    // Services Page
    { key: 'services_title', value: 'Our Programs', type: 'text' },
    { key: 'services_intro', value: 'We offer specialized care and learning experiences tailored to each developmental stage, from infancy through toddlerhood.', type: 'text' },
    { key: 'services_schedule_title', value: 'Daily Schedule', type: 'text' },
    { key: 'services_environment_title', value: 'Our Learning Environment', type: 'text' },
    { key: 'services_hours_title', value: 'Hours & Enrollment', type: 'text' },
    
    // Contact Page
    { key: 'contact_title', value: 'Get in Touch', type: 'text' },
    { key: 'contact_intro', value: 'We\'d love to hear from you! Whether you have questions, want to schedule a visit, or are ready to enroll, we\'re here to help.', type: 'text' },
    { key: 'contact_cta_text', value: 'Have questions? We\'re here to help you find the best care for your little one.', type: 'text' },
    
    // Inquiries Page
    { key: 'inquiry_title', value: 'Make an Inquiry', type: 'text' },
    { key: 'inquiry_intro', value: 'Interested in enrolling your child at Tiny Cloud Nursery? Fill out the form below and we\'ll get back to you within 24 hours.', type: 'text' },
    { key: 'inquiry_privacy_text', value: 'Your information is kept confidential and will only be used to respond to your inquiry.', type: 'text' },
  ];

  for (const item of content) {
    await prisma.content.upsert({
      where: { key: item.key },
      update: { value: item.value, type: item.type },
      create: item,
    });
  }
  console.log('✅ Content seeded');

  // Seed Services
  const services = [
    {
      title: 'Infant Care',
      ageRange: '0-12 months',
      description: 'Gentle, responsive care that nurtures your baby\'s development through loving interactions, sensory play, and individualized routines.',
      features: [
        'Individualized feeding and napping schedules',
        'Sensory exploration and tummy time',
        'Language development through songs and stories',
        'Daily communication with parents',
        'Safe, clean, and calm environment',
      ],
      icon: 'Baby',
      order: 1,
      active: true,
    },
    {
      title: 'Toddler Program',
      ageRange: '1-2 years',
      description: 'Active learning experiences that encourage independence, social skills, and language development through play and exploration.',
      features: [
        'Hands-on learning activities',
        'Social play and sharing',
        'Fine and gross motor skill development',
        'Creative arts and music',
        'Early language and communication',
      ],
      icon: 'Users',
      order: 2,
      active: true,
    },
  ];

  // Only seed services if they don't exist
  const existingServices = await prisma.service.count();
  if (existingServices === 0) {
    for (const service of services) {
      await prisma.service.create({
        data: service,
      });
    }
    console.log('✅ Services seeded');
  } else {
    console.log('ℹ️  Services already exist, skipping...');
  }

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
