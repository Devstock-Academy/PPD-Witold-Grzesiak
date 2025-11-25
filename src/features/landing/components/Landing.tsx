// features/landing/components/Landing.tsx
import HeroImage from "./HeroImage";
import Content from "./Content";
import TrustedBox from "./TrustedBox";

const Landing = () => {
  return (
    <div className="w-full flex flex-col items-center gap-20">
      
      {/* HERO */}
      <HeroImage />

      {/* SECTION 1 — text left / video right */}
      <Content variant="left" />


      {/* TRUST BOX */}
      <div className="w-full flex justify-center pb-20">
        <TrustedBox />
      </div>
    </div>
  );
};

export default Landing;

