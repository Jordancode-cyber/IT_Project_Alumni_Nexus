require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const Alumni = require('../models/Alumni');
const Event = require('../models/Event');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    console.log('🌱 Starting database seed...\n');

    // Clear existing data
    await Admin.deleteMany({});
    await Alumni.deleteMany({});
    await Event.deleteMany({});

    // Create admin user
    const admin = new Admin({
      username: process.env.ADMIN_USERNAME || 'root',
      password: process.env.ADMIN_PASSWORD || '110022',
      name: 'System Administrator',
    });
    await admin.save();
    console.log('✅ Admin user created');

    // Create sample alumni
    const alumniData = [
      {
        name: 'Sarah Johnson',
        email: 'sarah.johnson@example.com',
        registrationNumber: '2018/BIT/001',
        program: 'Bachelor of IT',
        yearGraduated: 2022,
        currentCompany: 'Google',
        currentPosition: 'Software Engineer',
        location: 'San Francisco, CA',
        bio: 'Passionate about web development and cloud technologies. Love mentoring aspiring developers.',
        skills: ['JavaScript', 'React', 'Node.js', 'Cloud Computing'],
        linkedin: 'https://linkedin.com/in/sarahjohnson',
        availableForMentorship: true,
        mentorshipAreas: ['Web Development', 'Career Guidance', 'Technical Interviews'],
      },
      {
        name: 'Michael Chen',
        email: 'michael.chen@example.com',
        registrationNumber: '2017/CS/045',
        program: 'Computer Science',
        yearGraduated: 2021,
        currentCompany: 'Microsoft',
        currentPosition: 'Senior Developer',
        location: 'Seattle, WA',
        bio: 'AI and Machine Learning enthusiast. 5+ years in software development.',
        skills: ['Python', 'Machine Learning', 'Data Science', 'TensorFlow'],
        linkedin: 'https://linkedin.com/in/michaelchen',
        availableForMentorship: true,
        mentorshipAreas: ['AI/ML', 'Data Science', 'Python Programming'],
      },
      {
        name: 'Emma Williams',
        email: 'emma.williams@example.com',
        registrationNumber: '2019/BIT/023',
        program: 'Bachelor of IT',
        yearGraduated: 2023,
        currentCompany: 'Amazon',
        currentPosition: 'Cloud Solutions Architect',
        location: 'Austin, TX',
        bio: 'Cloud architecture specialist with AWS and Azure certifications.',
        skills: ['AWS', 'Azure', 'DevOps', 'Kubernetes'],
        linkedin: 'https://linkedin.com/in/emmawilliams',
        availableForMentorship: true,
        mentorshipAreas: ['Cloud Computing', 'DevOps', 'System Architecture'],
      },
      {
        name: 'David Martinez',
        email: 'david.martinez@example.com',
        registrationNumber: '2016/CS/012',
        program: 'Computer Science',
        yearGraduated: 2020,
        currentCompany: 'Meta',
        currentPosition: 'Product Manager',
        location: 'Menlo Park, CA',
        bio: 'Transitioned from engineering to product management. Happy to share my journey.',
        skills: ['Product Management', 'Agile', 'User Research', 'Strategy'],
        linkedin: 'https://linkedin.com/in/davidmartinez',
        availableForMentorship: true,
        mentorshipAreas: ['Product Management', 'Career Transition', 'Leadership'],
      },
      {
        name: 'Lisa Anderson',
        email: 'lisa.anderson@example.com',
        registrationNumber: '2018/BIT/067',
        program: 'Bachelor of IT',
        yearGraduated: 2022,
        currentCompany: 'Salesforce',
        currentPosition: 'UX Designer',
        location: 'Remote',
        bio: 'UX/UI designer passionate about creating intuitive user experiences.',
        skills: ['UI/UX Design', 'Figma', 'User Research', 'Prototyping'],
        linkedin: 'https://linkedin.com/in/lisaanderson',
        availableForMentorship: true,
        mentorshipAreas: ['UX Design', 'Career in Design', 'Portfolio Building'],
      },
      {
        name: 'James Wilson',
        email: 'james.wilson@example.com',
        registrationNumber: '2017/CS/089',
        program: 'Computer Science',
        yearGraduated: 2021,
        currentCompany: 'Startup Inc',
        currentPosition: 'CTO',
        location: 'New York, NY',
        bio: 'Co-founder and CTO of a fintech startup. Love talking about entrepreneurship.',
        skills: ['Entrepreneurship', 'Full Stack', 'Leadership', 'Fundraising'],
        linkedin: 'https://linkedin.com/in/jameswilson',
        availableForMentorship: true,
        mentorshipAreas: ['Entrepreneurship', 'Startups', 'Technical Leadership'],
      },
      {
        name: 'Sophia Brown',
        email: 'sophia.brown@example.com',
        registrationNumber: '2019/BIT/034',
        program: 'Bachelor of IT',
        yearGraduated: 2023,
        currentCompany: 'IBM',
        currentPosition: 'Cybersecurity Analyst',
        location: 'Boston, MA',
        bio: 'Cybersecurity professional focused on threat analysis and incident response.',
        skills: ['Cybersecurity', 'Ethical Hacking', 'Network Security', 'SIEM'],
        linkedin: 'https://linkedin.com/in/sophiabrown',
        availableForMentorship: true,
        mentorshipAreas: ['Cybersecurity', 'Information Security', 'Career Advice'],
      },
      {
        name: 'Robert Taylor',
        email: 'robert.taylor@example.com',
        registrationNumber: '2016/CS/056',
        program: 'Computer Science',
        yearGraduated: 2020,
        currentCompany: 'Oracle',
        currentPosition: 'Database Architect',
        location: 'Austin, TX',
        bio: 'Database and backend systems expert with 6+ years of experience.',
        skills: ['Database Design', 'SQL', 'NoSQL', 'System Architecture'],
        linkedin: 'https://linkedin.com/in/roberttaylor',
        availableForMentorship: true,
        mentorshipAreas: ['Database Systems', 'Backend Development', 'SQL'],
      },
    ];

    const createdAlumni = await Alumni.insertMany(alumniData);
    console.log(`✅ Created ${createdAlumni.length} alumni profiles`);

    // Create sample events
    const eventsData = [
      {
        title: 'Annual Alumni Networking Event',
        description: 'Join us for an evening of networking, sharing experiences, and building connections with fellow alumni and current students.',
        date: new Date('2025-11-15'),
        time: '6:00 PM - 9:00 PM',
        location: 'University Main Hall',
        category: 'Networking',
        organizer: 'Alumni Office',
        capacity: 200,
        registeredCount: 45,
        status: 'upcoming',
      },
      {
        title: 'Career Development Workshop',
        description: 'Learn essential skills for job hunting, resume building, and acing technical interviews from industry professionals.',
        date: new Date('2025-11-20'),
        time: '2:00 PM - 5:00 PM',
        location: 'Computer Lab 3',
        category: 'Workshop',
        organizer: 'Career Services',
        capacity: 50,
        registeredCount: 32,
        status: 'upcoming',
      },
      {
        title: 'Tech Talk: AI and Machine Learning',
        description: 'Distinguished alumni will share insights on the latest trends in AI and ML, followed by Q&A session.',
        date: new Date('2025-11-25'),
        time: '3:00 PM - 5:00 PM',
        location: 'Virtual (Zoom)',
        category: 'Seminar',
        organizer: 'CS Department',
        isVirtual: true,
        meetingLink: 'https://zoom.us/j/example',
        capacity: 100,
        registeredCount: 67,
        status: 'upcoming',
      },
      {
        title: 'Alumni Career Fair 2025',
        description: 'Meet representatives from top companies and explore job opportunities. Bring your resume!',
        date: new Date('2025-12-05'),
        time: '10:00 AM - 4:00 PM',
        location: 'University Sports Complex',
        category: 'Career Fair',
        organizer: 'Alumni Association',
        capacity: 500,
        registeredCount: 156,
        status: 'upcoming',
      },
    ];

    const createdEvents = await Event.insertMany(eventsData);
    console.log(`✅ Created ${createdEvents.length} events`);

    console.log('\n🎉 Database seeding completed successfully!\n');
    console.log('Test Credentials:');
    console.log(`  Admin: ${admin.username} / ${process.env.ADMIN_PASSWORD || '110022'}`);
    console.log(`  Alumni: ${createdAlumni.length} profiles available\n`);

  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('👋 Database connection closed');
    process.exit(0);
  }
};

// Run seeding
connectDB().then(() => seedData());
