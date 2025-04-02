import React from 'react'
import FastestExchange from './FastestExchange'
import FooterSection from '../index/FooterSection'

export default function Home() {
    return (
        <div>
            <div className='px-[8%] py-[3%]'>
                <FastestExchange />
            </div>
            <FooterSection />
        </div>
    )
}
