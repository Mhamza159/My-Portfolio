import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast, ToastContainer } from "react-toastify";
import { Copy, Check, Mail, Send, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalData } from "../data/personal";

export const Contact = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    toast.info("Email copied to clipboard! 📋", {
      position: "top-right",
      autoClose: 2000,
      theme: "dark",
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.sendForm(
        personalData.emailjs.serviceId,
        personalData.emailjs.templateId,
        formRef.current,
        personalData.emailjs.publicKey
      );

      toast.success("Message dispatched successfully! 🚀", {
        position: "top-right",
        theme: "dark",
      });

      setFormData({
        user_name: "",
        user_email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error("EmailJS Error:", err);
      toast.error("Failed to send message. Please reach out directly via email.", {
        position: "top-right",
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 px-6 z-10 max-w-6xl mx-auto">
      <ToastContainer />

      {/* Big Gradient Headline */}
      <div className="flex flex-col items-center mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/20 text-[#06b6d4] text-xs font-mono uppercase tracking-wider mb-3">
          <Sparkles size={14} />
          <span>Get in Touch</span>
        </div>
        <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4">
          Let’s Work <span className="text-gradient">Together</span>
        </h2>
        <p className="max-w-xl text-base text-[#8b92a8]">
          Have an exciting project, full-stack MERN role, or collaboration in mind? Drop a message and let’s build something extraordinary.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Contact Info & Socials */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="glass-panel p-8 rounded-3xl border border-white/10">
            <h3 className="font-display text-xl font-bold text-white mb-4">
              Direct Contact
            </h3>
            <p className="text-sm text-[#8b92a8] mb-6 leading-relaxed">
              I am open to full-time engineering positions, freelance software contracts, and high-impact web design ventures.
            </p>

            {/* Email Card with Copy Action */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-[#06b6d4]/40 transition group">
              <a
                href={`mailto:${personalData.email}`}
                className="flex items-center gap-3 overflow-hidden"
              >
                <div className="p-3 rounded-xl bg-[#06b6d4]/10 text-[#06b6d4] flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div className="truncate">
                  <span className="text-xs text-[#8b92a8] block">Email Address</span>
                  <span className="text-sm font-medium text-white group-hover:text-[#06b6d4] transition truncate block">
                    {personalData.email}
                  </span>
                </div>
              </a>

              <button
                onClick={handleCopyEmail}
                aria-label="Copy Email Address"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#8b92a8] hover:text-white transition ml-2 flex-shrink-0"
              >
                {copied ? <Check size={16} className="text-[#06b6d4]" /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="flex gap-4">
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 glass-panel p-4 rounded-2xl flex items-center justify-center gap-2 border border-white/10 hover:border-white/30 text-[#8b92a8] hover:text-white transition"
            >
              <FaGithub size={20} />
              <span className="text-sm font-medium">GitHub</span>
            </a>
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 glass-panel p-4 rounded-2xl flex items-center justify-center gap-2 border border-white/10 hover:border-[#7c3aed]/40 text-[#8b92a8] hover:text-white transition"
            >
              <FaLinkedin size={20} />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right Side: Interactive Form */}
        <div className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="relative">
                <input
                  type="text"
                  name="user_name"
                  id="user_name"
                  required
                  value={formData.user_name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-[#525870] focus:outline-none focus:border-[#7c3aed] transition"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  name="user_email"
                  id="user_email"
                  required
                  value={formData.user_email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-[#525870] focus:outline-none focus:border-[#7c3aed] transition"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="relative">
              <input
                type="text"
                name="subject"
                id="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Subject"
                className="w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-[#525870] focus:outline-none focus:border-[#7c3aed] transition"
              />
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                name="message"
                id="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or inquiry..."
                className="w-full px-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-[#525870] focus:outline-none focus:border-[#7c3aed] transition resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] hover:opacity-90 disabled:opacity-50 transition shadow-[0_0_30px_rgba(124,58,237,0.35)] flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
