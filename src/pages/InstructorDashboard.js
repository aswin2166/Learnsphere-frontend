import { useEffect,useState } from "react";
import api from "../api/axios";
import StatsCard from "../components/dashboard/StatsCard";
import "../App.css";
import { useNavigate } from "react-router-dom";

function InstructorDashboard(){

  const [stats,setStats] = useState({});
  const [courses,setCourses] = useState([]);
  const [quiz,setQuizs] = useState([]);
  const navigate = useNavigate();

  useEffect(()=>{

  loadData();

  },[]);

  const loadData = async ()=>{

    const res = await api.get("/dashboard/instructor");

    setStats(res.data);
    setCourses(res.data.my_courses);

  };
console.log("API BASE:", api.defaults.baseURL);
  return(

    <div>

      <h1>Instructor Dashboard</h1>

        <div style={{display:"flex",gap:"20px"}}>

          <StatsCard title="My Courses" value={stats.total_courses || 0}/>
          <StatsCard title="Students Enrolled" value={stats.total_students || 0}/>
          <StatsCard title="Total Lessons" value={stats.total_lessons || 0}/>

        </div>

      <h2>My Courses</h2>
        <div  className="courses-container">
          <div className="course-grid">
            {courses.map(course => (
              <div className="course-card" key={course.id}>
                <h3 className="course-title">{course.title}</h3>
                <h4>{course.description}</h4>
                <p>statos : {course.status}</p>
                < h5 className="enrollment-detail" >{course.enrollments_count} Students Enrolled</h5>
                {course.enrollments.map(e => (
                  <p className="student-detail" key={e.id}>{e.student?.name || "Unknown Student"}</p>
                ))}
                <button  onClick={()=>navigate(`/course/lesson/${course.id}/create`)}>Add Lesson</button> <br/>   

                <button  onClick={()=>navigate(`/course/${course.id}/edit`)}>Edit Course</button>   

               <button onClick={() => navigate(`/create/${course.id}/quiz`)}>
                  {!quiz ? "Create Quiz" : "Add Questions"}
              </button>
 
              </div>

            ))}

            </div>
        </div>

        <button className="button" onClick={()=>navigate("/coursecreate")}>Add New Course</button>    
      </div>

  )

}

export default InstructorDashboard;





