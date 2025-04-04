import React from 'react';
import farmer from "../assets/images/farmer.png";

export default function OurPromises() {
    return (
        <div>
            <section className='px-[8%] py-[6%] grid lg:grid-cols-12 gap-8'>
                <div className='lg:col-span-6 pt-4 px-12'>
                    <p className='flex color-[#002455] tracking-[0.3rem] uppercase text-[.7rem]'>About Us<span className='text-[var(--second-primary-color)] text-2xl leading-[.5] pl-3'>&#8594;</span></p>
                    <h3 className='md:pt-20 pt-10 text-[1.5rem] text-[#002455] font-[800] leading-[1.3]'>Our Promise</h3>
                    <div className='text-[.7rem] text-[#555D68] py-12 pr-8'>
                        <p>We promise to provide the fastest, simplest, and most
                            dependable money transfer experience. Our easy-to-use platform, competitive rates, and 24/7 customer
                            support ensure your hard-earned money reaches
                            family and friends abroad in seconds.
                        </p>
                        <p className='pt-4'>The digital revolution is here, and Fastest is at the center, supporting entrepreneurs and businesses
                            propelling the growth of the global internet economy.</p>
                    </div>
                </div>

                <div className='lg:col-span-6'>
                    <img src={farmer} alt="a farmer" className='w-[80%] m-[auto]' />
                </div>
            </section>

            <section className='px-[12%] py-[6%] grid lg:grid-cols-12 gap-8'>

                <div className='lg:col-span-6'>
                    <h3 className='md:pt-10 pt-5 text-[1.2rem] md:text-[1.5rem] text-[#002455] font-[800] leading-[1.3]'>We’ll Help You Make <br /> Your Money Go Further, <br /> <span className='text-[var(--second-primary-color)]'>So You Can Too.</span></h3>
                </div>

                <div className='lg:col-span-6 pt-4 '>
                    <p className='flex color-[#002455] tracking-[0.3rem] uppercase text-[.6rem] md:text-[.7rem]'>About Us<span className='text-[var(--second-primary-color)] text-2xl leading-[.5] pl-3'>&#8594;</span></p>
                    <div className='flex gap-6 text-[.8rem] text-[#555D68] py-12 '>
                        <p>We serve both individuals and businesses seeking a better solution for sending and receiving funds globally.
                        </p>
                        <p className=''>Whether you need to pay international bills, receive payments from overseas clients, or send money to loved ones - Fastest meets your needs.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
