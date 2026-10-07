import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalData } from "../data/personal";
import { smoothScrollTo } from "../hooks/useLenis";

export const Footer = () => {
  const scrollToTop = () => {
    smoothScrollTo(0);
  };

  return (
    <footer className="relative py-12 px-6 border-t border-white/5 bg-[#05060f] z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#8b92a8]">
        {/* Brand & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
          <span className="font-display font-bold text-white tracking-tight">
            {personalData.name}
          </span>
          <span className="hidden sm:inline text-[#525870]">•</span>
          <span>© {personalData.copyrightYear} All rights reserved.</span>
          <span className="hidden sm:inline text-[#525870]">•</span>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#06b6d4]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] animate-pulse" />
            <span>MERN Stack Architecture</span>
          </span>
        </div>

        {/* Social Icons & Back to top */}
        <div className="flex items-center gap-4">
          <a
            href={personalData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full text-[#8b92a8] hover:text-white hover:bg-white/5 transition"
          >
            <FaGithub size={17} />
          </a>
          <a
            href={personalData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full text-[#8b92a8] hover:text-white hover:bg-white/5 transition"
          >
            <FaLinkedin size={17} />
          </a>
          <a
            href={`mailto:${personalData.email}`}
            aria-label="Email"
            className="p-2 rounded-full text-[#8b92a8] hover:text-white hover:bg-white/5 transition"
          >
            <Mail size={17} />
          </a>

          <button
            onClick={scrollToTop}
            className="ml-2 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white hover:border-[#7c3aed] transition"
          >
            <span>Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};
