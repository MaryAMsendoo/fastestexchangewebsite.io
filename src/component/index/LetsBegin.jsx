import React from 'react';
import bg from "../assets/images/fastest-logo.png";
import laptop from "../assets/images/businessman-working-laptop 1.png";

export default function LetsBegin() {
    return (
        <section className='py-[4%] px-[8%]'>
            <div className='grid lg:grid-cols-2'>

                <div className='bg-[#002455]'>
                    <div className="">
                        <div className='absolute left-[32%]'>
                            <img src={bg} alt="lets image" className='w-[65%]' />
                        </div>
                        <h3 className='px-8 py-12 text-white font-[800] leading-[1.3] text-[2rem]'>Let's <br /><span className='relative text-[var(--second-primary-color)] lets_begin'>Begin</span></h3>
                        <div className='text-[.7rem] text-[#FFFFFF] px-8  py-8'>
                            <p className='pb-3'>Fastest aims to revolutionize the way we think about money transfers by making them instant, secure, and accessible to everyone, everywhere. </p>
                            <p className=''>With a strong focus on user experience and innovation, Fastest is poised to become a leader in the global money transfer industry.</p>
                            <button className='mt-10 px-8 py-[9px] bg-gradient-to-r from-black to-[#06069a] opacity-70 text-[.6rem] text-[#2AD5FF] border border-1 border-[var(--primary-color)] rounded-md hover:bg-gray-100 transition duration-200'>Get Started</button>
                        </div>

                    </div>
                </div>

                <div>
                    <img src={laptop} alt="laptop" className='w-[500px]' />
                </div>
            </div>

            <div>
                <h3 className=''>Get rates delivered to you in your inbox</h3>
            </div>
        </section>
    )
}
