import { useEffect,useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import api from "../api/axios";

function LessonViewer(){

    const { id } = useParams();

    const [lesson,setLesson] = useState(null);
    const navigate = useNavigate();
    const [progress, setProgress] = useState(null);
    const isCompleted = progress?.status === "completed";
    const isInProgress = progress?.status === "in_progress";

    useEffect(()=>{
        fetchLessons();
        startLesson();
    },[id]);

    useEffect(() => {
        if (lesson) {
            fetchProgress();
        }
    }, [lesson]);
    const fetchLessons = async ()=>{
        const res = await api.get(`/lessons/${id}`);
        setLesson(res.data);
    };

    const startLesson = async ()=>{
        await api.post("/lesson/start",{
            lesson_id:id
        });
    };

    const completeLesson = async ()=>{

        await api.post("/lesson/complete",{
            lesson_id:id
        });

        alert("Lesson Completed");

    };
    const fetchProgress = async () => {
        const res = await api.get(`/course/${lesson?.course_id}/progress`);
        setProgress(res.data);
    };
    return(

        <div>

            <h1>Lessons</h1>
            {lesson && (

            <div className="course-card">
                <p>{lesson.order}</p>
                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>
                
                {lesson.video_url && (
                    <video width="600" max-height="100%" controls>
                    <source src={`http://localhost:8000/storage/${lesson.video_url}`}type="video/mp4"/>
                    </video>
                )}
                {lesson.pdf_path && (

                    <iframe src={`http://localhost:8000/storage/${lesson.pdf_path}`} width="80%" height="300" title="Lesson PDF" />

                )}
                            
                {isCompleted && <p>✅ Lesson Completed</p>}

                {!isCompleted && isInProgress && (
                    <p>📘 In Progress...</p>
                )}

                {!isCompleted && (
                    <button onClick={completeLesson}>
                        Complete Lesson
                    </button>
                )}
            </div>
                    )}

                </div>

    )

}

export default LessonViewer;