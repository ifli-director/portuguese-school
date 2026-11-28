"use client"
import { Facebook, Instagram, Youtube, Linkedin, Mail, MapPin, Phone, ArrowUp } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      console.log('Newsletter signup:', newsletterEmail);
      setShowSuccess(true);
      setNewsletterEmail("");
      setIsSubmitting(false);
      
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Facebook, href: "https://web.facebook.com/iflimmersion", label: "Facebook", color: "hover:bg-blue-500" },
    { icon: Instagram, href: "https://www.instagram.com/iflimmersion/", label: "Instagram", color: "hover:bg-pink-500" },
    { icon: Youtube, href: "https://www.youtube.com/channel/UC_8Xi94QukzHuN7X4SEMHUA", label: "YouTube", color: "hover:bg-red-500" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/iflimmersion/", label: "LinkedIn", color: "hover:bg-blue-600" }
  ];

  const quickLinks = [
    { label: "About the IFLI Immersion Experiences", href: "#about" },
    { label: "Benefits", href: "#benefits" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" }
  ];



  return (
    <footer className="relative bg-linear-to-b from-white to-[#F5F6F7] border-t border-[#E3E5E8]" data-testid="footer">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-[#1F6A5C] via-[#FF8A5C] to-[#1F6A5C]" />

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Image
                src="/ifli-logo-on-light.png"
                alt="IFLI Languages"
                width={220}
                height={91}
                className="h-14 w-auto"
              />
            </motion.div>
            <p className="text-[#4A5D78] mb-6 leading-relaxed">
            Learn European Portuguese fast with live online sessions, inspiring Portuguese facilitators, and a global community.
            </p>
            
            {/* Social Links */}
          {/* Social Links */}
<div className="flex gap-3">
  {socialLinks.map((social, index) => {
    const IconComponent = social.icon;
    return (
      <motion.div
        key={social.label}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.9 }}
      >
        <Link
          href={social.href}
          aria-label={social.label}
          className={`block p-3 bg-white border-2 border-[#E3E5E8] rounded-xl transition-all duration-300 ${social.color} hover:text-white hover:border-transparent group`}
          data-testid={`button-social-${social.label.toLowerCase()}`}
        >
          <IconComponent className="w-5 h-5 text-[#1E3E71] group-hover:text-white transition-colors" />
        </Link>
      </motion.div>
    );
  })}
</div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-bold text-lg mb-6 text-[#1E3E71]">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                >
                  <a 
                    href={link.href} 
                    className="text-[#4A5D78] hover:text-[#1F6A5C] transition-colors flex items-center gap-2 group"
                    data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E3E5E8] group-hover:bg-[#1F6A5C] transition-colors" />
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-bold text-lg mb-6 text-[#1E3E71]">Contact Us</h4>
            <ul className="space-y-4">

{/* PHONE */}
<motion.li
  className="flex items-start gap-3"
  initial={{ opacity: 0, x: -10 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.3 }}
>
  <div className="w-10 h-10 rounded-xl bg-[#1F6A5C]/10 flex items-center justify-center shrink-0">
    <Phone className="w-5 h-5 text-[#1F6A5C]" />
  </div>

  <Link
  href="https://wa.me/351933292112"
  className="text-[#4A5D78] text-sm hover:text-[#1F6A5C] transition"
>
  +351 933 292 112
</Link>

</motion.li>

{/* EMAIL */}
<motion.li
  className="flex items-start gap-3"
  initial={{ opacity: 0, x: -10 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.35 }}
>
  <div className="w-10 h-10 rounded-xl bg-[#1F6A5C]/10 flex items-center justify-center shrink-0">
    <Mail className="w-5 h-5 text-[#1F6A5C]" />
  </div>

  <Link
    href="mailto:hello@iflilanguages.com"
    className="text-[#4A5D78] text-sm hover:text-[#1F6A5C] transition"
  >
   hello@iflilanguages.com
  </Link>
</motion.li>
</ul>
          </motion.div>
    
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-[#E3E5E8] pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-2 text-sm text-[#4A5D78]">
              <p>© 2027 IFLI. All rights reserved.</p>
              <span className="hidden sm:inline">•</span>
              <Link
                href="https://www.nextdigits.ma/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl transition-opacity hover:opacity-80"
              >
                <Image
                  src="/nextdigits-logo.png"
                  alt=""
                  width={42}
                  height={27}
                  className="h-8 w-auto rounded-md"
                />
                <span className="flex flex-col items-start leading-none">
                  <span className="text-sm font-bold tracking-tight text-[#071B3E]">
                    Next Digits
                  </span>
                  <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-[#4C86F7]">
                    Build · Automate · Scale
                  </span>
                </span>
              </Link>
            </div>
            
            {/* <div className="flex flex-wrap gap-6 text-sm">
              <a href="#privacy" className="text-[#4A5D78] hover:text-[#1E3E71] transition-colors" data-testid="link-privacy">
                Privacy Policy
              </a>
              <a href="#terms" className="text-[#4A5D78] hover:text-[#1E3E71] transition-colors" data-testid="link-terms">
                Terms of Service
              </a>
              <a href="#refund" className="text-[#4A5D78] hover:text-[#1E3E71] transition-colors" data-testid="link-refund">
                Refund Policy
              </a>
            </div> */}
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        id="btn-scroll-top"
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-4 bg-linear-to-r from-[#1F6A5C] to-[#174F45] text-white rounded-full shadow-lg hover:shadow-xl transition-all z-40"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp className="w-6 h-6" />
      </motion.button>
    </footer>
  );
}
