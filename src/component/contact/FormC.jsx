import React from 'react';
import map from "../assets/images/map.png";
import arrowup from "../assets/images/p_arrow-rt.png";

export default function FormC() {
    return (

        <div className='px-[8%] py-[3%] grid md:grid-cols-2 gap-y-5 gap-x-20'>
            <div className=''>
                <form action="" className=''>
                    <header>
                        <h3 className='text-[1.3rem] font-extrabold leading-none text-[var(--primary-color)]'>Fill In your <br /> <span className='text-[var(--second-primary-color)]'>Information</span></h3>
                        <p className='text-[.6rem] text-[#002455] pt-2'>and we'll be in touch as soon as we can!</p>
                    </header>

                    <div class="flex flex-col text-[#555D68] pt-6 text-[.6rem] space-y-2">
                        <input
                            type="text"
                            id="name"
                            class="border-b-2 border-gray-200 w-full focus:outline-none focus:border-blue-500 bg-transparent py-2"
                            placeholder="Enter your name"
                        />
                        <input
                            type="text"
                            id="name"
                            class="border-b-2 border-gray-200 w-full focus:outline-none focus:border-blue-500  bg-transparent py-2"
                            placeholder="Email Address"
                        />
                        <input
                            type="text"
                            id="name"
                            class="border-b-2 border-gray-200 w-full focus:outline-none focus:border-blue-500  bg-transparent py-2"
                            placeholder="Phone Number"
                        />
                        <input
                            type="text"
                            id="name"
                            class="border-b-2 border-gray-200 w-full focus:outline-none focus:border-blue-500  bg-transparent py-2"
                            placeholder="Let us know how we can help"
                        />

                        <button>
                            <p className='flex text-[#555D68] text-[.7rem] font-bold leading-[2] px-4 py-6'>
                                <i class="flex justify-center items-center mr-6 h-[18px] w-[18px] rounded-full bg-[var(--primary-color)]"><img src={arrowup} alt="arrow" /></i>
                                <span className='text-[#002455]'>Submit</span>
                            </p>
                        </button>

                    </div>



                </form>
            </div>
            <div className=''>
                <img src={map} alt="Map" className='w-[100%] h-[60%]' />
            </div>
        </div>
    )
}
