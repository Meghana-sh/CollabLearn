const mongoose = require('mongoose');
const Class = require('./models/Class');

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/study-buddy', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected for seeding'))
.catch(err => console.error('❌ MongoDB connection error:', err));

const sampleClasses = [
  {
    courseName: 'Big Data Analytics',
    courseCode: 'CS401',
    description: 'Introduction to big data processing, Hadoop, Spark, and data mining techniques. Learn to analyze large-scale datasets.',
    professor: 'Dr. Sarah Johnson',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Introduction to Programming',
    courseCode: 'CS101',
    description: 'Fundamentals of programming using Python. Learn variables, loops, functions, and object-oriented programming basics.',
    professor: 'Prof. Michael Chen',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Data Structures and Algorithms',
    courseCode: 'CS201',
    description: 'Advanced data structures including trees, graphs, heaps. Algorithm design and complexity analysis.',
    professor: 'Dr. Emily Rodriguez',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Web Development',
    courseCode: 'CS301',
    description: 'Full-stack web development with React, Node.js, and MongoDB. Build modern, responsive web applications.',
    professor: 'Prof. David Kim',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Machine Learning',
    courseCode: 'CS501',
    description: 'Introduction to ML algorithms, neural networks, deep learning, and AI applications using Python and TensorFlow.',
    professor: 'Dr. Jennifer Park',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Database Management Systems',
    courseCode: 'CS302',
    description: 'Relational databases, SQL, NoSQL databases, database design, normalization, and query optimization.',
    professor: 'Prof. Robert Taylor',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Mobile App Development',
    courseCode: 'CS402',
    description: 'Build native and cross-platform mobile apps using React Native. iOS and Android development.',
    professor: 'Dr. Amanda White',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Cybersecurity Fundamentals',
    courseCode: 'CS350',
    description: 'Network security, cryptography, ethical hacking, and security best practices. Hands-on labs included.',
    professor: 'Prof. James Anderson',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Cloud Computing',
    courseCode: 'CS450',
    description: 'AWS, Azure, Google Cloud Platform. Learn cloud architecture, deployment, and scalability.',
    professor: 'Dr. Lisa Martinez',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Artificial Intelligence',
    courseCode: 'CS502',
    description: 'AI fundamentals, search algorithms, knowledge representation, natural language processing, and computer vision.',
    professor: 'Prof. Kevin Brown',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Python Programming',
    courseCode: 'CS102',
    description: 'Advanced Python for data science, automation, and scripting. Libraries: NumPy, Pandas, Matplotlib.',
    professor: 'Dr. Susan Lee',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  },
  {
    courseName: 'Software Engineering',
    courseCode: 'CS320',
    description: 'Software development lifecycle, Agile methodology, Git, testing, and team collaboration.',
    professor: 'Prof. Mark Thompson',
    semester: 'Spring',
    year: 2026,
    department: 'Computer Science'
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');
    
    // Clear existing classes
    const deleted = await Class.deleteMany({});
    console.log(`🗑️  Cleared ${deleted.deletedCount} existing classes\n`);
    
    // Insert sample classes
    const classes = await Class.insertMany(sampleClasses);
    console.log(`✅ Successfully added ${classes.length} classes!\n`);
    
    // Display added classes
    console.log('📚 Classes added:');
    classes.forEach((cls, index) => {
      console.log(`   ${index + 1}. ${cls.courseCode} - ${cls.courseName}`);
    });
    
    console.log('\n✨ Database seeding complete!');
    console.log('💡 You can now search for classes like:');
    console.log('   - "Big Data Analytics"');
    console.log('   - "CS401"');
    console.log('   - "Python"');
    console.log('   - "Web Development"\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
