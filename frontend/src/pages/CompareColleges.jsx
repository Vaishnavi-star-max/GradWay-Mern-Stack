import { useEffect, useState } from "react";
import axios from "axios";

export default function CompareColleges() {
  const [colleges, setColleges] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/colleges")
      .then(res => setColleges(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleSelect = (e) => {
    const id = e.target.value;
    const alreadySelected = selected.find(c => c._id === id);
    if (alreadySelected) {
      setSelected(selected.filter(c => c._id !== id));
    } else {
      if (selected.length < 3) {
        const collegeToAdd = colleges.find(c => c._id === id);
        setSelected([...selected, collegeToAdd]);
      } else {
        alert("You can only compare 3 colleges at a time");
      }
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Compare Colleges</h1>

      <div className="mb-6">
        <h2 className="font-semibold mb-2">Select Colleges (up to 3)</h2>
        <div className="flex flex-wrap gap-2">
          {colleges.map(college => (
            <label key={college._id} className="border p-2 rounded cursor-pointer">
              <input
                type="checkbox"
                value={college._id}
                onChange={handleSelect}
                className="mr-2"
                checked={selected.some(c => c._id === college._id)}
              />
              {college.name}
            </label>
          ))}
        </div>
      </div>

      {selected.length > 0 && (
        <table className="table-auto border-collapse border w-full">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Location</th>
              <th className="border px-4 py-2">Fees</th>
              <th className="border px-4 py-2">Ranking</th>
              <th className="border px-4 py-2">Placements</th>
            </tr>
          </thead>
          <tbody>
            {selected.map(college => (
              <tr key={college._id}>
                <td className="border px-4 py-2">{college.name}</td>
                <td className="border px-4 py-2">{college.location}</td>
                <td className="border px-4 py-2">{college.fees}</td>
                <td className="border px-4 py-2">{college.ranking}</td>
                <td className="border px-4 py-2">{college.placements}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
