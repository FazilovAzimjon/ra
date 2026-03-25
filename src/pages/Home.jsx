import React, { useState } from 'react'
import { useNavigate } from 'react-router';
import image from '../assets/html.png'
import image1 from '../assets/js.png'
import image2 from '../assets/react.png'
import image3 from '../assets/figma.png'
import image4 from '../assets/cpp.png'
import image5 from '../assets/python.png'
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
const Home = () => {
    const [value, setValue] = React.useState(0);
    const navigate = useNavigate();

    const handleChange = (newValue) => {
        setValue(newValue);
    };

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


    let categories = ["All", "Frontend", "Backend", "Mobile", "Kids", "Olympiad", "Design"];


    const filteredProducts = value === 0
        ? products
        : products.filter(item => item.rating === categories[value])

    return (
        <div className='bg-[#0c0c1b] min-h-screen pt-10 pb-20'>
            <p className='text-[40px] font-bold text-center text-white'>Academy Courses</p>
            <p className='text-gray-400 mt-2 w-[630px] m-auto text-center'>
                Choose your learning path and build skills in Frontend, Backend, Mobile development, or start with our Kids program
            </p>

            <Box sx={{ width: '100%', mt: 4, display: 'flex', justifyContent: 'center' }}>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    variant="scrollable"
                    scrollButtons="auto"
                    TabIndicatorProps={{ style: { display: 'none' } }}
                    sx={{
                        '& .MuiTabs-flexContainer': { gap: '10px' },
                        minHeight: 'auto'
                    }}
                >
                    {categories.map((label, index) => (
                        <Tab
                            key={label}
                            label={label}
                            sx={{
                                textTransform: 'none',
                                color: 'white',
                                borderRadius: '25px',
                                minHeight: '40px',
                                px: 4,
                                backgroundColor: value === index ? 'white' : 'rgba(255, 255, 255, 0.05)',
                                '&.Mui-selected': {
                                    color: 'black',
                                    backgroundColor: 'white',
                                },
                                '&:hover': {
                                    backgroundColor: value === index ? 'white' : 'rgba(255, 255, 255, 0.1)',
                                }
                            }}
                        />
                    ))}
                </Tabs>
            </Box>

            <div className='flex gap-10 w-[85%] mt-12 m-auto justify-center flex-wrap'>
                {filteredProducts.map((e) => (
                    <div
                        key={e.id}
                        style={{ background: e.bg }}
                        className='relative flex p-7 flex-col border border-gray-800 w-[380px] h-[300px] rounded-[24px] cursor-pointer hover:scale-[1.02] transition-transform'
                        onClick={() => navigate(`/product/${e.id}`)}
                    >
                        <div className='flex justify-between items-start'>
                            <p className='text-[30px] font-bold text-white leading-tight'>{e.name}</p>
                            <img className='w-[60px]' src={e.img} alt="" />
                        </div>

                        <p className='mt-4 text-gray-400 text-[16px]'>{e.about}</p>

                        <div className='mt-auto flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
                                <div
                                    style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: e.bgcolor, border: `1px solid ${e.bgcolor}` }}
                                    className='px-4 py-1 rounded-full text-sm font-medium flex items-center gap-2'
                                >
                                    <AccessAlarmIcon/> {e.date}
                                </div>
                                <span className='text-gray-500 text-sm'>{e.rating}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;