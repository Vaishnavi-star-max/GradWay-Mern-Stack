import { useEffect, useState } from "react";
import axios from "axios";

export default function Colleges() {
  const [colleges, setColleges] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/colleges")
      .then(res => setColleges(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Colleges</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {colleges.map((college) => (
          <div key={college._id} className="border p-4 rounded-lg shadow">
            <h2 className="font-semibold text-lg">{college.name}</h2>
            <p>{college.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
