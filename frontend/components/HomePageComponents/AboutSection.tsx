import React from "react";
import Image from "next/image";
const AboutSection = () => {
    return (
        <>
            <div className="grid grid-cols-1 px-5 py-5 md:grid-cols-2 lg:grid-cols-2 gap-4 md:px-20 md:py-10 lg:px:20 lg:py-10">
                <div className="my-auto">
                    <h2 className="text-3xl font-bold">
                        About ZeeHorizon School
                    </h2>
                    <p className="py-5">
                        ZeeHorizon School in London is a progressive international school dedicated to holistic education, blending strong academic standards with character development and global awareness. The school offers a supportive, diverse learning environment where students are encouraged to think critically, innovate, and excel across academics, arts, and extracurricular activities. With a focus on individual growth and future readiness, ZeeHorizon prepares students for success in an interconnected world.
                    </p>
                    <button className="bg-white text-black px-16 py-2 rounded-3xl hover:animate-pulse">Read More</button>
                </div>
                <div>
                    <Image 
                    src='/assets/homeimages/aboutimage.jpg'
                    alt="ZeeHorizon About"
                    width={450}
                    height={450}
                    className="object-cover rounded-2xl flex "
                    />
                </div>
            </div>
        </>
    );
}
export default AboutSection