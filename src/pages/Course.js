import { useEffect,useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import api from "../api/axios";

function Course(){

    const { id } = useParams();

    const [course,setCourse] = useState(null);
    const [lessons,setLessons] = useState([]);
    const [progress,setProgress] = useState({});


    const navigate = useNavigate();

    useEffect(()=>{
        fetchCourse();
        fetchLessons();
        fetchProgress();
    },[id]);

    const fetchCourse = async ()=>{
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
    };

    const fetchLessons = async ()=>{
        const res = await api.get(`/courses/${id}/lessons`);
        const sorted = res.data.sort((a,b)=>a.order-b.order);
        setLessons(sorted);
    };

    const fetchProgress = async () => {
        try {
            const res = await api.get(`/course/${id}/progress`);
            setProgress(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const getCertificate = async () => {
    try {
        await api.get(`/certificate/${id}`);

        const res = await api.get(`/certificate/${id}/download`, {
            responseType: "blob"
        });

        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "certificate.pdf");
        document.body.appendChild(link);
        link.click();

    } catch (err) {
        console.error(err.response?.data || err.message);
    }
};

    return(

        <div>

            <h1>Course Lessons</h1>

            {course && (

                <div className="course-card">

                    <h3>{course.title}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <label htmlFor="lesson-progress">Lesson progress:</label>
                        <progress id="lesson-progress" style={{ height: '5px', width: '20%', WebkitAppearance: 'none'}} value={progress?.percentage ?? 0} max="100"></progress>
                        <p style={{ margin: 0 }}>{progress?.percentage ?? 0}%</p>

                    </div>

                    {progress?.percentage === 100 && (
                        <button onClick={getCertificate}>Download Certificate </button>
                    )}
                    {lessons.map((lesson) => {
                        const lessonStatus = progress?.lessons?.find(
                            (l) => l.lesson_id === lesson.id
                        )?.status;
                        return (
                            <div key={lesson.id}>

                                <p>Lesson {lesson.order}</p>
                                <h3>{lesson.title}</h3>
                                <p>{lesson.description}</p>

                                <button onClick={()=>navigate(`/lesson/${lesson.id}`)}>
                                    View Lesson
                                </button>

                                <p>
                                    {lessonStatus === "completed" && "Completed ✅"}
                                    {lessonStatus === "in_progress" && "In Progress 📘"}
                                    {!lessonStatus && "Not Started ❌"}
                                </p>

                            </div>
                        );
                    })}

                </div>

            )}

        </div>

    );

}

export default Course;