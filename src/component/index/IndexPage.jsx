import React from 'react';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import SendMoneyInstantly from './SendMoneyInstantly';
import WhyFastest from './WhyFastest';
import WhatOurClientSay from './WhatOurClientSay';
import TrustedFinancial from './TrustedFinancial';
import PopularCountry from './PopularCountry';
import LetsBegin from './LetsBegin';
import FooterSection from './FooterSection';

export default function IndexPage() {
    return (
        <div className='max-w-[100vw] object-cover overflow-hidden'>
            <Hero />
            <HowItWorks />
            <SendMoneyInstantly />
            <WhyFastest />
            <WhatOurClientSay />
            <TrustedFinancial />
            <PopularCountry />
            <LetsBegin />
            <FooterSection />
        </div>
    )
}
