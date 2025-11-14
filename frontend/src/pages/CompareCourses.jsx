import { useEffect, useState } from "react";
import axios from "axios";

export default function CompareCourses() {
  const [courses, setCourses] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/courses")
      .then(res => setCourses(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleSelect = (e) => {
    const id = e.target.value;
    const alreadySelected = selected.find(c => c._id === id);
    if (alreadySelected) {
      setSelected(selected.filter(c => c._id !== id));
    } else {
      if (selected.length < 3) {
        const courseToAdd = courses.find(c => c._id === id);
        setSelected([...selected, courseToAdd]);
      } else {
        alert("You can only compare 3 courses at a time");
      }
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Compare Courses</h1>

      <div className="mb-6">
        <h2 className="font-semibold mb-2">Select Courses (up to 3)</h2>
        <div className="flex flex-wrap gap-2">
          {courses.map(course => (
            <label key={course._id} className="border p-2 rounded cursor-pointer">
              <input
                type="checkbox"
                value={course._id}
                onChange={handleSelect}
                className="mr-2"
                checked={selected.some(c => c._id === course._id)}
              />
              {course.name}
            </label>
          ))}
        </div>
      </div>

      {selected.length > 0 && (
        <table className="table-auto border-collapse border w-full">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Duration</th>
              <th className="border px-4 py-2">Eligibility</th>
              <th className="border px-4 py-2">Exams</th>
              <th className="border px-4 py-2">Career Scope</th>
            </tr>
          </thead>
          <tbody>
            {selected.map(course => (
              <tr key={course._id}>
                <td className="border px-4 py-2">{course.name}</td>
                <td className="border px-4 py-2">{course.duration}</td>
                <td className="border px-4 py-2">{course.eligibility}</td>
                <td className="border px-4 py-2">{course.exams}</td>
                <td className="border px-4 py-2">{course.careerScope}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
