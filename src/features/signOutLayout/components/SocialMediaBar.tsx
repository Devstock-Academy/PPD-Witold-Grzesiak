import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  LincedinIcon,
  YouTubeIcon,
  GithubIcon,
  TikTokIcon,
} from "@/icons";

const socialLinks = [
  { href: "https://www.facebook.com/groups/3792300160870421", icon: <FacebookIcon /> },
  { href: "https://www.instagram.com/devstock.pl/", icon: <InstagramIcon /> },
  { href: "https://www.linkedin.com/company/devstockspzoo/mycompany/", icon: <LincedinIcon /> },
  { href: "https://www.youtube.com/@devstock", icon: <YouTubeIcon /> },
  { href: "https://github.com/Devstock-Academy", icon: <GithubIcon /> },
  { href: "https://www.tiktok.com/@devstockacademy", icon: <TikTokIcon /> },
];

const SocialMediaBar = () => {
  return (
    <div
      className="
        w-full 
        h-[40px] 
        bg-[#121415] 
        flex 
        items-center 
        justify-end 
        px-10
      "
    >
      <div className="flex gap-6">
        {socialLinks.map((item, index) => (
          <Link key={index} href={item.href} target="_blank">
            <div className="w-5 h-5 flex items-center justify-center text-white">
              {item.icon}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SocialMediaBar;
