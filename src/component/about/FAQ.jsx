import React, { useState } from 'react';
import arrowup from "../assets/images/arrowupcircle.png";
import data from './Data';

export default function FAQ() {
    // define current state
    const [selection, setSelection] = useState([]);

    // Function to toggle selection
    const handleSelection = (currentId) => {
        setSelection((prevSelection) =>
            prevSelection.includes(currentId)
                ? prevSelection.filter((id) => id !== currentId) // Remove if already opened
                : [...prevSelection, currentId] // Add if not selected
        );
    };


    return (
        <div className='md:px-[20%] px-[10%] pb-[6%]'>

            <div className='text-center border-b-[1px] pb-10 border-[#E4E4E4]'>
                <h3 className='md:pt-10 pt-5 text-[1rem] md:text-[1.6rem] text-[#002455] font-[800] leading-[1.3]'>FA<span className='text-[var(--second-primary-color)]'>Q</span></h3>
                <p className='text-[.8rem] font-[400] text-[#000000] leading-[2]'>Frequently asked questions</p>
            </div>

            {/* about us */}
            <div className='text-[#000000] font-[500] text-[.8rem]'>
                <div className='m-[auto] my-4 pb-2'>
                    <h4 className='pl-2 text-[#002455] text-[.9rem]'>About Us</h4>
                    <p className='flex justify-between gap-4 leading-[2] pl-2 text-[#555D68] text-[.7rem] py-4'> <span className=''>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</span><i class=""><img src={arrowup} alt="indicator" className='md:w-[18px] w-[22px] pt-2' /></i></p>
                </div>
                {/* faq */}
                <div>
                    {data && data.length > 0 ? (
                        data.map((dataItem) => (
                            <div
                                key={dataItem.id}
                                className="border-b-[1px] border-[#E4E4E4] my-6 pb-2 cursor-pointer"
                            >
                                <div
                                    className="flex justify-between"
                                    onClick={() => handleSelection(dataItem.id)}
                                >
                                    <h3>{dataItem.title}</h3>
                                    <i>
                                        <img src={arrowup} alt="indicator" className='w-[12px] pt-2' />
                                    </i>
                                </div>

                                {/* Show the answer only if the item is in the selection array */}
                                {selection.includes(dataItem.id) && (
                                    <div className="text-[.8rem] text-[#000000] font-[200] py-2">
                                        {dataItem.message}
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div>No data found</div>
                    )}
                </div>

            </div>
        </div>
    )
}
