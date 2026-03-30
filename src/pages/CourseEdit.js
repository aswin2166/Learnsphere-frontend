import { useParams } from "react-router-dom";
import { useEffect,useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import '../App.css';
function CourseEdit(){

    const {id} = useParams();

    const [course,setCourse] = useState({});

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [level, setLevel] = useState("");
    const [duration, setDuration] = useState("");
    const [status, setStatus] = useState("");

    const [instructor, setInstructor] = useState("");
    const [instructor_id, setInstructorId] = useState("");
    
    const navigate = useNavigate();

    useEffect(()=>{
        fetchCourse();
    },[id]);

    const fetchCourse = async ()=>{
        const res = await api.get(`/courses/${id}`);
        const data = res.data;

        setCourse(data);

        setTitle(data.title || "");
        setDescription(data.description || "");
        setLevel(data.level || "");
        setDuration(data.duration || "");
        setStatus(data.status || "");

        setInstructor(data.instructor?.name || "");
        setInstructorId(data.instructor_id || "");
    };

    const updateCourse = async (e) => {
        e.preventDefault();

        try {
            await api.put(`/courses/${id}`, {
                title,
                description,
                level,
                duration,
                status
            });

            alert("Course Updated Successfully");
            navigate("/instructor/dashboard");

        } catch (error) {
            console.error(error);
            
        }
    };

    return(

        <div className="form-container">

            <h2>Edit Course</h2>
            <form onSubmit={updateCourse} >

                <label>Instructor : </label>
                <input type="text" value={instructor} readOnly />

                <label>Instructor ID : </label>
                <input type="text" value={instructor_id} readOnly />

                <label>Course Title : </label>
                <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} required/>

                <label>Description : </label>
                <textarea value={description} onChange={(e)=>setDescription(e.target.value)} required/>

                <label>Level :</label>
                <select value={level} onChange={(e)=>setLevel(e.target.value)} required>
                    <option value="">Select Level</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </select>

                <label>Duration : </label>
                <input type="number" value={duration} onChange={(e)=>setDuration(e.target.value)} required/>

                <label>Status : </label>
                <select value={status} onChange={(e)=>setStatus(e.target.value)}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                </select>

                <button className="button" type="submit">Update Course</button>

            </form>

        </div>

    )

}

export default CourseEdit;