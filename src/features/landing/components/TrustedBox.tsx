import Link from "next/link";
import { useTranslations } from "next-intl";

const TrustedBox = () => {
  const t = useTranslations("trusted");

  return (
    <div
      className="
        w-[790px]
        bg-white
        border-2 border-gray-200
        shadow-md
        rounded-lg
        flex flex-col
        items-start
        p-8
      "
    >
      {/* Heading + Text */}
      <div className="flex flex-col gap-2 w-full">
        <h3
          className="
            text-[32px]
            leading-[40px]
            font-light
            text-[#111928]
          "
        >
          {t("title")}
        </h3>

        <p
          className="
            text-[18px]
            leading-[27px]
            text-gray-500
            font-light
          "
        >
          {t("desc")}
        </p>
      </div>

      {/* Link */}
      <div className="flex items-center gap-1 mt-4">
        <Link
          href="#"
          className="
            text-[16px]
            font-medium
            text-blue-600
            hover:underline
          "
        >
          {t("cta")}
        </Link>

        {/* Chevron icon */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="text-blue-600"
        >
          <path
            d="M7 5L12 10L7 15"
            stroke="#1C64F2"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

export default TrustedBox;

