import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";
import Image from "next/image";

type ContentProps = {
  variant?: "left" | "right";
};

const Content = ({ variant = "left" }: ContentProps) => {
  const isLeft = variant === "left";

  return (
    <section
      className="
        w-full 
        max-w-[1366px] 
        mx-auto 
        bg-white 
        flex 
        justify-between 
        items-center 
        px-10 
        py-[60px] 
        gap-10
      "
    >
      {/* TEXT BLOCK */}
      <div
        className={`
          w-[520px] 
          flex 
          flex-col 
          gap-8
          ${isLeft ? "" : "order-2"}
        `}
      >
        <h2
          className="
            text-[64px] 
            font-extrabold 
            leading-[60px] 
            tracking-[-0.01em] 
            text-[#111928]
          "
        >
          Czego możesz <br /> się nauczyć?
        </h2>

        <p className="text-[20px] text-[#222426] leading-[30px]">
          Codebusters pozwoli Ci poznawać i w praktyce ćwiczyć technologie
          Front-end, takie jak HTML5, CSS oraz JavaScript!
        </p>

        <p className="text-[20px] text-[#222426] leading-[30px]">
          Możesz rozwiązywać zadania, piąć się w rankingu, zdobywać osiągnięcia
          i poziomy znajomości różnych technologii, a nawet wyeksportować swoje
          wyniki i pochwalić się nimi!
        </p>
      </div>

      {/* VIDEO / IMAGE BLOCK */}
      <div
        className={`
          w-[643px] 
          h-[396px] 
          relative 
          rounded-lg 
          shadow-xl 
          overflow-hidden
          ${isLeft ? "" : "order-1"}
        `}
      >
        <Image
          src="/images/comp.webp"
          alt="Video preview"
          fill
          className="object-cover"
        />

        {/* PLAY BUTTON */}
        <div
          className="
            absolute 
            inset-0 
            flex 
            items-center 
            justify-center
          "
        >
          <div className="bg-white w-[78px] h-[54px] rounded-full flex items-center justify-center shadow-lg">
            <div className="w-0 h-0 border-t-[14px] border-b-[14px] border-l-[24px] border-transparent border-l-red-600 ml-2" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Content;
