import React from 'react';
import nigeria from "../assets/images/nigerian-logo.png";
import uganda from "../assets/images/uganda.png";
import kenya from "../assets/images/kenya.png";
import cameroon from "../assets/images/cameroon.png";
import canada from "../assets/images/canada.png";
import uae from "../assets/images/uae.png";
import bglogo from "../assets/images/fastest-logo.png";
import select from "../assets/images/select-vector.png";
import exchangesign from "../assets/images/Group 2663.png";
import infoIcon from "../assets/images/warning.png";
import currency from "../assets/images/ri_currency-fill.png";
import sendIcon from "../assets/images/lets-icons_send-fill.png"
import chartIcon from "../assets/images/ic_baseline-ssid-chart.png";
import alertIcon from "../assets/images/fluent_alert-16-regular.png"


export default function FastestExchange() {
    return (
        <div>

            <div className='inner_bg'>
                <div className="max-w-[100%] max-h-90vh px-[8%] py-[3%]">

                    <div className="flex flex-wrap md:flex-nowrap gap-4">
                        {/* text */}
                        <div className='py-4 w-full md:w-1/2'>
                            <h1 className='px-6 pt-6 text-[2.5rem] md:text-[3.5rem] font-extrabold leading-none text-[var(--primary-color)] big-text'>Fastest <br /> Exchange <br />for <span className='relative text-[var(--second-primary-color)] '>You.</span></h1>
                            <p className='pt-8 px-6 text-[#93969d] font-[400] text-[.8rem] md:text-[.9rem]'>Send Money Instantly, Buy and Sell USDT <br />& Bitcoin with Fastest</p>

                                {/* countries */}
                            <div className=' px-6 pt-8 text-[#000000] text-[.6rem] font-[600]'>
                                <p className='py-2 font-[800]'>Popular Countries We Send Money</p>
                                <div className='flex gap-3'>
                                    <div className='flex'>
                                        <img className='w-[20px] pt-1' src={nigeria} alt="nigerian logo" />
                                        <span className='pt-2 px-2'>Nigeria</span>
                                    </div>
                                    <div className='flex'>
                                        <img className='w-[20px] pt-1' src={cameroon} alt="cameroon logo" />
                                        <span className='pt-2 px-2'>Cameroon</span>
                                    </div>
                                    <div className='flex'>
                                        <img className='w-[20px] pt-1' src={uganda} alt="uganda logo" />
                                        <span className='pt-2 px-2'>Uganda</span>
                                    </div>

                                </div>

                                <div className='flex gap-3 pt-2'>
                                    <div className='flex'>
                                        <img className='w-[20px] pt-1' src={canada} alt="canada logo" />
                                        <span className='pt-2 px-2'>Canada</span>
                                    </div>
                                    <div className='flex'>
                                        <img className='w-[20px] pt-1' src={kenya} alt="kenya logo" />
                                        <span className='pt-2 px-2'>Kenya</span>
                                    </div>

                                    <div className='flex'>
                                        <img className='w-[20px] pt-1' src={uae} alt="uae logo" />
                                        <span className='pt-2 px-2'>UAE</span>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className='relative pt-5 w-full md:w-1/2 '>
                            <div className='absolute -right-[20%]'>
                                <img src={bglogo} alt="logo" className='w-[50%]' />
                            </div>
                            {/* card */}
                            <div className='relative p-4 backdrop-blur-md white/2 mx-8 md:mx-24 mt-10 rounded-md shadow-lg w-1/1'>
                                {/* top bar */}
                                <div className='grid grid-cols-4 py-2 text-[.6rem] font-[500] gap-3 text-[#27346A]'>
                                    <div className='flex text-[#D71E7E]'>
                                        <img className="w-4 h-5 pt-2" src={currency} alt="currency icon" />
                                        <span className='pt-2 px-1'>Convert</span>
                                    </div>
                                    <div className='flex'>
                                    <img className="w-4 h-5 pt-2" src={sendIcon} alt="send icon" />
                                        <span className='pt-2 px-1'>Send</span>
                                    </div>
                                    <div className='flex'>
                                    <img className="w-4 h-5 pt-2" src={chartIcon} alt="chart icon" />
                                        <span className='pt-2 px-1'>Charts</span>
                                    </div>
                                    <div className='flex'>
                                    <img className="w-3 h-5 pt-2" src={alertIcon} alt="alert icon" />
                                        <span className='pt-2 px-1'>Alerts</span>
                                    </div>
                                </div>

                                <div>
                                    <p className='text-[0.7rem] text-[#555D68] py-2'>You are sending</p>
                                </div>
                                {/*input sign1*/}
                                <div className='flex items-center justify-between'>
                                    <div className='bg-white border border-[1px] h-6 w-full px-2 text-#555D68 text-[.8rem]'>0</div>
                                    <div className='flex bg-white h-6 border border-[1px] border-l-[1px] px-2'>
                                        <img className='w-[20px] h-[20px] pt-2' src={nigeria} alt="nigerian logo" />
                                        <span className='text-[.6rem] pt-2 px-2 text-[#555D68]'>NGN</span></div>
                                </div>

                                <div>
                                    <p className='text-[0.7rem] text-[#DBDBDB] py-2'>From</p>
                                </div>
                                {/*input sign2*/}
                                <div className='flex items-center justify-between'>
                                    <div className='flex justify-between bg-white border border-[1px] h-6 w-full px-2 text-#555D68 text-[.5rem]'>
                                        <div className='flex'>
                                            <img className='w-[15px] h-[15px] pt-1' src={nigeria} alt="nigerian logo" />
                                            <span className='pt-[3px] ml-2'>NGN - Nigerian Naira</span>
                                        </div>
                                        <img src={select} alt="vector" className='relative right-[30px] top-[10px] w-[10px] h-[5px]' />
                                    </div>
                                </div>

                                <div className='flex justify-center items-center'>
                                    <img src={exchangesign} alt="vector image" className='w-[20px]' />
                                </div>

                                {/*input sign2*/}
                                <div className='flex items-center justify-between'>
                                    <div className='flex justify-between bg-white border border-[1px] h-6 w-full px-2 text-#555D68 text-[.5rem]'>
                                        <div className='flex'>
                                            <img className='w-[15px] h-[16px] pt-1' src={uganda} alt="nigerian logo" />
                                            <span className='pt-[3px] ml-2'>UGX - Uganda Shillings</span>
                                        </div>
                                        <img src={select} alt="vector" className='relative right-[30px] top-[10px] w-[10px] h-[5px]' />
                                    </div>
                                </div>

                                <button className='text-[.6rem] py-[12px] px-6 w-full my-6 bg-[var(--primary-color)] text-[#2AD5FF] rounded-md hover:bg-blue-900 transition duration-200'>Get Started</button>

                                <div className='flex'>
                                    <img className='w-[15px] h-[15px] pt-1' src={infoIcon} alt="info icon" />
                                    <span className='pt-[3px] ml-2 text-[#555D68] text-[.5rem]'>We utilize the mid-market rate which is intended for informational purposes only. Please note that this rate will not be applied when sending money.</span>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}




