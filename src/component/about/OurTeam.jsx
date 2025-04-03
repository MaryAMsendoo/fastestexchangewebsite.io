import React from 'react'

export default function OurTeam() {
    return (
        <section className='px-[12%] py-[6%] grid lg:grid-cols-12 gap-10'>

            <div className='lg:col-span-4'>
                <p className='flex color-[#002455] tracking-[0.3rem] uppercase text-[.5rem] md:text-[.6rem]'>Our Team<span className='text-[var(--second-primary-color)] text-2xl leading-[.5] pl-3'>&#8594;</span></p>
                <h3 className='md:pt-10 pt-5 text-[1rem] md:text-[1.2rem] text-[#002455] font-[800] leading-[1.3]'>The Best Team</h3>
                <p className='text-[.6rem] text-[#555D68] pt-6'>No matter your financial objectives, we're here <br /> to provide expert guidance and support every <br /> step of the way.</p>
            </div>

            <div className='lg:col-span-8 pt-4 text-[.6rem]'>
                <div className='grid md:grid-cols-3 gap-4 grid-cols-2'>
                    <div>
                        <div className='bg-[#D9D7DA] p-6'>
                            {/* image here */}
                        </div>
                        <p className=' text-[#002455] font-[700]'>Dr. Ibubeleye Johnwill Macdonald</p>
                        <p className='text-[#70798D]'>Managing Director</p>
                    </div>

                    <div>
                        <div className='bg-[#D9D7DA] p-6'>
                            {/* image here */}
                        </div>
                        <p className=' text-[#002455] font-[700]'>Wallace Myem Aboiyar</p>
                        <p className='text-[#70798D]'>Lead Operations</p>
                    </div>

                    <div>
                        <div className='bg-[#D9D7DA] p-6'>
                            {/* image here */}
                        </div>
                        <p className=' text-[#002455] font-[700]'>Miriam Nguavese Anjie</p>
                        <p className='text-[#70798D]'>Lead, Legal & Compliance</p>
                    </div>

                    <div>
                        <div className='bg-[#D9D7DA] p-6'>
                            {/* image here */}
                        </div>
                        <p className=' text-[#002455] font-[700]'>Simon Augustine Idah</p>
                        <p className='text-[#70798D]'>Lead, Finance</p>
                    </div>

                    <div>
                        <div className='bg-[#D9D7DA] p-6'>
                            {/* image here */}
                        </div>
                        <p className=' text-[#002455] font-[700]'>Daniel Bemshima Adaguusu</p>
                        <p className='text-[#70798D]'>Customer Exoerience</p>
                    </div>


                </div>
            </div>
        </section>
    )
}
