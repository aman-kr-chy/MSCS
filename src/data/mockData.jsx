import { BookOpen, Users, Trophy, Award, Microscope, Monitor, Bus, ShieldCheck } from 'lucide-react';

export const statsData = [
  { id: 1, number: 4000, suffix: '+', label: 'Happy Students', icon: <Users size={32} /> },
  { id: 2, number: 100, suffix: '+', label: 'Expert Teachers', icon: <Award size={32} /> },
  { id: 3, number: 50, suffix: '+', label: 'Smart Classrooms', icon: <Monitor size={32} /> },
  { id: 4, number: 25, suffix: '+', label: 'Years of Excellence', icon: <Trophy size={32} /> },
];

export const highlightsData = [
  { id: 1, title: 'Smart Learning', description: 'Interactive smart boards and digital content in all classrooms.', icon: <Monitor size={40} className="text-secondary" /> },
  { id: 2, title: 'Holistic Development', description: 'Equal emphasis on academics, sports, and extracurricular activities.', icon: <BookOpen size={40} className="text-secondary" /> },
  { id: 3, title: 'Modern Labs', description: 'State-of-the-art Science and Computer laboratories.', icon: <Microscope size={40} className="text-secondary" /> },
  { id: 4, title: 'Safe Transport', description: 'GPS-enabled school buses covering all major routes.', icon: <Bus size={40} className="text-secondary" /> },
];

export const newsData = [
  { id: 1, date: '15 June, 2026', title: 'Admissions Open for 2026-27', description: 'Admissions are now open for Pre-Nursery to Class 9. Apply online before seats fill up.' },
  { id: 2, date: '10 June, 2026', title: 'Annual Sports Meet 2026', description: 'Join us for the Annual Sports Meet at the main stadium. All parents are invited.' },
  { id: 3, date: '05 June, 2026', title: 'Science Exhibition Winners', description: 'Congratulations to Class 10 students for winning the inter-school science exhibition.' },
];

export const facultyData = [
  { id: 1, name: 'Mr. Rajesh Kumar', role: 'Mathematics Teacher', qualification: 'M.Sc. Mathematics, B.Ed.', image: 'https://i.pinimg.com/736x/a9/c7/95/a9c79591506cffc7127f30e215c046c5.jpg' },
  { id: 2, name: 'Mr. David Wilson', role: 'Physics Teacher', qualification: 'M.Sc. Physics, B.Ed.', image: 'https://i.pinimg.com/736x/cb/16/04/cb16043b7d0ac058fffb8be1234781f5.jpg' },
  { id: 3, name: 'Mrs. Anita Sharma', role: 'Chemistry Teacher', qualification: 'M.Sc. Chemistry, B.Ed.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Dr. Neha Singh', role: 'Biology Teacher', qualification: 'Ph.D. Biology, B.Ed.', image: 'https://i.pinimg.com/736x/bf/0c/76/bf0c7651ee5d65b983eed068bbbba1c8.jpg' },
  { id: 5, name: 'Ms. Laura Martinez', role: 'English Teacher', qualification: 'M.A. English, B.Ed.', image: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 6, name: 'Mr. Suresh Verma', role: 'Hindi Teacher', qualification: 'M.A. Hindi, B.Ed.', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 7, name: 'Dr. Anand Tiwari', role: 'Sanskrit Teacher', qualification: 'Ph.D. Sanskrit, B.Ed.', image: 'https://i.pinimg.com/736x/69/47/ad/6947ad930b2c5dc5198a43a7b5bd3451.jpg' },
  { id: 8, name: 'Mr. Amit Gupta', role: 'Programming Language Teacher', qualification: 'M.Tech Computer Science', image: 'https://i.pinimg.com/736x/b2/27/7e/b2277e971a3178aea99ed3e999e14d33.jpg' },
];

export const facilitiesData = [
  { id: 1, title: 'Smart Classrooms', description: 'Air-conditioned classrooms equipped with interactive flat panels and high-speed internet to make learning engaging.', icon: <Monitor size={48} className="text-secondary" />, image: 'https://i.pinimg.com/736x/4a/93/1f/4a931fa60820b504f2bb42caab009e65.jpg' },
  { id: 2, title: 'Science Laboratories', description: 'Fully equipped Physics, Chemistry, and Biology labs to provide hands-on practical experience.', icon: <Microscope size={48} className="text-secondary" />, image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Computer Lab', description: 'Modern computer lab with the latest software, coding environment, and 1:1 student-to-computer ratio.', icon: <Monitor size={48} className="text-secondary" />, image: 'https://i.pinimg.com/736x/39/ee/cb/39eecbeca86920e153e277780f20feed.jpg' },
  { id: 4, title: 'Well-Stocked Library', description: 'A vast collection of over 10,000 books, journals, and digital resources to foster a love for reading.', icon: <BookOpen size={48} className="text-secondary" />, image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 5, title: 'Sports Ground', description: 'Expansive sports facilities including a football ground, basketball court, and indoor sports arena.', icon: <Trophy size={48} className="text-secondary" />, image: 'https://i.pinimg.com/736x/7c/fe/ae/7cfeaed74d07a86e99cd50a28dbeba85.jpg' },
  { id: 6, title: 'Transport', description: 'A fleet of GPS-enabled school buses covering all major city routes with trained drivers and attendants.', icon: <Bus size={48} className="text-secondary" />, image: 'https://i.pinimg.com/1200x/d1/1d/16/d11d16c28cf77bc4ed893b5ed5738eba.jpg' },
  { id: 7, title: 'CCTV Security', description: '24/7 CCTV surveillance across the campus to ensure the safety and security of all students.', icon: <ShieldCheck size={48} className="text-secondary" />, image: 'https://i.pinimg.com/736x/df/74/7d/df747de608a97012586a6b75f3324de6.jpg' },
];

export const galleryData = [
  { id: 1, category: 'Events', image: 'https://i.pinimg.com/1200x/1b/2b/bc/1b2bbc4da3e30242bcd8c9b32cfa8711.jpg', title: 'Annual Day' },
  { id: 2, category: 'Sports', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Sports Meet' },
  { id: 3, category: 'Classroom', image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Smart Class' },
  { id: 4, category: 'Events', image: 'https://images.unsplash.com/photo-1511629091441-ee46146481b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Graduation Ceremony' },
  { id: 5, category: 'Classroom', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Science Lab' },
  { id: 6, category: 'Events', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Art Exhibition' },
  { id: 7, category: 'Library', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Reading Session' },
  { id: 8, category: 'Sports', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Basketball Tournament' },
  { id: 9, category: 'Events', image: 'https://i.pinimg.com/1200x/0c/b3/05/0cb3057c6e65a5f82bb20e9e5ecda2e7.jpg', title: 'Cultural Fest' },
  { id: 10, category: 'Classroom', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Computer Science' },
  { id: 11, category: 'Music', image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Music Lesson' },
  { id: 12, category: 'Outdoors', image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Field Trip' },
];

export const toppersData = [
  { 
    id: 1, 
    name: 'Aarav Sharma', 
    achievement: 'Class 12th Board Topper', 
    score: '98.6%',
    quote: '"Mount Summer Convent School provided me with the perfect environment to focus on my studies. The teachers were incredibly supportive and always available to clear my doubts."',
    image: './class-12-topper.jpg' 
  },
  { 
    id: 2, 
    name: 'Priya Patel', 
    achievement: 'Class 10th Board Topper', 
    score: '99.2%',
    quote: '"The foundation I received here is unparalleled. The emphasis on both academics and character building helped me achieve this milestone with confidence."',
    image: './class-10-topper.jpg' 
  },
  { 
    id: 3, 
    name: 'Rohan Verma', 
    achievement: 'JEE Mains Topper', 
    score: '99.98 Percentile',
    quote: '"The competitive yet nurturing atmosphere at Mount Summer was crucial for my JEE preparation. The advanced labs and dedicated faculty made all the difference."',
    image: './jee-mains-topper.jpg' 
  },
  { 
    id: 4, 
    name: 'Ananya Desai', 
    achievement: 'NEET Topper', 
    score: '715/720',
    quote: '"The rigorous curriculum and continuous testing gave me the exact simulation I needed for NEET. The teachers were my pillars of strength throughout."',
    image: './neet-topper.jpg' 
  },
];

export const calendarData = {
  academics: [
    { id: 1, event: 'Ambedkar Jayanti', date: 'Apr 14, 2026' },
    { id: 2, event: 'Mount Summer Foundation Day', date: 'June 17, 2026' },
    { id: 3, event: 'Teacher\'s Day', date: 'Sept 5, 2026' },
    { id: 4, event: 'Half-Yearly Exams', date: 'Oct 15, 2026' },
    { id: 5, event: 'Annual Exams', date: 'March 1, 2027' }
  ],
  holidays: [
    { id: 1, event: 'Summer Vacation Begins', date: 'May 15, 2026' },
    { id: 2, event: 'Gandhi Jayanti', date: 'Oct 2, 2026' },
    { id: 3, event: 'Children\'s Day', date: 'Nov 14, 2026' },
    { id: 4, event: 'Dr.Rajendra Prasad Jayanti', date: 'Dec 3, 2026' },
    { id: 5, event: 'Winter Vacation Begins', date: 'Dec 25, 2026' }
  ]
};
