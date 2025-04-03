import React from 'react';
import nigeria from "../assets/images/nigerian-logo.png";
import uganda from "../assets/images/uganda.png";
import kenya from "../assets/images/kenya.png";
import cameroon from "../assets/images/cameroon.png";
import canada from "../assets/images/canada.png";
import uae from "../assets/images/uae.png";

export default function PopularCountry() {
    return (
        <section className='py-[5%] px-[8%]'>
            <div className='grid lg:grid-cols-2 gap-12 px-8'>
                <div>
                    <h3 className='pt-6 text-[1.5rem] font-[800] leading-[1.3]'>Popular Countries <br />We <span className='relative text-[var(--second-primary-color)] popular_countries'>Send Money</span></h3>
                </div>

                <div className='grid grid-cols-3 gap-4 uppercase text-[.6rem] font-[600] text-[#555D68]'>
                    <div className='flex px-2'>
                        <img className='w-[20px] h-[20px]' src={nigeria} alt="nigerian logo" />
                        <span className='px-2'>NGN</span>
                    </div>
                    <div className='flex px-2'>
                        <img className='w-[20px] h-[20px]' src={uganda} alt="uganda logo" />
                        <span className='px-2'>uganda</span>
                    </div>
                    <div className='flex px-2'>
                        <img className='w-[20px] h-[20px]' src={kenya} alt="kenya logo" />
                        <span className='px-2'>kenya</span>
                    </div>
                    
                    <div className='flex px-2'>
                        <img className='w-[20px] h-[20px]' src={cameroon} alt="cameroon logo" />
                        <span className='px-2'>cameroon</span>
                    </div>
                    <div className='flex px-2'>
                        <img className='w-[20px] h-[20px]' src={canada} alt="canada logo" />
                        <span className='px-2'>canada</span>
                    </div>
                    <div className='flex px-2'>
                        <img className='w-[20px] h-[20px]' src={uae} alt="uae logo" />
                        <span className='px-2'>uae</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
