import React from "react";  
import {asset} from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
  return (
    <div className='flex h-screen w-full bg-white overflow-hidden'>
      {/* Left Side - Content */}
      <div className='w-[55%] flex flex-col justify-center pl-[8%] pr-[4%] bg-white border-l-0 rounded-tr-[500px] rounded-br-[100px] shadow-[5px_0px_0px_#000609]'>
        
        {/* Logo and Main Heading Section */}
        <div className="flex items-start mb-8">
          <img src={asset.quantum_logo} alt="" className='w-32 h-32 -mt-7 mr-6' />
          <div>
            <h1 className='text-3xl font-bold text-[#282928] leading-tight mb-1'>
              Quantum Safe Messaging App
            </h1>
            <p className='text-lg text-[#6B46C1] font-normal mb-6'>
              Security that evolves with technology
            </p>
            
            {/* CTA Button */}
            <button 
              className='px-8 py-4 text-lg font-semibold rounded-full border-none outline-none transition-all duration-300 ease-in-out bg-gradient-to-r from-[#6B46C1] to-[#8B5CF6] text-white hover:from-[#5B21B6] hover:to-[#7C3AED] hover:shadow-lg hover:scale-105 transform'
              onClick={()=>navigate('/Login')}
            >
              Get Started →
            </button>
          </div>
        </div>
      </div>
      
      {/* Right Side - Image */}
      <div className='w-[45%] flex justify-center items-center'>
        <img src={asset.project} alt="" className='max-h-full h-auto mt-0' />
      </div>
    </div>
  )
}

export default Home