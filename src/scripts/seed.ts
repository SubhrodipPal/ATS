import { connectDB } from '../lib/db';
import { User } from '../models/User';
import { Company } from '../models/Company';
import { Job } from '../models/Job';
import bcrypt from 'bcryptjs';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hiresmart-ats';

async function seed() {
  process.env.MONGODB_URI = MONGODB_URI;
  await connectDB();

  console.log('🌱 Seeding database...');

  // Clear existing data
  await User.deleteMany({});
  await Company.deleteMany({});
  await Job.deleteMany({});

  // Create admin user
  const adminPassword = await bcrypt.hash('Admin@123', 12);
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@hiresmart.com',
    password: adminPassword,
    role: 'admin',
    emailVerified: true,
  });

  // Create recruiter user
  const recruiterPassword = await bcrypt.hash('Recruiter@123', 12);
  const recruiter = await User.create({
    name: 'Sarah Johnson',
    email: 'recruiter@hiresmart.com',
    password: recruiterPassword,
    role: 'recruiter',
    emailVerified: true,
    phone: '+1-555-0101',
  });

  // Create hiring manager
  const hmPassword = await bcrypt.hash('Manager@123', 12);
  const hiringManager = await User.create({
    name: 'Michael Chen',
    email: 'manager@hiresmart.com',
    password: hmPassword,
    role: 'hiring_manager',
    emailVerified: true,
  });

  // Create interviewer
  const interviewerPassword = await bcrypt.hash('Interviewer@123', 12);
  const interviewer = await User.create({
    name: 'Emily Davis',
    email: 'interviewer@hiresmart.com',
    password: interviewerPassword,
    role: 'interviewer',
    emailVerified: true,
  });

  // Create candidate users
  const candidatePassword = await bcrypt.hash('Candidate@123', 12);
  const candidate1 = await User.create({
    name: 'Alex Thompson',
    email: 'candidate@hiresmart.com',
    password: candidatePassword,
    role: 'candidate',
    emailVerified: true,
    phone: '+1-555-0201',
  });

  const candidate2 = await User.create({
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: candidatePassword,
    role: 'candidate',
    emailVerified: true,
  });

  const candidate3 = await User.create({
    name: 'James Wilson',
    email: 'james@example.com',
    password: candidatePassword,
    role: 'candidate',
    emailVerified: true,
  });

  console.log('✅ Users created');

  // Create companies
  const company1 = await Company.create({
    name: 'TechCorp Solutions',
    website: 'https://techcorp.example.com',
    industry: 'Technology',
    size: '201-500',
    description: 'Leading technology company specializing in enterprise software solutions and cloud computing services.',
    locations: ['San Francisco, CA', 'New York, NY', 'Austin, TX'],
    socialLinks: {
      linkedin: 'https://linkedin.com/company/techcorp',
      twitter: 'https://twitter.com/techcorp',
    },
    createdBy: recruiter._id,
  });

  const company2 = await Company.create({
    name: 'InnovateTech',
    website: 'https://innovatetech.example.com',
    industry: 'AI & Machine Learning',
    size: '51-200',
    description: 'Pioneering AI startup focused on building intelligent automation solutions for businesses.',
    locations: ['Bangalore, India', 'London, UK'],
    socialLinks: {
      linkedin: 'https://linkedin.com/company/innovatetech',
    },
    createdBy: recruiter._id,
  });

  console.log('✅ Companies created');

  // Create jobs
  const jobs = await Job.insertMany([
    {
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      salaryMin: 120000,
      salaryMax: 180000,
      currency: 'USD',
      experienceMin: 4,
      experienceMax: 8,
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS', 'Docker'],
      employmentType: 'full-time',
      workMode: 'hybrid',
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      description: 'We are looking for an experienced Full Stack Developer to join our engineering team. You will be responsible for building and maintaining web applications using modern technologies.',
      requirements: [
        '4+ years of experience with React and Node.js',
        'Strong TypeScript skills',
        'Experience with cloud services (AWS/GCP)',
        'Knowledge of database design (SQL and NoSQL)',
        'Familiarity with CI/CD pipelines',
      ],
      benefits: [
        'Health Insurance',
        'Stock Options',
        '401k Matching',
        'Remote Work Flexibility',
        'Learning Budget',
        'Gym Membership',
      ],
      status: 'active',
      company: company1._id,
      postedBy: recruiter._id,
      applicantCount: 12,
    },
    {
      title: 'Frontend Engineer',
      department: 'Product',
      location: 'Remote',
      salaryMin: 90000,
      salaryMax: 140000,
      currency: 'USD',
      experienceMin: 2,
      experienceMax: 5,
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL'],
      employmentType: 'full-time',
      workMode: 'remote',
      deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
      description: 'Join our product team to build beautiful, performant user interfaces. You will work closely with designers and backend engineers.',
      requirements: [
        '2+ years of frontend development experience',
        'Proficiency in React and TypeScript',
        'Experience with responsive design',
        'Understanding of web performance optimization',
      ],
      benefits: [
        'Health Insurance',
        'Remote First Culture',
        'Flexible Hours',
        'Conference Attendance',
      ],
      status: 'active',
      company: company1._id,
      postedBy: recruiter._id,
      applicantCount: 8,
    },
    {
      title: 'Machine Learning Engineer',
      department: 'AI Research',
      location: 'Bangalore, India',
      salaryMin: 2000000,
      salaryMax: 4000000,
      currency: 'INR',
      experienceMin: 3,
      experienceMax: 7,
      skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Machine Learning', 'Docker'],
      employmentType: 'full-time',
      workMode: 'hybrid',
      deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      description: 'We are seeking a talented ML Engineer to develop and deploy machine learning models for our AI-powered products.',
      requirements: [
        '3+ years of ML/AI experience',
        'Strong Python and ML framework skills',
        'Published research is a plus',
        'Experience with model deployment',
      ],
      benefits: [
        'Health Insurance',
        'ESOPs',
        'Learning Allowance',
        'Work From Home',
      ],
      status: 'active',
      company: company2._id,
      postedBy: recruiter._id,
      applicantCount: 15,
    },
    {
      title: 'DevOps Engineer Intern',
      department: 'Infrastructure',
      location: 'Austin, TX',
      salaryMin: 25,
      salaryMax: 35,
      currency: 'USD',
      experienceMin: 0,
      experienceMax: 1,
      skills: ['Linux', 'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Git'],
      employmentType: 'internship',
      workMode: 'onsite',
      deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
      description: 'Great opportunity for students to learn DevOps practices in a real-world environment.',
      requirements: [
        'Currently pursuing CS/IT degree',
        'Basic Linux knowledge',
        'Interest in cloud technologies',
      ],
      benefits: [
        'Mentorship Program',
        'Stipend',
        'Return Offer Possibility',
      ],
      status: 'active',
      company: company1._id,
      postedBy: recruiter._id,
      applicantCount: 25,
    },
  ]);

  console.log('✅ Jobs created');

  console.log('\n📋 Sample Credentials:');
  console.log('═══════════════════════════════════════');
  console.log('Admin:       admin@hiresmart.com / Admin@123');
  console.log('Recruiter:   recruiter@hiresmart.com / Recruiter@123');
  console.log('H. Manager:  manager@hiresmart.com / Manager@123');
  console.log('Interviewer: interviewer@hiresmart.com / Interviewer@123');
  console.log('Candidate:   candidate@hiresmart.com / Candidate@123');
  console.log('═══════════════════════════════════════');
  console.log('\n✅ Database seeded successfully!');

  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
