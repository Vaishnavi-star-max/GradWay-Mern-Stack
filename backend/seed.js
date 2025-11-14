require('dotenv').config();
const connectDB = require('./config/db');
const Course = require('./models/Course');
const College = require('./models/College');

(async () => {
  await connectDB();
  try {
    await Course.deleteMany({});
    await College.deleteMany({});

    const courses = await Course.insertMany([
      { name: 'Computer Science (B.Tech)', stream: 'Engineering', duration: '4 years', eligibility: '12th PCM', exams: ['JEE Main'], careerScope: 'Software Engineer, Research' },
      { name: 'Mechanical Engineering (B.Tech)', stream: 'Engineering', duration: '4 years', eligibility: '12th PCM', exams: ['JEE Main'], careerScope: 'Design, Manufacturing' },
      { name: 'BBA', stream: 'Commerce', duration: '3 years', eligibility: '12th', exams: [], careerScope: 'Management, Business' },
      { name: 'BA Psychology', stream: 'Arts', duration: '3 years', eligibility: '12th', exams: [], careerScope: 'Counselor, HR' },
      { name: 'BSc Biology', stream: 'Science', duration: '3 years', eligibility: '12th PCB', exams: [], careerScope: 'Research, Healthcare' },
    ]);

    const colleges = await College.insertMany([
      { name: 'Example Institute of Technology', location: 'Delhi', fees: 200000, ranking: 120, placements: 'Good', courses: [courses[0]._id, courses[1]._id] },
      { name: 'City College of Commerce', location: 'Mumbai', fees: 80000, ranking: 450, placements: 'Average', courses: [courses[2]._id] },
      { name: 'National Arts College', location: 'Pune', fees: 60000, ranking: 320, placements: 'Average', courses: [courses[3]._id] },
    ]);

    console.log('Seeded', { coursesCount: courses.length, collegesCount: colleges.length });
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
