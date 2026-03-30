import { useState,useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom"; 
import '../App.css';

function Login(){

    const {login} = useContext(AuthContext);
    const navigate = useNavigate();

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleSubmit = async (e) =>{

        e.preventDefault();

        const user = await login(email,password);

        if(!user) return;

        const role = user.role_id;


        if(role === 1){
        navigate("/admin/dashboard");
        }

        else if(role === 2){
        navigate("/instructor/dashboard");
        }

        else{
        navigate("/student/dashboard");
        }

    };

    return(

        <div  className="form-container">

            <h2>Login</h2>

            <form onSubmit={handleSubmit} >
                <label>Email : </label>
                <input type="email" onChange={(e)=>setEmail(e.target.value)}/>

                <label>password : </label>
                <input type="password" onChange={(e)=>setPassword(e.target.value)}/><br/><br/>

                <button className="button"  type="submit">Login</button>

            </form>

        </div>

    )

}

export default Login;