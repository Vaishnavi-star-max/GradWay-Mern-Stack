const Course = require('../models/Course');
const College = require('../models/College');

/**
 * Basic keyword-based recommendation:
 * Accepts { answers: { interests: [], strengths: '', preferredLocation: '', budget: number } }
 * Returns suggested courses and top colleges matching those courses and filters.
 */
const recommend = async (req, res) => {
  try {
    const { answers } = req.body;
    if (!answers) return res.status(400).json({ message: 'answers required' });

    const { interests = [], strengths = '', preferredLocation = '', budget } = answers;

    // Build basic keyword list from interests + strengths
    const keywords = [...interests];
    if (strengths) keywords.push(...strengths.split(/\W+/).filter(Boolean));

    // Simple search: find courses where name, stream or careerScope matches any keyword
    const courseQuery = keywords.length
      ? {
        $or: keywords.map(k => ({
          $or: [
            { name: new RegExp(k, 'i') },
            { stream: new RegExp(k, 'i') },
            { careerScope: new RegExp(k, 'i') }
          ]
        }))
      }
      : {};

    // If no keywords, return popular/top courses (first N)
    let courses = await Course.find(courseQuery).limit(20).lean();
    if (!courses.length) courses = await Course.find().limit(20).lean();

    // Rank/score naive: courses containing more keywords bubble up
    courses = courses.map(course => {
      let score = 0;
      const text = `${course.name} ${course.stream || ''} ${course.careerScope || ''}`.toLowerCase();
      for (const k of keywords) if (text.includes(k.toLowerCase())) score += 1;
      return { ...course, score };
    }).sort((a,b) => b.score - a.score);

    // Get top course names
    const topCourseNames = courses.slice(0, 6).map(c => c.name);

    // Find colleges that offer those courses and match preferredLocation / budget
    const collegeQuery = {
      $and: [
        { $or: topCourseNames.map(name => ({ courses: { $exists: true } })) } // placeholder to fetch many colleges
      ]
    };

    // Simpler: fetch colleges and filter in app (because courses in colleges are references)
    let colleges = await College.find().populate('courses').lean();

    if (preferredLocation) {
      colleges = colleges.filter(col => (col.location || '').toLowerCase().includes(preferredLocation.toLowerCase()));
    }
    if (budget) {
      colleges = colleges.filter(col => typeof col.fees === 'number' ? col.fees <= budget : true);
    }

    // Score colleges by how many topCourseNames they contain
    colleges = colleges.map(col => {
      const offered = (col.courses || []).map(c => c.name);
      const matchCount = topCourseNames.reduce((acc, n) => acc + (offered.includes(n) ? 1 : 0), 0);
      return { ...col, matchCount };
    }).sort((a,b) => b.matchCount - a.matchCount || (a.ranking || 10000) - (b.ranking || 10000));

    // Trim results
    const result = {
      suggestedCourses: courses.slice(0, 8),
      suggestedColleges: colleges.slice(0, 8)
    };

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { recommend };
