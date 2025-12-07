// features/landing/components/Landing.tsx
import HeroImage from "./HeroImage";
import Content from "./Content";
import {TrustedBox} from "./TrustedBox";


const Landing = () => {



  return (
    <div className="w-full flex flex-col items-center gap-20 mb-[40px]">
      <HeroImage /> 
      <Content/>
      <TrustedBox />
    </div>
  );
};

export default Landing;

