"use client";

import Link from "next/link";
import {
  FaYoutube,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaSlack,
} from "react-icons/fa";

const socialLinks = [
  {
    title: "YouTube",
    href: "https://youtube.com/",
    icon: FaYoutube,
  },
  {
    title: "GitHub",
    href: "https://github.com/",
    icon: FaGithub,
  },
  {
    title: "LinkedIn",
    href: "https://linkedin.com/",
    icon: FaLinkedin,
  },
  {
    title: "Facebook",
    href: "https://facebook.com/",
    icon: FaFacebook,
  },
  {
    title: "Slack",
    href: "https://slack.com/",
    icon: FaSlack,
  },
];

function SocialMedia() {
  return (
    <div className="mt-8">
      <h3 className="mb-4 text-lg font-semibold text-white">
        Follow Us
      </h3>

      <div className="flex items-center gap-4 flex-wrap">
        {socialLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              target="_blank"
              title={item.title}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:scale-110 hover:border-green-500 hover:bg-green-500 hover:text-white"
            >
              <Icon className="text-xl" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default SocialMedia;
