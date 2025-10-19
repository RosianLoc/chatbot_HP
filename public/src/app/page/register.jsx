import { useState, useContext } from "react";
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiPhone } from "react-icons/fi";
import { FaFacebook, FaGoogle } from "react-icons/fa";
import { AuthContext } from "@/AuthContext";


function Register() {
    const { Register, LoginWithGG }= useContext(AuthContext)
    const [showPassword, setShowPassword]= useState(false)
    const [showRePassword, setShowRePassword]= useState(false)
    const [error, setError]= useState({})
    const [agree, setAgree]= useState(false)
    const [formData, setFormData]= useState({
        name:'',
        email:'',
        phone:'',
        password:'',
        repassword:''
    })
    const validate=()=> {
        const newError={}
        if(!formData.name.trim()) {
            newError.name='Name is required.'
        }
        if(!formData.email.trim()) {
            newError.email='Email is required.'
        }
        else if( !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newError.email='Invalid email format.'
        }
        if(!formData.phone) {
            newError.phone='Phone is required.'
        }
        else if(!/^\d{10}$/.test(formData.phone)) {
            newError.phone='Phone number must be exactly 10 digits.'
        }
        if(!formData.password.trim()) {
            newError.password='Password is required.'
        }
        else if(!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(formData.password)) {
            newError.password="Invalid password format! Password must contain letters, numbers, and special characters."
        }
        if(!formData.repassword.trim()) {
            newError.repassword='Repassword is required.'
        }
        else if(formData.repassword !== formData.password) {
            newError.repassword='Passwords do not match.'
        }
        if(!agree) {
            newError.agree='You must agree to terms.'
        }
        setError(newError)
        return Object.keys(newError).length ===0
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if(validate()&& agree) {
            const newData={...formData,avata: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=1f2937&color=fff&size=48`}
            await Register(newData);
        }  
    };
    const Logingg = (e) => {
        e.preventDefault();
        LoginWithGG();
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
               <form onSubmit={handleSubmit} className=" min-w-[450px] bg-neutral-900 p-6 rounded-xl space-y-5 border border-gray-800 shadow-xl">
                    <h2 className="text-xl font-semibold text-center text-gray-100">Đăng ký</h2>
                    <div>
                        <label className="block text-gray-400 text-sm mb-1">name</label>
                        <div className={`flex items-center bg-black border border-gray-700 rounded-md px-3 py-2
                                        ${error.name ?'border-red-500 focus:border-red-500 focus:ring-red-200'
                                        :'hover:border-white focus-within:border-white transition-colors duration-200'}
                                        `}>
                            <FiUser className="text-gray-400 mr-2" />
                            <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name:e.target.value})}
                            placeholder="Nhập name"
                            autoComplete="name"
                            onClick={()=>handleClearError('name')}
                            className="w-full bg-transparent focus:outline-none text-gray-100 placeholder-gray-500"
                            />
                        </div>
                        {error.name && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <i className="bx bx-error-circle" />
                                {error.email}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Email</label>
                        <div className={`flex items-center bg-black border border-gray-700 rounded-md px-3 py-2
                                        ${error.email ?'border-red-500 focus:border-red-500 focus:ring-red-200'
                                        :'hover:border-white focus-within:border-white transition-colors duration-200'}
                                    `}>
                            <FiMail className="text-gray-400 mr-2" />
                            <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email:e.target.value})}
                            placeholder="Nhập email của bạn"
                            autoComplete="email"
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
                        <label className="block text-gray-400 text-sm mb-1">Số điện thoại</label>
                        <div className={`flex items-center bg-black border border-gray-700 rounded-md px-3 py-2
                                        ${error.phone ?'border-red-500 focus:border-red-500 focus:ring-red-200'
                                        :'hover:border-white focus-within:border-white transition-colors duration-200'}
                                    `}>
                            <FiPhone className="text-gray-400 mr-2" />
                            <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone:e.target.value})}
                            placeholder="Nhập số điện thoại"
                            autoComplete="phone"
                            onClick={()=>handleClearError('phone')}
                            className="w-full bg-transparent focus:outline-none text-gray-100 placeholder-gray-500"
                            />
                        </div>
                        {error.phone && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <i className="bx bx-error-circle" />
                                {error.phone}
                            </p>
                        )}
                    </div>      
                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Mật khẩu</label>
                        <div className={`flex items-center bg-black border border-gray-700 rounded-md px-3 py-2
                                        ${error.password ?'border-red-500 focus:border-red-500 focus:ring-red-200'
                                        :'hover:border-white focus-within:border-white transition-colors duration-200'}
                                    `}>
                            <FiLock className="text-gray-400 mr-2" />
                            <input
                                type={showPassword ? "text" : "password"}
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password:e.target.value})}
                                placeholder="Nhập mật khẩu"
                                autoComplete="password"
                                onClick={()=>handleClearError('password')}
                                className="w-full bg-transparent focus:outline-none text-gray-100 placeholder-gray-500"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-gray-400 hover:text-gray-200 focus:outline-none"
                            >
                            {showPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                        </div>
                        {error.password && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <i className="bx bx-error-circle" />
                                {error.password}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Nhập lại mật khẩu</label>
                        <div className={`flex items-center bg-black border border-gray-700 rounded-md px-3 py-2
                                        ${error.repassword?'border-red-500 focus:border-red-500 focus:ring-red-200'
                                        : 'hover:border-white focus-within:border-white transition-colors duration-200'}
                                    `}>
                            <FiLock className="text-gray-400 mr-2" />
                            <input
                                type={showRePassword ? "text" : "password"}
                                value={formData.repassword}
                                onChange={(e) => setFormData({...formData, repassword:e.target.value})}
                                placeholder="Nhập lại mật khẩu"
                                autoComplete="repassword"
                                onClick={()=>handleClearError('repassword')}
                                className="w-full bg-transparent focus:outline-none text-gray-100 placeholder-gray-500"
                            />
                            <button
                                type="button"
                                onClick={() => setShowRePassword(!showRePassword)}
                                className="text-gray-400 hover:text-gray-200 focus:outline-none"
                            >
                            {showRePassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                        </div>
                        {error.repassword && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <i className="bx bx-error-circle" />
                                {error.repassword}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <input
                            type="checkbox"
                            checked={agree}
                            onClick={()=>handleClearError('agree')}
                            onChange={(e) => setAgree(e.target.checked)}
                            className="accent-gray-400 w-4 h-4"
                        />
                        <label >
                            Tôi đồng ý với
                            <span className="text-gray-200 hover:underline cursor-pointer ml-1">
                            điều khoản sử dụng
                            </span>
                        </label>                       
                    </div> 
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-gray-200 to-gray-400 hover:from-gray-300 hover:to-gray-500 text-black py-2 rounded-md font-semibold transition"
                        >
                        Đăng kí
                    </button>
                    {error.agree && (
                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                <i className="bx bx-error-circle" />
                                {error.agree}
                            </p>
                    )}
                    <div className="flex items-center justify-center space-x-4 mt-4">
                        <button
                        onClick={Logingg}
                            type="button"
                            className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-black hover:shadow-[0_0_10px_#aaa] transition"
                        >
                            <FaGoogle className="text-xl text-red-500" />
                        </button>
                        <button
                            type="button"
                            className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-600 text-white hover:shadow-[0_0_10px_#3b82f6] transition"
                        >
                            <FaFacebook className="text-xl" />
                        </button>
                    </div>

                    <p className="text-sm text-center text-gray-500 mt-3">
                        Bạn đã có tài khoản? <a href='/login' className="text-gray-300 hover:underline cursor-pointer">Đăng nhập ngay</a>
                    </p>
               </form>
            </div>
        </div>
    );
}
export default Register;