import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import '../App.css';
function Register(){

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [confirmPassword,setConfirmPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(password !== confirmPassword){
        alert("Passwords do not match");
        return;
        }

        const data = {
        name,
        email,
        password,
        role: "student"
        };

        const user = await register(data);

        if(user){
        navigate("/student/dashboard");
        }

    };

    return(

        <div className="form-container">

            <h2>Student Register</h2>

            <form onSubmit={handleSubmit}>

                <label>Name : </label>
                <input type="text" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} required/>


                <label>Email : </label>
                <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>

                <label>Password : </label>
                <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>

                <label>Confirm Password : </label>
                <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}vrequired/>


                <button  className="button"  type="submit">Register</button>
            </form>

        </div>

    )

}

export default Register;