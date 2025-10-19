import { useState,useContext } from "react";
import { AuthContext } from "@/AuthContext";
import { UserIcon } from '@heroicons/react/24/solid'

function Header() { 
    const {user, Logout}= useContext(AuthContext)
    const [ isOpen ,setIsOpen]= useState(false)
    const handleLogout = async (e) => {
        e.preventDefault();
        await Logout();
    };
    return ( 
        <div className="fixed gradient-bg left-0 right-0 top-0 z-50 text-white py-6 px-4 shadow-lg">     
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="hidden sm:flex w-12 h-12 bg-white/20 rounded-full  items-center justify-center">
                            <i className="fa-solid fa-brain"></i>
                        </div>
                        <div className=" truncate  overflow-hidden text-ellipsis ">
                            <h1 className="text-2xl font-bold truncate  ">ChatBot Version 1</h1>
                            <p className="text-sm opacity-90 truncate animate-marquee ">Trợ lý ảo thông minh siêu cấp vũ trụ vippro</p>
                        </div>
                    </div>

                    <button
                        onClick={()=>  setIsOpen(!isOpen)}
                        className="md:hidden text-gray-700 dark:text-white focus:outline-none flex justify-center items-center"            
                        aria-label="Toggle menu"
                    >
                        <i className={`bx bx-menu text-3xl`}></i>
                    </button>

                    {user ? (
                        <div className="hidden md:flex items-center space-x-4">
                            <div className="flex items-center bg-gray-800/60 rounded-full hover:bg-gray-700/80 transition">
                                <img
                                referrerPolicy="no-referrer"
                                src={user?.user_avata}
                                alt="User Avatar"
                                className="w-11 h-11 rounded-full border border-gray-600 object-cover"
                                />
                            </div>
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white text-sm font-semibold shadow-md hover:shadow-red-500/30 transition-all duration-200"
                            >
                                Đăng xuất
                            </button>
                        </div>
                     ):(
                    <div  className="hidden md:flex ">
                        <div className="flex items-center space-x-4">
                            <a href="/login" className="px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 transition text-sm font-medium">
                                Đăng nhập
                            </a>
                        </div>
                    </div>
                    )}
                    <div
                        className={`
                            fixed top-0 right-0 h-full bg-white
                          dark:bg-gray-800 shadow-xl transform transition-transform duration-300 
                            ease-in-out md:hidden ${isOpen ? "translate-x-0" : "translate-x-full"
                            }`}
                    >
                        <div className="flex flex-col h-full">
                            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                                <span className="text-pink-500 font-semibold text-lg tracking-wide">
                                    Menu
                                </span>
                                <button
                                    className="text-gray-600 hover:text-pink-500 focus:outline-none transition flex items-center "
                                    onClick={()=>  setIsOpen(!isOpen)}
                                    aria-label="Close menu"
                                >
                                    <i className="bx bx-x text-2xl"></i>
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto py-6">
                                <ul className="flex flex-col gap-2 px-6">
                                    {user===false&& (
                                        <li>
                                            hello
                                        </li>
                                    )}
                                </ul>
                            </div>
                            <div className="p-4 border-t border-pink-100 text-center text-sm text-gray-500">
                                <p>💗 Với bạn, mỗi chi tiêu là một kỷ niệm 💗</p>
                            </div>
                        </div>
                    </div>                                                      
                </div>
            </div>
        </div>
);
}

export default Header;