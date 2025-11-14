import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Colleges from "./pages/Colleges";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import AIRecommendation from "./pages/AIRecommendation";
import CompareCourses from "./pages/CompareCourses";
import ApplicationTracker from "./pages/ApplicationTracker";

import CourseDetails from "./pages/CourseDetails";
import CollegeDetails from "./pages/CollegeDetails";
import CompareColleges from "./pages/CompareColleges";
import Profile from "./pages/Profile";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />

          <Route path="/courses/:id" element={<CourseDetails />} />

          <Route path="/colleges" element={<Colleges />} />

           <Route path="/colleges/:id" element={<CollegeDetails />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
            <Route path="/ai-recommendation" element={<AIRecommendation />} />
            <Route path="/compare-courses" element={<CompareCourses />} />
            <Route path="/compare-colleges" element={<CompareColleges />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/applications" element={<ApplicationTracker />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
