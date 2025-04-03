import React from 'react'
import FastestExchange from './FastestExchange'
import FooterSection from '../index/FooterSection'
import HowItWorks from '../index/HowItWorks'
import SendMoneyInstantly from './SendMoneyInstantly'

export default function Home() {
    return (
        <div>
            <div className=''>
                <FastestExchange />
                <HowItWorks />
                <SendMoneyInstantly />
            </div>

            <FooterSection />
        </div>
    )
}
