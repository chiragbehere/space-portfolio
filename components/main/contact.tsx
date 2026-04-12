"use client";

import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";

export const Contact = () => {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 w-full"
      id="contact"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-full flex flex-col items-center justify-center"
      >
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]] mb-[20px]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">Get in touch</h1>
        </motion.div>

        <motion.h2
          variants={slideInFromLeft(0.5)}
          className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-4"
        >
          Contact Me
        </motion.h2>

        <motion.p
          variants={slideInFromRight(0.5)}
          className="text-gray-400 text-center max-w-[600px] mb-10 px-4"
        >
          Feel free to reach out — whether it&apos;s a project, collaboration,
          or just a friendly hello. I&apos;d love to hear from you!
        </motion.p>

        <motion.div
          variants={slideInFromLeft(0.8)}
          className="flex flex-col md:flex-row gap-6 items-center justify-center flex-wrap"
        >
          {/* Email */}
          <a
            href="mailto:chirag45behere@gmail.com"
            className="group flex items-center gap-3 px-8 py-4 rounded-xl border border-[#7042f88b] bg-[#0300145e] hover:bg-[#7042f820] transition-all duration-300 hover:scale-105"
          >
            <svg
              className="w-6 h-6 text-purple-400 group-hover:text-cyan-400 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className="text-gray-200 group-hover:text-white transition-colors">
              chirag45behere@gmail.com
            </span>
          </a>

          {/* Phone */}
          <a
            href="tel:+917083663914"
            className="group flex items-center gap-3 px-8 py-4 rounded-xl border border-[#7042f88b] bg-[#0300145e] hover:bg-[#7042f820] transition-all duration-300 hover:scale-105"
          >
            <svg
              className="w-6 h-6 text-purple-400 group-hover:text-cyan-400 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className="text-gray-200 group-hover:text-white transition-colors">
              +91 7083663914
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/chirag-behere"
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center gap-3 px-8 py-4 rounded-xl border border-[#7042f88b] bg-[#0300145e] hover:bg-[#7042f820] transition-all duration-300 hover:scale-105"
          >
            <svg
              className="w-6 h-6 text-purple-400 group-hover:text-cyan-400 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            <span className="text-gray-200 group-hover:text-white transition-colors">
              LinkedIn Profile
            </span>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/chirag_behere"
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center gap-3 px-8 py-4 rounded-xl border border-[#7042f88b] bg-[#0300145e] hover:bg-[#7042f820] transition-all duration-300 hover:scale-105"
          >
            <svg
              className="w-6 h-6 text-purple-400 group-hover:text-cyan-400 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            <span className="text-gray-200 group-hover:text-white transition-colors">
              @chirag_behere
            </span>
          </a>
        </motion.div>

        {/* Location */}
        <motion.div
          variants={slideInFromLeft(1.0)}
          className="flex items-center gap-2 mt-10 text-gray-400"
        >
          <svg
            className="w-5 h-5 text-purple-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span>Shirpur, Maharashtra, India</span>
        </motion.div>
      </motion.div>
    </div>
  );
};
