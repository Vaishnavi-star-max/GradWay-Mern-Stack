import { useEffect, useState } from "react";
import axios from "axios";

export default function ApplicationTracker() {
  const [applications, setApplications] = useState([]);
  const [newApp, setNewApp] = useState({ courseName: "", collegeName: "", deadline: "" });
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;
    axios.get("http://localhost:5000/api/applications", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setApplications(res.data))
      .catch(err => console.log(err));
  }, [token]);

  const handleAdd = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/applications/add", newApp, { headers: { Authorization: `Bearer ${token}` } });
      setApplications([...applications, res.data]);
      setNewApp({ courseName: "", collegeName: "", deadline: "" });
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/applications/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setApplications(applications.filter(app => app._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Application Tracker</h1>

      <div className="mb-6">
        <h2 className="font-semibold mb-2">Add New Application</h2>
        <div className="flex flex-col gap-2 mb-2">
          <input type="text" placeholder="Course Name" className="border p-2 rounded" value={newApp.courseName} onChange={e => setNewApp({ ...newApp, courseName: e.target.value })} />
          <input type="text" placeholder="College Name" className="border p-2 rounded" value={newApp.collegeName} onChange={e => setNewApp({ ...newApp, collegeName: e.target.value })} />
          <input type="date" className="border p-2 rounded" value={newApp.deadline} onChange={e => setNewApp({ ...newApp, deadline: e.target.value })} />
          <button className="bg-blue-600 text-white py-2 rounded" onClick={handleAdd}>Add Application</button>
        </div>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Your Applications</h2>
        <ul>
          {applications.map(app => (
            <li key={app._id} className="border p-2 rounded mb-2 flex justify-between items-center">
              <div>
                {app.courseName} - {app.collegeName} - {new Date(app.deadline).toLocaleDateString()}
              </div>
              <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => handleDelete(app._id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
