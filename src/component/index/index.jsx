import React from 'react';
import indexImg from "../assets/images/index-img.png"
import arrowDown from "../assets/images/arrowdown.png";
import arrowUp from "../assets/images/arrowup.png";
import arrowRotate from "../assets/images/arrowup2.png";
import chart from "../assets/images/chart.png";
import success from "../assets/images/success.png";
import HowItWorks from './HowItWorks';
import SendMoneyInstantly from './SendMoneyInstantly';
import WhyFastest from './WhyFastest';
import WhatOurClientSay from './WhatOurClientSay';
import TrustedFinancial from './TrustedFinancial';
import PublicCountry from './PublicCountry';
import LetsBegin from './LetsBegin';
import FooterSection from './FooterSection';

export default function Home() {
    return (
        <>
            <div className='inner_bg flex justify-center items-center'>
                <div className="max-w-100vw max-h-90vh">
                    <div className=''>
                        <div className="container grid lg:grid-cols-2 sm:grid-cols-1 gap-8 pt-[4%] px-[5%] pb-[0%]">
                            <div className='py-4 px-8 '>
                                <h1 className='px-6 text-[3.5rem] font-extrabold leading-none text-[var(--primary-color)] big-text'>Fastest Exchange <br />for <span className='relative text-[var(--second-primary-color)] '>You.</span></h1>
                                <p className='pt-8 px-6 text-[#93969d] font-[400] text-[.9rem]'>Send money instantly, securely, and hassle-free <br /> with Fastest. Fastest meets your needs.</p>
                            </div>

                            <div className='pt-10 px-6'>
                                <div className='relative'>
                                    <img src={chart} alt="" className='absolute w-[180px] -top-[55px] right-[45px] z-[-20]' />
                                    <img src={success} alt="" className='absolute w-[140px] -top-6 md:top-[80px] -left-2 md:-left-[68px]' />
                                    <img src={indexImg} alt="" className='w-[82%]' />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card_container w-full grid lg:grid-cols-3 md:grid-cols-2 px-[8%] sm:grid-cols-1">

                        <div className="bg-[#f8e9f0] font-bold px-[20px] py-0 flex justify-between">
                            <div>
                                <img src={arrowDown} alt="" className='w-[70%]' />
                            </div>
                            <div className='pt-10 px-6' style={{ color: "var(--second-primary-color)" }}>
                                <p>More Currencies</p>
                                <p>More Controls</p>
                            </div>
                        </div>

                        <div className="bg-[#d9dff5] text-[#2f45ab] font-bold px-[20px] py-0 flex justify-between">
                            <div>
                                <img src={arrowRotate} alt="" className='w-[70%]' />
                            </div>
                            <div className='pt-10 px-6 text-[#1e3ca1]'>
                                <p>Secure</p>
                                <p>Hassle-free</p>
                            </div>
                        </div>

                        <div className="bg-[#dfebfb] text-[#0b2142] font-bold px-[20px] py-0 flex justify-between">
                            <div className='pt-6 pl-4'>
                                <img src={arrowUp} alt="" className='w-[70%]' />
                            </div>
                            <div className='pt-10 px-6' style={{ color: "var(--primary-color)" }}>
                                <p>Fast</p>
                                <p>and Reliable</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <HowItWorks />
            <SendMoneyInstantly />
            <WhyFastest />
            <WhatOurClientSay />
            <TrustedFinancial />
            <PublicCountry />
            <LetsBegin />
            <FooterSection />
        </>
    )
}
