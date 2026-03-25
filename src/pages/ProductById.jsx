import React, { useState } from 'react'
import { useParams } from 'react-router';
import image from '../assets/html.png'
import image1 from '../assets/js.png'
import image2 from '../assets/react.png'
import image3 from '../assets/figma.png'
import image4 from '../assets/cpp.png'
import image5 from '../assets/python.png'
import image6 from '../assets/logo-softclub.svg'
import { Button } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DateRangeIcon from '@mui/icons-material/DateRange';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';
import BadgeIcon from '@mui/icons-material/Badge';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
const ProductById = () => {
    const [products] = useState([
        {
            id: "1",
            img: image,
            name: "HTMl & CSS",
            about: "Learn the building of the web",
            date: "1 month",
            rating: "Frontend",
            bg: "#2B1D1D",
            bgcolor: "#E3522C"
        },
        {
            id: "2", img: image1,
            name: "JavaScript",
            about: "Master programming fundamentals with JavaScript",
            date: "2 month",
            rating: "Frontend",
            bg: "#2B2613",
            bgcolor: "#D4A32D"
        },
        {
            id: "3",
            img: image2,
            name: "React",
            about: "Build interactive UIs with the popular JavaScript library",
            date: "3 month",
            rating: "Frontend",
            bg: "#16242E",
            bgcolor: "#51A2B5"
        },
        {
            id: "4",
            img: image3,
            name: "Design",
            about: "Create beautiful, functional digital experiences",
            date: "4 month",
            rating: "Design",
            bg: "#1A241A",
            bgcolor: "#69B34C"
        },
        {
            id: "5",
            img: image4,
            name: "Basics of C++",
            about: "Start your programming journey with C++",
            date: "1 month",
            rating: "Backend",
            bg: "#182133",
            bgcolor: "#4A90E2"
        },
        {
            id: "6",
            img: image5,
            name: "Python",
            about: "Learn one of the most versatile programming languages",
            date: "4 month",
            rating: "Backend",
            bg: "#122424",
            bgcolor: "#4DB6AC"
        },

    ]);
    let { productId } = useParams()
    let product = products.find((e) => e.id == productId)
    return (
        <>
            <div className="w-full font-sans">
                <div className="bg-[#0077C1] text-white py-2 px-10 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#2d2d2d] rounded flex items-center justify-center p-1.5">
                            <img src="/py.png" alt="" />
                        </div>
                        <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center p-1">
                            <img src="/n.png" alt="" />
                        </div>
                        <div className="w-7 h-7 bg-white/10 rounded flex items-center justify-center p-1">
                            <img src="/c.png" alt="" />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="font-bold uppercase tracking-tight">4 «April» 17:00 free class</span>
                        <button className="bg-white text-black px-6 py-2 rounded-full font-bold">
                            More information
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        <img src="/git.png" alt="" className="w-5 h-5 opacity-80" />
                        <img src="/react.png" alt="" className="w-6 h-6 opacity-80" />
                        <div className="w-8 h-8 bg-[#2d2d2d] rounded flex items-center justify-center p-1.5">
                            <img src="/js.png" alt="" />
                        </div>
                    </div>
                </div>

                <div className="bg-white py-4 px-10 flex items-center justify-between border-b border-gray-100">
                    <div className="flex items-center gap-2 cursor-pointer">
                        <img src={image6} alt="SOFT CLUB" className="h-10" />
                    </div>

                    <nav className="flex gap-8 font-semibold text-gray-800">
                        <a href="#">Courses</a>
                        <a href="#">About</a>
                        <a href="#">Contact</a>
                        <a href="#">Insight</a>
                    </nav>

                    <div className="flex items-center gap-4">
                        <button className="text-[#0077C1]">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
                        </button>

                        <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-100">
                            <img src="/us.png" alt="" className="w-5 h-3" />
                            <span className="font-bold text-sm">En</span>
                        </div>

                        <button className="border-2 border-[#0077C1] text-[#0077C1] px-6 py-2 rounded-xl font-bold hover:bg-[#0077C1] hover:text-white transition-all">
                            Войти
                        </button>
                    </div>
                </div>
            </div>
            <div lang='flex flex-col gap:"10px" border border-[gray] bg-[black] w-[100px] h-[150px]' onClick={() => handlesubmit(e.id)}>
                <div className='w-[60%] m-auto mt-10'>
                    <p className='text-[60px] font-900 text-[#00a3e0] text-[48px]'>{product.name}</p>
                    <p className='mt-5'>{product.about}</p>
                    <Button sx={{ marginTop: "15px", padding: "10px", borderRadius: "30px" }} variant="contained">Ба курсхо кайд шавед <ArrowRightAltIcon /></Button>
                </div>
                <div className='w-[80%] m-auto flex flex-wrap gap-10 justify-center mt-20'>
                    <div className='px-10 py-3 w-fit rounded-[10px] flex justify-center items-center  shadow-2xl'>
                        <DateRangeIcon /> 5 Апрель
                    </div>
                    <div className='px-10 w-fit py-3 rounded-[10px] flex justify-center items-center  shadow-2xl'>
                        <AccessAlarmIcon /> 6 дарс дар як ҳафта
                    </div>
                    <div className='px-10 w-fit py-3 rounded-[10px] flex justify-center items-center  shadow-2xl'>
                        <MenuIcon /> 3 лоиҳаи портфолио
                    </div>
                    <div className='px-10 w-fit py-3 rounded-[10px] flex justify-center items-center  shadow-2xl'>
                        <EmojiPeopleIcon /> Гурӯҳ аз 10–12 нафар
                    </div>
                    <div className='px-10 w-fit py-3 rounded-[10px] flex justify-center items-center  shadow-2xl'>
                        <BadgeIcon /> 8 ҷой боқӣ мондааст
                    </div>
                    <div className='px-10 w-fit py-3 rounded-[10px] flex justify-center items-center  shadow-2xl'>
                        <MilitaryTechIcon /> Сертификат пас аз анҷом
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductById
