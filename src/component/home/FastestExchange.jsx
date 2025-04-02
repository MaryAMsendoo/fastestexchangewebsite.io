import React from 'react';
import nigeria from "../assets/images/nigerian-logo.png";
import uganda from "../assets/images/uganda.png";
import kenya from "../assets/images/kenya.png";
import cameroon from "../assets/images/cameroon.png";
import canada from "../assets/images/canada.png";
import uae from "../assets/images/uae.png";

export default function FastestExchange() {
    return (

        <div className='inner_bg'>
            <div className="max-w-100vw max-h-90vh grid md:grid-cols-2 gap-8">

                <div className='py-8 px-8 '>
                    <h1 className='px-6 text-[3.5rem] font-extrabold leading-none text-[var(--primary-color)] big-text'>Fastest <br /> Exchange <br />for <span className='relative text-[var(--second-primary-color)] '>You.</span></h1>
                    <p className='pt-8 px-6 text-[#93969d] font-[400] text-[.9rem]'>Send Money Instantly, Buy and Sell USDT <br />& Bitcoin with Fastest</p>

                    <div className=' px-6 pt-8 text-[#000000] text-[.6rem] font-[600]'>
                        <p className='py-2 font-[800]'>Popular Countries We Send Money</p>
                        <div className='flex gap-3'>
                            <div className='flex'><span><img className='w-[20px] pt-1' src={nigeria} alt="nigerian logo" /></span>
                                <span className='pt-2 px-2'>Nigeria</span>
                            </div>
                            <div className='flex'><span><img className='w-[20px] pt-1' src={cameroon} alt="cameroon logo" /></span>
                                <span className='pt-2 px-2'>Cameroon</span>
                            </div>
                            <div className='flex'><span><img className='w-[20px] pt-1' src={uganda} alt="uganda logo" /></span>
                                <span className='pt-2 px-2'>Uganda</span>
                            </div>

                        </div>

                        <div className='flex gap-3 pt-2'>
                            <div className='flex'><span><img className='w-[20px] pt-1' src={canada} alt="canada logo" /></span>
                                <span className='pt-2 px-2'>Canada</span>
                            </div>
                            <div className='flex'><span><img className='w-[20px] pt-1' src={kenya} alt="kenya logo" /></span>
                                <span className='pt-2 px-2'>Kenya</span>
                            </div>

                            <div className='flex'><span><img className='w-[20px] pt-1' src={uae} alt="uae logo" /></span>
                                <span className='pt-2 px-2'>UAE</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
