import Image from "next/image";
import { useTranslations } from "next-intl";

const HeroImage = () => {
  const t = useTranslations("hero");

  return (
    <section
      className="
        relative
        w-full
        h-[480px]
        flex
        flex-col
        items-center
        justify-center
        text-white
        bg-[url('/images/hero.webp')]
        bg-cover
        bg-center
        mt-[80px]
      "
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-[rgba(27,33,36,0.9)]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-4">
        <h1 className="text-[64px] font-extrabold leading-[60px] tracking-[-0.01em] text-center">
          {t("title")}
        </h1>

        <div className="flex flex-col items-center gap-3">
          <span className="text-[20px] font-light">{t("by")}</span>

          <Image
            src="/logo.svg"
            alt="Devstock"
            width={180}
            height={48}
            className="object-contain"
          />

          <p className="text-[24px] font-light text-center max-w-[768px] leading-[36px]">
            {t("description")}
          </p>
        </div>

        <div className="flex gap-8 mt-4">
          <button className="w-[200px] h-[48px] bg-[#F74746] rounded-lg text-[16px] font-medium flex items-center justify-center">
            {t("start")}
          </button>

          <button className="w-[200px] h-[48px] border border-white rounded-lg text-[16px] font-medium flex items-center justify-center">
            {t("learnmore")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroImage;
