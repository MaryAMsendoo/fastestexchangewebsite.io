import React from 'react';
import arrowup from "../assets/images/arrowupcircle.png"

export default function FAQ() {
    return (
        <div className='md:px-[20%] px-[10%] pb-[6%]'>

            <div className='text-center border-b-[1px] pb-10 border-[#E4E4E4]'>
                <h3 className='md:pt-10 pt-5 text-[1rem] md:text-[1.2rem] text-[#002455] font-[800] leading-[1.3]'>FA<span className='text-[var(--second-primary-color)]'>Q</span></h3>
                <p className='text-[.6rem] font-[400] text-[#000000] leading-[2]'>Frequently asked questions</p>
            </div>

            {/* about us */}
            <div className='text-[#000000] font-[500] text-[.6rem]'>
            <div className='m-[auto] my-4 pb-2'>
                <h4 className='pl-2 text-[#002455] text-[.7rem]'>About Us</h4>
                    <p className='flex justify-between gap-4 leading-[2] pl-2 text-[#555D68] text-[.5rem] py-4'> <span className=''>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</span><i class=""><img src={arrowup} alt="indicator" className='md:w-[10px] w-[22px] pt-2' /></i></p>
                </div>
                {/* questions */}
                <div className='m-[auto] my-6 border-b-[1px] border-[#E4E4E4] pb-2'>
                    <p className='flex justify-between text-center leading-[2] pl-2'> <span className=''>How can i open an account?</span><i class=""><img src={arrowup} alt="indicator" className='w-[10px] pt-2' /></i></p>
                </div>
                <div className='m-[auto] my-6 border-b-[1px] border-[#E4E4E4] pb-2'>
                    <p className='flex justify-between text-center leading-[2] pl-2'> <span className=''>Sending Money</span><i class=""><img src={arrowup} alt="indicator" className='w-[10px] pt-2' /></i></p>
                </div>
                <div className='m-[auto] my-6 border-b-[1px] border-[#E4E4E4] pb-2'>
                    <p className='flex justify-between text-center leading-[2] pl-2'> <span className=''>How are the exchange rates determined?</span><i class=""><img src={arrowup} alt="indicator" className='w-[10px] pt-2' /></i></p>
                </div>
                <div className='m-[auto] my-6 border-b-[1px] border-[#E4E4E4] pb-2'>
                    <p className='flex justify-between text-center leading-[2] pl-2'> <span className=''>Are there any fees associated with using Fastest?</span><i class=""><img src={arrowup} alt="indicator" className='w-[10px] pt-2' /></i></p>
                </div>
                <div className='m-[auto] my-6 border-b-[1px] border-[#E4E4E4] pb-2'>
                    <p className='flex justify-between text-center leading-[2] pl-2'> <span className=''>Which currencies can I buy on Fastest?</span><i class=""><img src={arrowup} alt="indicator" className='w-[10px] pt-2' /></i></p>
                </div>
            </div>
        </div>
    )
}
