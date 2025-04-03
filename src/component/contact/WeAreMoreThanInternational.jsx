import React from 'react';
import bglogo from "../assets/images/fastest-logo.png";
import mapIcon from "../assets/images/typcn_location.png";
import mailIcon from "../assets/images/fluent_mail-20-filled.png";
import callIcon from "../assets/images/material-symbols_call-sharp.png";



export default function WeAreMoreThanInternational() {
    return (
        <div className='relative flex justify-center items-center py-[6%] px-[8%]'>
            <div>
                <div>
                    {/* <div className='absolute top-[50%] right-[%] -z-20'>
                        <img src={bglogo} alt="logo" className='w-[50%]' />
                    </div> */}
                    <div>
                        <h2 className='px-6 text-[1rem] text-center font-extrabold leading-none text-[var(--primary-color)]'>We're more than an International <br />
                            <span className='relative text-[var(--second-primary-color)] '>Exchange Platform</span></h2>
                    </div>

                    {/* contact info */}
                    <div className="flex flex-col sm:flex-row gap-10 pt-[10%] text-[#555D68] text-[.5rem] items-center">

                        <div className="flex bg-white gap-4 px-4 py-3 shadow-lg rounded-full w-full sm:w-auto items-center">
                            <div className='flex px-2 gap-4'>
                                <img className='w-[20px] h-[20px]' src={mapIcon} alt="nigerian logo" />
                                <p>No. 90 George Akume Way <br />Makurdi, Benue, Nigeria</p>
                            </div>
                        </div>

                        <div className="flex bg-white gap-4 px-4 py-3 shadow-lg rounded-full w-full sm:w-auto items-center">
                            <div className='flex px-2 gap-4'>
                                <img className='w-[20px] h-[20px]' src={mailIcon} alt="nigerian logo" />
                                <p>hello@fastest.exchange <br />info@fastest.exchange</p>
                            </div>
                        </div>

                        <div className="flex bg-white gap-4 px-4 py-3 shadow-lg rounded-full w-full sm:w-auto items-center">
                            <div className='flex px-2 gap-4'>
                                <img className='w-[20px] h-[20px]' src={callIcon} alt="nigerian logo" />
                                <div>
                                    <p>+256 780 433 930</p>
                                    <p>+234 708 849 4910</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
