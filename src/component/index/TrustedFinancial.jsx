import React from 'react';
import people from "../assets/images/pp.png";

export default function TrustedFinancial() {
    return (
        <>
            <section className='trusted_financial rounded-lg'>
                <div className='max-w-90vw h-fit px-[4%] grid lg:grid-cols-2 sm:grid-cols-1 gap-8 rounded-lg p-8 bg-gradient-to-r from-black to-[#06069a] opacity-70'>
                    <div className="px-14">
                        <h1 className='text-white text-[2rem] font-[800] leading-[1.3] py-6'>Trusted <span className='text-[#D71E7E]'>Financial Partner</span> for the Workforce</h1>
                        <p className='text-[.8rem] text-[white] pt-4'>Fastest Exchange is the universal way for you to manage money internationally. It's made for the world. And it's built to save your money and time, so you can do more of the things you love.</p>
                        <button className='my-10 px-8 py-[8px] bg-gradient-to-r from-black to-[#06069a] opacity-70 text-[.6rem] text-[#2AD5FF] border border-1 border-[var(--primary-color)] rounded-md hover:bg-[#05295c] transition duration-200'>Get Started</button>
                    </div>


                    <div className="hidden md:block">
                       <img src={people} alt="picture of people" className='w-[350px]' />
                    </div>
                </div>
            </section>
        </>
    )
}
