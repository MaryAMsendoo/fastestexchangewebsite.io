import React from 'react';
import arrow from "../assets/images/arrowupdown.png";
import arrowup from "../assets/images/p_arrow-rt.png";
import chart from "../assets/images/chart.png";
import success from "../assets/images/success.png";
import indexImg from "../assets/images/index-img.png"

export default function SendMoneyInstantly() {
    return (
        <>
        <section className='px-[10%] py-[3%] bg-[#F5FAFF]'>
            <div className='grid md:grid-cols-12 gap-16'>

                <div className='lg:col-span-6 p-6'>
                    <div className='pt-10 px-6'>
                        <div className='relative'>
                            <img src={chart} alt="chart" className='absolute w-[100px] md:w-[130px] -md:top-[0px] md:right-2 -top-[40px] right-[45px]' />
                            <img src={success} alt="alert" className='absolute w-[100px] md:w-[140px] -top-0 md:top-[80px] -left-8 md:-left-[58px]' />
                            <img src={indexImg} alt="man" className='w-[100%] pt-8' />
                        </div>
                    </div>
                </div>

                <div className='lg:col-span-6 px-6'>
                    <h1 className='text-[#002455] text-[1.8rem] md:text-[2rem] font-[800] leading-[1] py-6 px-4'>Send Money Instantly, <br /> Securely and Hassle-Free <br /> with <span className='relative text-[var(--second-primary-color)] send_money'>Fastest</span></h1>
                    <div className='text-[#555D68] text-[.7rem] leading-[2]'>
                        <p className='px-4 py-2 '>Transferring money abroad does not have to be slow, risky or complicated. At Fastest, we utilize cutting-edge technology to offer instant, secure and hassle-free global money transfers.</p>

                        <p className='flex px-4 py-2'> <i class=" fa-solid fa-lock flex justify-center items-center mr-6 h-[25px] w-[25px] rounded-full bg-[#F5E3EC] text-[14px] text-[var(--second-primary-color)]"></i><span>Pay online securely with instant notification</span></p>
                        <p className='flex px-4 py-2'><i class=" flex justify-center items-center mr-6 h-[25px] w-[25px] rounded-full bg-[#D1E3FB]"><img src={arrow} alt="arrow" className='w-[15px]' /></i><span>Convert your money in seconds</span></p>
                        <p className='flex font-bold px-4 py-4'> <span className='text-[#002455]'>View all</span><i class="flex justify-center items-center ml-6 h-[25px] w-[25px] rounded-full bg-[var(--primary-color)]"><img src={arrowup} alt="arrow" /></i></p>
                    </div>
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
