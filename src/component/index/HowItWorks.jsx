import React from 'react';
import globe from "../assets/images/globe.png";
import line from "../assets/images/dotline.png";

export default function HowItWorks() {
    return (
        <section className="px-[10%] py-[6%]">
            <header className="flex items-center justify-center gap-3">
                <img src={globe} alt="globe-icon" className="globe-icon w-[25px] h-[25px]" />
                <h2 className="uppercase text-[.7rem] font-normal text-[#7B8695] text-center">
                    Our expertise has garnered the trust of multiple businesses and individuals across the globe
                </h2>
                <div>
                </div>
            </header>
            <h3 className='text-center text-[1.3rem] font-bold text-[var(--primary-color)] leading-[6]'>How it works</h3>
            <div className='grid lg:grid-cols-5 md:grid-cols-1 sm:grid-cols-1 justify-center gap-3'>
                <div className="text-center flex flex-col justify-center items-center gap-[5px] px-[20px] py-[10px]">
                    <div className='point w-[25px] h-[25px] text-sm rounded-full bg-[var(--primary-color)] leading-[1.68] text-[var(--second-primary-color)]'>1</div>
                    <h4 className='text-[0.9375rem3] text-[var(--primary-color)] font-[800]'>Register</h4>
                    <p  className='text-[#555D68] text-[0.9rem] leading-[1.4] w-[400] p-2'>Register yourself as a
                        Fastest user</p>
                </div>
                <div className='flex flex-col items-center pt-10 pb-10'>
                    <img src={line} alt="" className='w-auto h-auto' />
                </div>
                <div className="text-center flex flex-col justify-center items-center gap-[5px] px-[20px] py-[10px]">
                    <div className='w-[25px] h-[25px] text-sm rounded-full bg-[var(--primary-color)] leading-[1.68] text-[var(--second-primary-color)]'>2</div>
                    <h4 className='text-[0.8rem3] text-[var(--primary-color)] font-[800]'>Verify your Identity</h4>
                    <p  className='text-[#555D68] text-[0.9rem] leading-[1.4] w-[400] p-2'>Our process is simple and easy</p>
                </div>
                <div className='flex flex-col items-center pt-10 pb-10'>
                    <img src={line} alt="" className='w-auto h-auto' />
                </div>
                <div className="text-center flex flex-col justify-center items-center gap-[5px] px-[20px] py-[10px]">
                    <div className='w-[25px] h-[25px] text-sm rounded-full bg-[var(--primary-color)] leading-[1.68] text-[var(--second-primary-color)]'>3</div>
                    <h4 className='text-[0.9375rem3] text-[var(--primary-color)] font-[800]'>Success</h4>
                    <p className='text-[#555D68] text-[0.9rem] leading-[1.4] w-[400] p-2'>You can use Fastest and all its facilities</p>
                </div>

            </div>
        </section>

    )
}
