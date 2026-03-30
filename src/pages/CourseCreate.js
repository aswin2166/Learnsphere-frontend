import { useEffect, useState } from "react";
import api from "../api/axios";
import '../App.css';
import { useNavigate } from "react-router-dom";

function CourseCreate(){

    const [courses,setCourses] = useState([]);
    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [level,setLevel] = useState("");
    const [duration,setDuration] = useState("");
    const [instructor,setInstructor] = useState("");
    const [instructor_id,setInstructorId] = useState("");
    const [status, setStatus] = useState("draft");
    const navigate = useNavigate();

    useEffect(()=>{
        fetchInstructor();
    },[]);


    const fetchInstructor = async ()=>{
        const res = await api.get("/profile"); 
        setInstructor(res.data.name);
        setInstructorId(res.data.id);

    };

    const createCourse = async (e)=>{
        e.preventDefault();
        try{
            await api.post("/courses",{
                title,
                description,
                level,
                duration,
                status
            });

            alert("Course Created Successfully");

            setTitle("");
            setDescription("");
            setLevel("");
            setDuration("");
            setStatus("draft");

            navigate("/instructor/dashboard");
        } catch (error) {
            console.error(error);

            if (error.response?.data?.errors) {
                alert(Object.values(error.response.data.errors).join("\n"));
        }
    }
    };

    return(

        <div  className="form-container">

            <h1>Create Course</h1>

            <form onSubmit={createCourse} >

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

                <button className="button" type="submit">Create Course</button>

            </form>

        </div>

    )

}

export default CourseCreate;