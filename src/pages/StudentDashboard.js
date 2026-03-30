import { useEffect,useState } from "react";
import api from "../api/axios";
import "../App.css";
import { useNavigate } from "react-router-dom";


function StudentDashboard(){

    const [courses,setCourses] = useState([]);
    const [myCourses,setMyCourses] = useState([]);
    const [visible,setVisible] = useState(5);
    const navigate = useNavigate();

    useEffect(()=>{

        fetchEnrolled();
        fetchCourses();

    },[]);

    const fetchEnrolled = async ()=>{

        const res = await api.get("/my-courses");
        setMyCourses(res.data);

    };

    const fetchCourses = async ()=>{

        const res = await api.get("/courses");
        setCourses(res.data);

    };

    const enrollCourse = async (courseId) => {

    try{

        await api.post(`/enroll/${courseId}`);

        alert("Enrolled successfully");

        fetchEnrolled();

    }catch(error){

        console.log(error);

    }

    };

    const showMore = () => {
        setVisible(visible + 5);
    };

    return(

        <div>
            <h2>All Courses</h2>

            <div  className="courses-container">
                <div className="course-grid">
                    {courses.slice(0,visible).map(course =>(
                        <div className="course-card" key={course.id}>
                            <h2>Title: {course.title}</h2>
                            <h4>{course.description}</h4>
                            <h3>Duration : {course.duration}Hr</h3>
                            <h5>{course.level}</h5>
                            <button onClick={() => enrollCourse(course.id)}>Enroll To Course</button>
                        </div>
                    ))}
                </div>
                {visible < courses.length && (
                    <button className="show-more" onClick={showMore}>Show More</button>

                )}
            </div>

            <br/><br/>

            <h2>My Enrolled Courses</h2>
            <div  className="courses-container">
                <div className="course-grid">
                    {myCourses.map(course =>(

                        <div className="course-card" key={course.id}>

                            <h3>{course.title}</h3>
                            <button  onClick={()=>navigate(`/course/${course.id}`)}>View Lessons</button>  
                            <br></br>
                            <button onClick={() => navigate(`/quizzes/${course.id}`)}> Attempt Quiz </button>

                        </div>

                    ))}
                </div>
            </div>

        </div>

        )

    }

export default StudentDashboard;