import { useState } from "react";
import axios from "axios";

export default function AIRecommendation() {
  const [answers, setAnswers] = useState({ stream: "", interest: "" });
  const [recommendations, setRecommendations] = useState(null);

  const handleChange = (e) => {
    setAnswers({ ...answers, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/ai/recommend", answers);
      setRecommendations(res.data);
    } catch (err) {
      console.log(err);
      alert("Error fetching recommendations");
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">AI Recommendation Quiz</h1>

      <form onSubmit={handleSubmit} className="space-y-4 mb-6">
        <div>
          <label className="block mb-1">Preferred Stream:</label>
          <select
            name="stream"
            value={answers.stream}
            onChange={handleChange}
            className="border w-full p-2 rounded"
          >
            <option value="">Select stream</option>
            <option value="Engineering">Engineering</option>
            <option value="Management">Management</option>
            <option value="Science">Science</option>
          </select>
        </div>

        <div>
          <label className="block mb-1">Your Interests / Keywords:</label>
          <input
            type="text"
            name="interest"
            value={answers.interest}
            onChange={handleChange}
            placeholder="e.g. AI, Business, Chemistry"
            className="border w-full p-2 rounded"
          />
        </div>

        <button className="bg-blue-600 text-white w-full py-2 rounded">Get Recommendations</button>
      </form>

      {recommendations && (
        <div>
          <h2 className="text-xl font-semibold mb-2">Recommended Courses:</h2>
          <ul className="list-disc ml-6 mb-4">
            {recommendations.courses.map((c, idx) => (
              <li key={idx}>{c.name}</li>
            ))}
          </ul>

          <h2 className="text-xl font-semibold mb-2">Recommended Colleges:</h2>
          <ul className="list-disc ml-6">
            {recommendations.colleges.map((c, idx) => (
              <li key={idx}>{c.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
