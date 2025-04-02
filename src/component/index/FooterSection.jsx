import React from 'react';
import fastestlogo from "../assets/images/logo.png";
import arrowup from "../assets/images/p_arrow-rt.png";
import { NavLink } from 'react-router-dom';

export default function FooterSection() {
    return (
        <footer className='px-[8%] pt-[8%] md:pt-[3%] pb-[3%] border border-t-1'>
            <div className='grid md:grid-cols-3 gap-4 text-[#70798D] text-[.7rem]'>

                <div className="">
                    <div>
                        <img src={fastestlogo} alt="fasteslogo" className='w-[80px] pb-2' />
                    </div>
                    <div>
                        <ul>
                            <li>
                                <NavLink to="/" className="">
                                    Subcribe to our Newsletter
                                </NavLink>
                            </li>
                        </ul>
                        <div className='w-[50%] mb-4 border-b-[1px] border-[var(--primary-color)] my-6'>
                            <p className='flex justify-between text-[#70798D] text-[.7rem] leading-[2] pl-0'> <span className=''>Email</span><i class="flex justify-center items-center ml-6 h-[15px] w-[15px] rounded-full bg-[var(--primary-color)]"><img src={arrowup} alt="arrow" /></i></p>
                        </div>
                    </div>
                </div>

                <div className="">
                    <ul className="flex md:flex-row flex-col md:pr-10 md:items-center md:gap-[2vw] gap-4">
                        <li>
                            <NavLink to="/" className="">
                                Home
                            </NavLink>
                        </li>

                        <li>
                            <NavLink to="">
                                About Us
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="">
                                FAQ
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="">
                                Help Center
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="">
                                Security
                            </NavLink>
                        </li>
                    </ul>
                </div>


                <div className=''>
                    <div className='text-center mb-7 flex gap-4'>
                        <i class="fab fa-facebook"></i>
                        <i class="fab fa-twitter"></i>
                        <i class="fab fa-instagram"></i>
                        <i class="fab fa-linkedin"></i>
                    </div>
                    <ul className='flex md:flex-row flex-col md:pr-10 md:items-center md:gap-[2vw] gap-4'>
                        <li>
                            <NavLink to="">
                                Payment Policy
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="">
                                Terms of use
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="">
                                Careers
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="">
                                Blog
                            </NavLink>
                        </li>
                    </ul>

                    <div className='mt-7'>
                        <p>&copy; Fastest | All Rights Reserved</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
