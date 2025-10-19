import '@fortawesome/fontawesome-free/css/all.min.css';
import axios from 'axios';
import { useEffect, useState } from 'react';

function Home() {

    const [content, setContent]= useState('')
    const [messages, setMessages] = useState([]);
     const [loading, setLoading] = useState(false);
    useEffect(()=> {
        const fetchChat=async()=> {
            const res= await axios.get(`${import.meta.env.VITE_API_URL}chatbot/getchat`, {withCredentials:true}) 
            if (res.data.status) {
                setMessages(res.data.message)
            }
        }
        fetchChat()
    },[])
    
    const handleSent= async(content)=> {
        setLoading(true);
        try {
            const res= await axios.post(`${import.meta.env.VITE_API_URL}chatbot/chat`,{content} ,{withCredentials:true})
            if(res.data) {
                const reply = res.data; 
                setMessages(prev=> [
                    ...prev,
                    { role: "user", content },
                    reply
                ])
                
                setTimeout(() => {
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }, 100);
                setContent('')
            }
        }catch(error){
            setMessages(prev=> [
                    ...prev,
                    { role: "user", content },
                    { role: "assistant", content:"i'm stupid" },
                ])
            setContent('')
        }
        finally {
            setLoading(false); 
        }
    }

    return (   
        <div className="pt-[130px] min-h-screen overflow-hidden">
            <div className='sm:px-6 lg:px-8 justify-center items-center mb-24'>           
                <div className='flex justify-center'>
                    <div className='w-[800px] px-4 '>
                        {messages.map((item, idx) => (
                            <div key={idx} className={`fade-in flex flex-col ${item.role === 'assistant' ?'items-start': 'items-end'} `}
                            >
                                <div className={`
                                    ${item.role === 'assistant'
                                    ?'mt-7 mr-auto text-white' 
                                    :' mt-11 bg-gradient-to-r from-purple-600 to-pink-600 ml-auto text-white'} p-3 rounded-2xl max-w gap-2.5`}
                                >
                                    {item.content}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className=" fixed bottom-0 w-full bg-gray-800 pb-8">                  
                <div className="flex items-center justify-center">
                    {loading && (
                    <div className="text-center mt-2 text-sm text-gray-400 animate-pulse">
                        Dợi xíu đang load mày hối là tau block à...
                    </div>
                )} 
                   <div className="relative w-[800px]">
                        <input
                            value={content}
                            onChange={e=> setContent(e.target.value)}
                            type="text"
                            id="message-input"
                            placeholder="Nhập tin nhắn của bạn..."
                            className="
                            w-full px-4 py-3 pr-14 bg-gray-900 border border-gray-700 rounded-full 
                            shadow-md focus:shadow-lg focus:shadow-blue-500/20 
                            focus:outline-none focus:ring-2 focus:ring-blue-500 
                            transition-all duration-300 text-white
                            "
                        />
                        <button
                            onClick={()=>handleSent(content)}
                            className="
                            absolute right-3 top-1/2 -translate-y-1/2 
                            text-white 
                            rounded-full px-3 py-2 transition-all duration-300
                            flex items-center justify-center
                            "
                        >
                            <i className="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>                  
            </div>
           <div className='fixed bottom-0 flex justify-center items-center w-full truncate  overflow-hidden text-ellipsis '>
                <p className='truncate'> chào mừng đến với chatbot siêu cấp vippro </p>  
           </div>
        </div>
    );
}

export default Home;