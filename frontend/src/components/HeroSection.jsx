import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';

const HeroSection = () => {
  const [query,setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchJobHandler=()=>{
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  }
  return (
    <div className='text-center'>
        <div className='flex flex-col gap-5 my-10'>
       <span className='mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#f83002] font-medium'>No.1 Job Hunt Website</span>
       <h1 className='text-5xl font-bold' > Your Career, <br/> Your Choice,Find Your <span className='text-[#6A38C2]'>Perfect Job</span></h1>
       <p className="text-gray-500 text-base leading-relaxed">
  Discover thousands of job opportunities from top companies.
  Find the perfect role that matches your skills, explore exciting
  career paths, and take the next step toward your dream career with us.
</p>
<div className='flex w-[40%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto'>
<input 
type="text"
placeholder="Find your dream jobs"
className="outline-none border-none w-full"
/>
<Button onClick={searchJobHandler} className="rounded-r-full bg-[#6A38C2]">
  <Search className="h-5 w-5"/>
</Button>
</div>
    </div>
 </div>
  )
}

export default HeroSection