import { ArrowUp } from "lucide-react";
import { personalData } from "../data/personal";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-12 px-6 border-t border-white/5 bg-[#05060f] z-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-[#8b92a8]">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-white tracking-tight">
            {personalData.name}
          </span>
          <span>•</span>
          <span>© {personalData.copyrightYear} All rights reserved.</span>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white hover:border-[#7c3aed] transition"
        >
          <span>Back to Top</span>
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
};
