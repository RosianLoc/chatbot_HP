import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext=createContext()

function AuthProvider({children}) {
    const navigate=useNavigate()
    const [user, setUser]=useState(null)

    useEffect(()=> {
        const checkLogin=async()=> {
 
            const res=await axios.get(`${import.meta.env.VITE_API_URL}auth/checklogin`, { withCredentials: true })
            if(res.data) {
            setUser(res.data)
            }  
                    
        }
        checkLogin()
    },[])

    const Login=async(email, password)=> {
        try{
            const res= await axios.post(`${import.meta.env.VITE_API_URL}auth/login`,{email, password}, { withCredentials: true })
            if(res.data){
                setUser(res.data)
                navigate('/', {replace: true})
            }
        }catch(error) {
            alert(error.response?.data?.message)
        }
    }
    const LoginWithGG=()=> {
            window.location.href =`${import.meta.env.VITE_API_URL}auth/loginwithgg`   
    }

    const Logout= async()=> {
        try{
            const res= await axios.get(`${import.meta.env.VITE_API_URL}auth/logout`, { withCredentials: true })
            if(res.data.status) {
                setUser(null)
            }
        }catch(error) {
            alert(error.response?.data?.message)
        }
    }

    const Register=async(formData)=> {
        try{
            const res=await axios.post(`${import.meta.env.VITE_API_URL}auth/register`,formData,{ withCredentials: true })
                if(res.data.status) {
                    alert('đăng ký thành công')
                    navigate('/login', {replace: true})
                }
        }catch(error) {
            alert(error.response?.data?.message)
        }
    }
    return ( 
        <AuthContext.Provider value={{Login, user, Logout, Register, LoginWithGG }}>
            {children}
        </AuthContext.Provider>
     );
}
export default AuthProvider;