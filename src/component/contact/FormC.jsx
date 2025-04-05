import React, { useState } from 'react';
import arrowup from "../assets/images/p_arrow-rt.png";

export default function FormC() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    })

    const handleChange = (e) => {
        const {id, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value
        }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    }

    return (

        <div className='px-[8%] py-[3%] grid md:grid-cols-2 gap-y-5 gap-x-20'>
            <div className=''>
                <form onSubmit={handleSubmit} action="" className=''>
                    <header>
                        <h3 className='text-[1.3rem] font-extrabold leading-none text-[var(--primary-color)]'>Fill In your <br /> <span className='text-[var(--second-primary-color)]'>Information</span></h3>
                        <p className='text-[.6rem] text-[#002455] pt-2'>and we'll be in touch as soon as we can!</p>
                    </header>

                    <div class="flex flex-col text-[#555D68] pt-6 text-[.6rem] space-y-2">
                        <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                            class="border-b-2 border-gray-200 w-full focus:outline-none focus:border-blue-500 bg-transparent py-2"
                            placeholder="Enter your name"
                        />
                        <input
                            type="text"
                            id="email"
                            value={formData.email}
                            class="border-b-2 border-gray-200 w-full focus:outline-none focus:border-blue-500  bg-transparent py-2"
                            placeholder="Email Address"
                        />
                        <input
                            type="text"
                            id="phone"
                            value={formData.phone}
                            class="border-b-2 border-gray-200 w-full focus:outline-none focus:border-blue-500  bg-transparent py-2"
                            placeholder="Phone Number"
                        />
                        <input
                            type="text"
                            id="message"
                            value={formData.message}
                            onChange={handleChange}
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
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.8626167790962!2d8.554243573598072!3d7.697889208406049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105a7f000d4abefd%3A0xcd8810f3776dfe6b!2sGandaria%20Ventures%20Limited!5e0!3m2!1sen!2sng!4v1743756794045!5m2!1sen!2sng"
                    style={{ border: 0 }} allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    className='w-[100%] h-[100%] rounded-lg'></iframe>
            </div>
        </div>
    )
}
