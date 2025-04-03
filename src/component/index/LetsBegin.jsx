import React from 'react';
import bglogo from "../assets/images/fastest-logo.png";
import laptop from "../assets/images/businessman-working-laptop 1.png";
import arrowup from "../assets/images/p_arrow-rt.png";

export default function LetsBegin() {
    return (
        <>
            <section className='py-[4%] px-[8%]'>
                <div className='grid lg:grid-cols-2'>

                    <div className='bg-[#002455]'>
                        <div className="">
                            <div className='absolute left-[32%]'>
                                <img src={bglogo} alt="logo" className='w-[65%]' />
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
            </section>

            <section className='mb-[6%]'>
                <div className='py-16'>
                    <h3 className='w-full text-[#002455] text-center text-[1.2rem] font-[700] leading-[1]'>Get rates delivered to you in your <span className='relative text-[var(--second-primary-color)] box'>inbox</span></h3>
                </div>

                <div className='md:w-[20%] w-[50%] m-[auto] mb-4 border-b-[1px] border-[var(--primary-color)]'>
                    <p className='flex justify-between text-[#70798D] text-center text-[.7rem] leading-[2] pl-4'> <span className=''>Email</span><i class="flex justify-center items-center ml-6 h-[20px] w-[20px] rounded-full bg-[var(--primary-color)]"><img src={arrowup} alt="arrow" /></i></p>
                </div>
            </section>
        </>
    )
}
