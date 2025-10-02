import React from "react";
import HeroImage from "/images/IMG_9590.jpg"

const Hero = () => {
    return (
        <div className="bg-black text-white text=center py-16">
            <img src={HeroImage} alt="" 
            className="mx-auto mb-8 w-48 h-48 rounded-full object-cover transform transition-transform duration-300 hoverscale-105:"/>
            <h1 className="text-4x1 font-bold">
                I'm {" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r- from-green-400 to-blue=500">GIDEON NDORO</span>
                Full-Stack Developer
            </h1>
            <p1 className="mt-4 text-lg text-gray-300">
                I specialized in building modern and responsive web applications
            </p1>
            <div className="mt-8 space-x-4">
                <button
                className="bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full">Contact with me</button>
                <button
                className="bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full">Resume</button>
            </div>
        </div>
    )
}
export default Hero