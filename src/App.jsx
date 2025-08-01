import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import './global.css' 


function NavBar() {
      return (
            <nav className="w-full px-4 py-4 flex justify-between items-center bg-white shadow rounded-xl max-w-6xl mx-auto mt-4">
              <div className="text-2xl font-bold text-gray-800">hh.</div>
              <div className="space-x-2 hidden sm:flex">
                <button className="px-4 py-2 rounded-2xl text-gray-800 hover:bg-gray-100">Log in</button>
                <button className="px-4 py-2 rounded-2xl text-white bg-black">Sign up</button>
              </div>
            </nav>
  );
}

function HeroSection() {
  return (
    <section className="w-full px-4 py-8 flex justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-6xl w-full flex flex-col lg:flex-row items-center gap-10">
        
       
        <div className="flex-1 text-center lg:text-right">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Stay <br className="hidden sm:block" />
            Informed,<br className="hidden sm:block" />
            Stay Inspired
          </h1>
          <p className="text-gray-600 text-base mt-2 max-w-sm mx-auto lg:mx-0">
            Discover a World of Knowledge at Your Fingertips. Your Daily Dose of Inspiration and Information.
          </p>
        </div>

      
        <div className="flex-1 flex justify-center">
          <img
            src="public/images/cat.jpg"
            alt="Author with cat"
            className="w-64 h-80 object-cover rounded-xl shadow-md"
          />
        </div>

        
        <div className="flex-1 text-center lg:text-left text-gray-700 text-sm max-w-sm">
          <p className="text-xs text-gray-400 mb-1">-Author</p>
          <p className="font-semibold text-lg">Thompson P.</p>
          <p className="mt-2">
            I am a pet enthusiast and freelance writer who specializes in animal behavior and care. With a deep love for cats, I enjoy sharing insights on feline companionship and wellness.
          </p>
          <p className="mt-2">
            When I'm not writing, I spend time volunteering at my local animal shelter, helping cats find loving homes.
          </p>
        </div>
      </div>
    </section>
  );
}


function App() {
  const [count, setCount] = useState(0);
  return (
    <>
<div className="bg-white min-h-screen font-sans">
      <NavBar />
    <HeroSection />
    </div>
    </>
  );
}

export default App;
