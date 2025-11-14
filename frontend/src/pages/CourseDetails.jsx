import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/courses/${id}`)
      .then(res => setCourse(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!course) return <p className="p-8">Loading...</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{course.name}</h1>
      <p><strong>Duration:</strong> {course.duration}</p>
      <p><strong>Eligibility:</strong> {course.eligibility}</p>
      <p><strong>Exams:</strong> {course.exams}</p>
      <p><strong>Career Scope:</strong> {course.careerScope}</p>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Syllabus:</h2>
        <ul className="list-disc ml-6">
          {course.syllabus?.map((topic, idx) => (
            <li key={idx}>{topic}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
