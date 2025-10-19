import { useState, useContext } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { AuthContext } from "@/AuthContext";


function Login() {

    const {Login}= useContext(AuthContext)
    const [showPassword, setShowPassword]= useState(false)
    const [error, setError]= useState('')
    const [formData, setFormData]=useState({
        email:'',
        password:'',
    })
    const validate=()=>{
        const newError={}
        if(!formData.email.trim()) {
            newError.email='Email is required.'
        }
        else if( !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newError.email='Invalid email format.'
        }
        if(!formData.password.trim()) {
            newError.password='Password is required.'
        }
        setError(newError)
        return Object.keys(newError).length === 0
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if(validate()) {
            await Login(formData.email, formData.password);
            
        }  
    };
    const handleClearError=(field)=> {
        setError(pre=>{ 
            const update={...pre}
            delete update[field]
            return update
            }
        )
    }
    return ( 
        <div className="min-h-screen overflow-hidden flex justify-center items-center dark:bg-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
               <form onSubmit={handleSubmit} className="bg-neutral-900 min-w-[450px] p-6 rounded-xl w-full max-w-sm space-y-5 border border-gray-800 shadow-xl">
                    <h2 className="text-xl font-semibold text-center text-gray-100">Đăng nhập</h2>
                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Email</label>
                        <div className={`flex items-center bg-black border border-gray-700 rounded-md px-3 py-2
                                        ${error.email?'border-red-500 focus:border-red-500 focus:ring-red-200'
                                        : 'hover:border-white focus-within:border-white transition-colors duration-200'}
                                    `}
                        >
                            <FiMail className="text-gray-400 mr-2" />
                            <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email:e.target.value})}
                            placeholder="Nhập email của bạn"
                            autoComplete="username"
                            onClick={()=>handleClearError('email')}
                            className="w-full bg-transparent focus:outline-none text-gray-100 placeholder-gray-500"
                            />
                        </div>
                        {error.email && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <i className="bx bx-error-circle" />
                                {error.email}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Mật khẩu</label>
                        <div className={`flex items-center bg-black border border-gray-700 rounded-md px-3 py-2
                                        ${error.password?'border-red-500 focus:border-red-500 focus:ring-red-200'
                                        :'hover:border-white focus-within:border-white transition-colors duration-200' }
                                      `}
                        >
                            <FiLock className="text-gray-400 mr-2" />
                            <input
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            placeholder="Nhập mật khẩu"
                            autoComplete="current-password"
                            onClick={()=>handleClearError('password')}
                            className="w-full bg-transparent focus:outline-none text-gray-100 placeholder-gray-500"
                            />
                            <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-gray-400 hover:text-gray-200 focus:outline-none"
                            >
                            {showPassword ? <FiEye />: <FiEyeOff /> }
                            </button>
                        </div>
                        {error.password && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <i className="bx bx-error-circle" />
                                {error.password}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-gray-200 to-gray-400 hover:from-gray-300 hover:to-gray-500 text-black py-2 rounded-md font-semibold transition"
                        >
                        Đăng nhập
                    </button>
                    <p className="text-sm text-center text-gray-500 mt-3">
                        Chưa có tài khoản? <a href="/register" className="text-gray-300 hover:underline cursor-pointer">Đăng ký ngay</a>
                    </p>
               </form>
            </div>
        </div>
    );
}
export default Login;