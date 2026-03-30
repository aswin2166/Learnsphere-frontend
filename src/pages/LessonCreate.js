import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function LessonCreate(){

    const { id } = useParams();

    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [type,setType] = useState("video");
    const [video,setVideo] = useState(null);
    const [pdf,setPdf] = useState(null);
    const [order,setOrder] = useState("");
    const [course,setCourse] = useState(null);
    const navigate = useNavigate();


    useEffect(()=>{
        fetchCourse();
    },[]);

    const fetchCourse = async ()=>{
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);
    };

    const createLesson = async (e)=>{
        e.preventDefault();

        const formData = new FormData();

        formData.append("course_id",id);
        formData.append("title",title);
        formData.append("description",description);
        formData.append("type",type);
        formData.append("order",order);

        if(video){
            formData.append("video_url",video);
        }

        if(pdf){
            formData.append("pdf_path",pdf);
        }

        try{
            await api.post("/lessons", formData,{
                headers:{
                "Content-Type":"multipart/form-data"
                }
            });        

            alert("Lesson Created");
             navigate("/instructor/dashboard");

        }catch(error){
            console.log(error);
        }



    };

    return(

    <div className="form-container">

        <h1>Create Lesson</h1>
        {course && (
            <div>
                <h3>{course.title}</h3>
            </div>
        )}


        <form onSubmit={createLesson}>

            <label>Lesson Title</label>
            <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} required />

            <label>Description</label>
            <textarea value={description} onChange={(e)=>setDescription(e.target.value)} />

            <label>Lesson Type</label>
            <select value={type} onChange={(e)=>setType(e.target.value)}>
                <option value="video">Video</option>
                <option value="pdf">PDF</option>
            </select>


            {type === "video" && (

            <>
            <label>Upload Video</label>
            <input type="file" accept="video/*" onChange={(e)=>setVideo(e.target.files[0])} />
            </>

            )}

            {type === "pdf" && (

            <>
            <label>Upload PDF</label>
            <input type="file" accept=".pdf" onChange={(e)=>setPdf(e.target.files[0])} />
            </>

            )}

            <label>Lesson Order</label>
            <input type="number" value={order} onChange={(e)=>setOrder(e.target.value)} required />

            <button type="submit">Create Lesson</button>

        </form>

    </div>

    )

}

export default LessonCreate;