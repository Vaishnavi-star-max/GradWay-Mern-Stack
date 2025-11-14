import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function CollegeDetails() {
  const { id } = useParams();
  const [college, setCollege] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/colleges/${id}`)
      .then(res => setCollege(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!college) return <p className="p-8">Loading...</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{college.name}</h1>
      <p><strong>Location:</strong> {college.location}</p>
      <p><strong>Fees:</strong> {college.fees}</p>
      <p><strong>Ranking:</strong> {college.ranking}</p>
      <p><strong>Placements:</strong> {college.placements}</p>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Courses Offered:</h2>
        <ul className="list-disc ml-6">
          {college.courses?.map((course, idx) => (
            <li key={idx}>{course}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
