import { Breaks } from "../sections/Breaks";
import { Faq } from "../sections/Faq";
import { Hero } from "../sections/Hero";
import { HowItWorks } from "../sections/HowItWorks";
import { Pricing } from "../sections/Pricing";
import { Programs } from "../sections/Programs";
import { Statement } from "../sections/Statement";
import { Strip } from "../sections/Strip";
import { SwellNote } from "../sections/SwellNote";
import { Testimonial } from "../sections/Testimonial";

export const Home = () => (
  <>
    <Hero />
    <Statement />
    <Programs />
    <HowItWorks />
    <Breaks />
    <Strip />
    <Testimonial />
    <Pricing />
    <Faq />
    <SwellNote />
  </>
);
