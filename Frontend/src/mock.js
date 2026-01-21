// Mock data for dental clinic website

export const services = [
  {
    id: 1,
    title: 'General Dentistry',
    description:
      'Comprehensive dental care including checkups, cleanings, and preventive treatments to maintain optimal oral health.',
    image: 'https://images.unsplash.com/photo-1643660526741-094639fbe53a?auto=format&fit=crop&w=600&q=80',
    icon: 'Activity',
  },
  {
    id: 2,
    title: 'Cosmetic Dentistry',
    description:
      'Transform your smile with teeth whitening, veneers, and other aesthetic procedures for a confident look.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
    icon: 'Sparkles',
  },
  {
    id: 3,
    title: 'Orthodontics',
    description:
      'Straighten your teeth with modern braces and clear aligners for a perfectly aligned smile.',
    image: 'https://images.unsplash.com/photo-1584434081454-2a898b8e33d5?auto=format&fit=crop&w=600&q=80',
    icon: 'Smile',
  },
  {
    id: 4,
    title: 'Dental Implants',
    description: 'Permanent tooth replacement solutions that look and function like natural teeth.',
    image: 'https://images.unsplash.com/photo-1643916800611-1302e8d27c38?auto=format&fit=crop&w=600&q=80',
    icon: 'Hexagon',
  },
  {
    id: 5,
    title: 'Root Canal Therapy',
    description:
      'Save damaged teeth with gentle, effective root canal treatments performed with advanced techniques.',
    image: 'https://images.pexels.com/photos/287237/pexels-photo-287237.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    icon: 'Heart',
  },
  {
    id: 6,
    title: 'Emergency Dental Care',
    description: 'Immediate care for dental emergencies available when you need us most.',
    image: 'https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg?auto=compress&cs=tinysrgb&w=600&q=80',
    icon: 'AlertCircle',
  },
];

export const teamMembers = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    role: 'Chief Dentist & Founder',
    specialty: 'Cosmetic & Restorative Dentistry',
    image: 'https://images.unsplash.com/photo-1606811842243-af7e16970c1f?auto=format&fit=crop&w=400&q=80',
    bio: '15+ years of experience in transforming smiles',
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    role: 'Orthodontist',
    specialty: 'Orthodontics & Aligners',
    image: 'https://images.unsplash.com/photo-1744723856265-866d19b9cf1a?auto=format&fit=crop&w=400&q=80',
    bio: 'Specialist in modern orthodontic solutions',
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    role: 'Pediatric Dentist',
    specialty: "Children's Dentistry",
    image: 'https://images.pexels.com/photos/5622004/pexels-photo-5622004.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
    bio: 'Making dental visits fun for kids',
  },
  {
    id: 4,
    name: 'Dr. James Williams',
    role: 'Oral Surgeon',
    specialty: 'Surgical Procedures & Implants',
    image: 'https://images.pexels.com/photos/14052564/pexels-photo-14052564.jpeg?auto=compress&cs=tinysrgb&w=400&q=80',
    bio: 'Expert in complex dental surgeries',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Jennifer Martinez',
    rating: 5,
    text: "The best dental experience I've ever had! The staff is incredibly professional and caring. Dr. Johnson transformed my smile beyond my expectations.",
    date: '2 weeks ago',
    treatment: 'Cosmetic Dentistry',
  },
  {
    id: 2,
    name: 'Robert Anderson',
    rating: 5,
    text: 'I was terrified of dentists, but this clinic changed everything. They made me feel comfortable and explained every step. Highly recommend!',
    date: '1 month ago',
    treatment: 'Root Canal Therapy',
  },
  {
    id: 3,
    name: 'Lisa Thompson',
    rating: 5,
    text: 'Outstanding service from start to finish. The clinic is modern, clean, and the technology they use is impressive. Worth every penny!',
    date: '3 weeks ago',
    treatment: 'Dental Implants',
  },
  {
    id: 4,
    name: 'David Kim',
    rating: 5,
    text: 'My whole family comes here now. Great with kids and adults alike. The booking process is seamless and wait times are minimal.',
    date: '1 week ago',
    treatment: 'General Dentistry',
  },
];

export const appointmentSlots = [
  { time: '09:00 AM', available: true },
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: false },
  { time: '01:00 PM', available: true },
  { time: '02:00 PM', available: true },
  { time: '03:00 PM', available: false },
  { time: '04:00 PM', available: true },
  { time: '05:00 PM', available: true },
];

export const stats = [
  { label: 'Happy Patients', value: '5000+', icon: 'Users' },
  { label: 'Years Experience', value: '15+', icon: 'Award' },
  { label: 'Expert Dentists', value: '12', icon: 'UserCheck' },
  { label: 'Success Rate', value: '99%', icon: 'TrendingUp' },
];

export const workingHours = {
  weekdays: 'Monday - Friday: 9:00 AM - 6:00 PM',
  saturday: 'Saturday: 10:00 AM - 4:00 PM',
  sunday: 'Sunday: Closed',
};

export const contactInfo = {
  phone: '+1 (555) 123-4567',
  email: 'info@dentalcare.com',
  address: '123 Health Street, Medical District, NY 10001',
};
