import { createContext, useState } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user,setUser] = useState(null);

    const login = async (email,password) => {

const res = await api.post("/login",{
email,
password
});

localStorage.setItem("token",res.data.token);

setUser(res.data.user);

return res.data.user;   // IMPORTANT
};

    const register = async (data) => {

        const res = await api.post("/register",data);

        localStorage.setItem("token",res.data.token);
        setUser(res.data.user);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return(
        <AuthContext.Provider value={{user,login,register,logout}}>
            {children}
        </AuthContext.Provider>
    )
}