import React from 'react';
import { motion } from 'framer-motion';
import indexImg from "../assets/images/index-img.png";
import arrowDown from "../assets/images/arrowdown.png";
import arrowUp from "../assets/images/arrowup.png";
import arrowRotate from "../assets/images/arrowup2.png";
import success from "../assets/images/success.png";
import chart from "../assets/images/chart.png";

export default function Hero() {
    return (
        <div className="inner_bg flex justify-center items-center">
            <div className="w-full">
                <div>
                    <div className="container grid lg:grid-cols-2 sm:grid-cols-1 gap-8 pt-[4%] px-[5%] pb-[0%]">
                        <div className="py-4 px-8">
                            <motion.h1
                                className="px-6 md:text-[3.5rem] text-[2.8rem] font-extrabold leading-none text-[var(--primary-color)] big-text"
                                initial={{ opacity: 0, y: -50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false }}
                                transition={{ duration: 1, delay: 0.5 }}
                            >
                                Fastest Exchange <br /> for <span className="relative text-[var(--second-primary-color)]">You.</span>
                            </motion.h1>

                            <motion.p
                                className="pt-8 px-6 text-[#93969d] font-[400] text-[.9rem]"
                                initial={{ opacity: 0, y: -50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false }}
                                transition={{ duration: 1, delay: 1 }}
                            >
                                Send money instantly, securely, and hassle-free <br /> with Fastest. Fastest meets your needs.
                            </motion.p>
                        </div>

                        <div className="pt-10 px-6 relative bg-[url('/image/fastest-logo.png')] bg-[contain] bg-left bg-no-repeat">
                            <div>
                                <motion.img
                                    src={success}
                                    alt="Successful transaction icon"
                                    className="absolute w-[140px] top-10 md:top-[55px] left-2 md:-left-0"
                                    initial={{ y: -100, opacity: 0 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false }}
                                    transition={{ duration: 1, delay: 1.3 }}
                                />

                                <img
                                    src={chart}
                                    alt="chart"
                                    className="absolute w-[180px] -top-[40px] right-[55px] z-[-20]"
                                />

                                <motion.img
                                    src={indexImg}
                                    alt="Person standing with confidence"
                                    className="w-[82%] m-[auto] z-40"
                                    initial={{ y: -100, opacity: 0 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Section - Slide Up */}
                <motion.div
                    className="font-bold w-full grid lg:grid-cols-3 md:grid-cols-2 px-[8%] sm:grid-cols-1"
                    initial={{ y: 100, opacity: 0 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    animate={{ opacity: 1, y: 0 }}

                >
                    <div className="bg-[#f8e9f0] flex items-center px-2">
                        <div className="w-1/2">
                            <img src={arrowDown} alt="arrow" className="w-[100px]" />
                        </div>
                        <div className="pt-4" style={{ color: "var(--second-primary-color)" }}>
                            <p>More Currencies</p>
                            <p>More Controls</p>
                        </div>
                    </div>

                    <div className="bg-[#d9dff5] text-[#2f45ab] flex items-center px-2">
                        <div className="w-1/2">
                            <img src={arrowRotate} alt="arrow" className="w-[100px]" />
                        </div>
                        <div className="pt-4 text-[#1e3ca1]">
                            <p>Secure</p>
                            <p>Hassle-free</p>
                        </div>
                    </div>

                    <div className="bg-[#dfebfb] py-4 text-[#0b2142] flex items-center px-2">
                        <div className="w-1/2">
                            <img src={arrowUp} alt="arrow" className="w-[65px]" />
                        </div>
                        <div className="pt-4" style={{ color: "var(--primary-color)" }}>
                            <p>Fast</p>
                            <p>and Reliable</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
