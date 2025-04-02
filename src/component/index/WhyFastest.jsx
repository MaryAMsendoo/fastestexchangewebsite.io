import React from 'react';
import coins from "../assets/images/coins.png";
import headset from "../assets/images/headset.png";
import money from "../assets/images/_money.png";
import bitcoin from "../assets/images/bitcoin-icons_transactions-filled.png";
import exchange from "../assets/images/ri_exchange-fill.png";

export default function WhyFastest() {
  return (
    <>
      <div className='py-[3%] px-[8%] grid lg:grid-cols-2 bg-[#F5FAFF] md:grid-cols-1 sm:grid-cols-1 gap-6'>
        <div className="p-6">
            <p className='flex color-[#002455] tracking-[0.3rem] uppercase text-[.7rem]'>WHY FASTEST?<span className='text-[var(--second-primary-color)] text-2xl leading-[.5] pl-3'>&#8594;</span></p>
            <div className='py-6 px-14 text-[#002455]'>
                <img src={coins} alt="coins" className='w-[250px] pt-4'/>
                <h3 className='pt-6 text-[1.3rem] font-[800] leading-[1.3]'>Sending International Business Payments or <span className='text-[var(--second-primary-color)]'>Sending Money</span> to <span className='text-[#2E42A5]'>Family Overseas?</span> </h3>
                <p className='text-[.7rem] pt-8'>Fastest is your Fast and Reliable Solution</p>
            </div>
            
        </div>


        <div className="grid grid-cols-2 gap-8 text-[#002455]">

          <div className='bg-[#E8F1FD] pt-6 px-6 rounded-md'>
            <img src={headset} alt="" className='w-[44px]' />
            <h4 className='font-[800] text-[.7rem] py-4'>24/7 Customer <br />Support</h4>
            <p className='text-[.6rem]'>Round-the-clock <br />assistance to address any <br /> inquiries or issues.</p>
          </div>

          <div className='bg-[#E8F1FD] p-4 rounded-md'>
            <img src={bitcoin} alt="" className='w-[44px]'/>
            <h4 className='font-[800] text-[.7rem] py-4'>Extra-Secure <br />Transactions</h4>
            <p className='text-[.6rem]'>Advanced encryption and <br /> security protocols to <br />protect users’ funds and <br />personal information</p>
          </div>
          <div className='bg-[#E8F1FD] p-4 rounded-md'>
            <img src={exchange} alt="" className='w-[44px]'/>
            <h4 className='font-[800] text-[.7rem] py-4'>Great Exchange
            Rates</h4>
            <p className='text-[.6rem]'>Capability to send and <br /> receive money in over 10+ <br /> countries with competitive <br /> exchange rates.</p>
          </div>
          <div className='bg-[#E8F1FD] p-4 rounded-md'>
            <img src={money} alt="" className='w-[44px]'/>
            <h4 className='font-[800] text-[.7rem] py-4'>Get your Money</h4>
            <p className='text-[.6rem]'>Utilizing cutting-edge <br /> technology to ensure <br /> transfers are completed in <br /> seconds</p>
          </div>
        </div>
      </div>
    </>
  )
}
