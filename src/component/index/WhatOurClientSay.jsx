import React from 'react';
import vectorimg from "../assets/images/Vector1.png";
import profile from "../assets/images/profile.png";

export default function WhatOurClientSay() {
    return (
        <>
            <div className='px-[10%] py-[6%] grid lg:grid-cols-12 gap-8'>

                <div className='lg:col-span-5 px-12'>
                    <p className='flex color-[#002455] tracking-[0.3rem] uppercase text-[.7rem]'>WHY FASTEST?<span className='text-[var(--second-primary-color)] text-2xl leading-[.5] pl-3'>&#8594;</span></p>
                    <h3 className='pt-6 text-[1.5rem] font-[800] leading-[1.3]'>What our <br /><span className='relative text-[var(--second-primary-color)] client'>Clients</span> say</h3>
                    <p className='text-[.7rem] text-[#555D68] py-12'>Here's what some of our clients have to say about their experience using Fastest</p>
                </div>


                <div className="lg:col-span-7 px-12 ">
                    <div className='grid lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 gap-8'>
                    <div className='shadow-lg rounded-sm pt-6 bg-[#FAFAFA]'>
                            <div className='px-8'>
                            <img src={vectorimg} alt="vector image" className='w-[20px]' />
                            <p className='text-[.7rem] text-[#555D68] py-10'>I've been a client of Fastest for several years now, and I couldn't be happier with the level of professionalism and expertise they provide. </p>
                            </div>
                            <p className='flex text-[.7rem] text-[#555D68] bg-white p-2'><span className='flex items-center justify-center w-[25px] h-[25px] rounded-full bg-gray-100 mx-4'><img src={profile} alt="icon" className='w-[15px]'/></span><span className='leading-[1.7]'>Sarah L</span></p>
                        </div>

                        <div className='shadow-lg rounded-sm pt-6 bg-[#FAFAFA]'>
                            <div className='px-8'>
                            <img src={vectorimg} alt="vector image" className='w-[20px]' />
                            <p className='text-[.7rem] text-[#555D68] py-10'>I've been a client of Fastest for several years now, and I couldn't be happier with the level of professionalism and expertise they provide. </p>
                            </div>
                            <p className='flex text-[.7rem] text-[#555D68] bg-white p-2'><span className='flex items-center justify-center w-[25px] h-[25px] rounded-full bg-gray-100 mx-4'><img src={profile} alt="icon" className='w-[15px]'/></span><span className='leading-[1.7]'>Sarah L</span></p>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}
