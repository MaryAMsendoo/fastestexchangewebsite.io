import React from 'react';
// import uk from "../assets/images/uk-logo.png";
import nigeria from "../assets/images/nigerian-logo.png";
import ugx from "../assets/images/ugx.png";
import arrow from "../assets/images/arrowupdown.png";
import arrowup from "../assets/images/p_arrow-rt.png";

export default function SendMoneyInstantly() {
    return (
        <section className='px-[10%] py-[8%]'>
            <div className='grid lg:grid-cols-12 gap-16'>

                <div className='bg-[#F0F4F9] lg:col-span-5 p-4 text-[#555D68]'>
                    <div>
                        <p className='text-[0.7rem] text-[#555D68] py-2'>You send exactly</p>
                    </div>
                    {/* first input */}
                    <div className='flex items-center justify-between'>
                        <div className='bg-white border border-[1px] h-8 w-full px-2 leading-8 text-#555D68 text-[.8rem]'>0</div>
                        <div className='flex bg-white h-8 border border-[1px] border-l-[1px] px-2'><span><img className='w-[26px] pt-2' src={nigeria} alt="nigerian logo" /></span>
                            <span className='text-[.6rem] pt-2 px-2 text-[#555D68]'>NGN</span></div>
                    </div>

                    {/* operators signs */}
                    <div className='py-6'>
                        <div className=' flex items-center justify-between text-[#555D68] text-[.6rem] py-4'>
                            <div className='flex justify-betwee'>
                                <span className='flex items-center justify-center w-[15px] mx-3 h-[15px] text-sm rounded-full bg-white leading-[0.2]'>+</span>
                                <span>0 NGN</span>
                            </div>
                            <div>Low Cost Transfer Fee </div>
                        </div>

                        <div className=' flex items-center justify-between text-[#555D68] text-[.6rem] py-4'>
                            <div className='flex justify-betwee'>
                                <span className='flex items-center justify-center w-[15px] mx-3 h-[15px] text-sm rounded-full bg-white leading-[0.2]'>+</span>
                                <span>0 NGN</span>
                            </div>
                            <div>Total amount we’ll convert </div>
                        </div>

                        <div className=' flex items-center justify-between text-[#555D68] text-[.6rem] py-4'>
                            <div className='flex justify-betwee'>
                                <span className='flex items-center justify-center w-[15px] mx-3 h-[15px] text-sm rounded-full bg-white leading-[0.2]'>x</span>
                                <span>0</span>
                            </div>
                            <div>Guaranteed rate </div>
                        </div>
                    </div>

                    {/* second input */}
                    <div>
                        <p className='text-[0.7rem] text-[#555D68] py-2'>You send exactly</p>
                    </div>
                    {/* first input */}
                    <div className='flex items-center justify-between'>
                        <div className='bg-white border border-[1px] h-8 w-full px-2 leading-8 text-#555D68 text-[.8rem]'>0</div>
                        <div className='flex bg-white h-8 border border-[1px] border-l-[1px] px-2'><span><img className='w-[26px] pt-2' src={ugx} alt="nigerian logo" /></span>
                            <span className='text-[.6rem] pt-2 px-2 text-[#555D68]'>UGX</span></div>
                    </div>
                    <p className='text-[.7rem] py-3'>Delivery Time: By 54 seconds from now*</p>

                    <div className='px-6 flex justify-between text-[.7rem] mt-2'>
                        <button className='px-6 py-2 border border-1 text-[var(--primary-color)] border-[var(--primary-color)] rounded-md hover:bg-gray-100 transition duration-200'>Compare Price</button>
                        <button className='px-6 py-2 bg-[var(--primary-color)] text-[#2AD5FF] border border-1 border-[var(--primary-color)] rounded-md hover:bg-gray-100 transition duration-200'>Get Started</button>
                    </div>
                </div>

                <div className='lg:col-span-7 p-6'>
                    <h1 className='text-[#002455] text-[2rem] font-[800] leading-[1] py-6 px-4'>Send Money Instantly, <br /> Securely and Hassle-Free <br /> with <span className='relative text-[var(--second-primary-color)] send_money'>Fastest</span></h1>
                    <p className='text-[#555D68] text-[.7rem] leading-[2] px-4 py-4 '>Transferring money abroad does not have to be slow, risky or complicated. At Fastest, we utilize cutting-edge technology to offer instant, secure and hassle-free global money transfers.</p>

                    <p className='flex text-[#555D68] text-[.7rem] leading-[2] px-4 py-4'> <i class=" fa-solid fa-lock flex justify-center items-center mr-6 h-[25px] w-[25px] rounded-full bg-[#F5E3EC] text-[14px] text-[var(--second-primary-color)]"></i><span>Pay online securely with instant notification</span></p>
                    <p className='flex text-[#555D68] text-[.7rem] leading-[2] px-4 py-4'><i class=" flex justify-center items-center mr-6 h-[25px] w-[25px] rounded-full bg-[#D1E3FB]"><img src={arrow} alt="arrow" className='w-[15px]' /></i><span>Convert your money in seconds</span></p>
                    <p className='flex text-[#555D68] text-[.7rem] font-bold leading-[2] px-4 py-6'> <span className='text-[#002455]'>View all</span><i class="flex justify-center items-center ml-6 h-[25px] w-[25px] rounded-full bg-[var(--primary-color)]"><img src={arrowup} alt="arrow" /></i></p>
                </div>
            </div>




        </section>

    )
}
