import React from 'react';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import SendMoneyInstantly from './SendMoneyInstantly';
import WhyFastest from './WhyFastest';
import WhatOurClientSay from './WhatOurClientSay';
import TrustedFinancial from './TrustedFinancial';
import PublicCountry from './PublicCountry';
import LetsBegin from './LetsBegin';
import FooterSection from './FooterSection';

export default function IndexPage() {
    return (
        <>
            <Hero />
            <HowItWorks />
            <SendMoneyInstantly />
            <WhyFastest />
            <WhatOurClientSay />
            <TrustedFinancial />
            <PublicCountry />
            <LetsBegin />
            <FooterSection />
        </>
    )
}
