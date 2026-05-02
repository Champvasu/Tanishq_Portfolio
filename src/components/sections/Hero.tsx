import { Button } from "../ui/Button";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-background">
      {/* Subtle Grid Background Pattern */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">

          {/* LEFT SIDE: Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 lg:pt-32">

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span>Available for work</span>
            </div>

            <h2 className="text-xl md:text-2xl font-medium text-muted mb-3 tracking-wide">
              I'm <span className="text-white font-bold">Tanishq Farkya</span>, a Full Stack Developer
            </h2>

            <p className="text-lg md:text-xl text-muted max-w-2xl mb-10 leading-relaxed">
              I build full-stack applications that go beyond basic CRUD — combining scalable backend systems with intelligent AI features. From designing REST APIs and implementing secure authentication (JWT, RBAC, OAuth) to integrating LLMs for real-world use cases, I focus on building systems that are fast, reliable, and production-ready.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 w-full sm:w-auto">
              <Link href="#projects" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto group">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="#contact" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto hover:shadow-[0_0_15px_rgba(182,255,0,0.2)]">
                  Contact Me
                </Button>
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-6 lg:mb-0">
              <Link href="https://github.com/Champvasu" target="_blank" aria-label="GitHub" className="w-12 h-12 rounded-full border-2 border-primary text-primary flex items-center justify-center transition-all duration-300 hover:bg-primary hover:text-black hover:shadow-[0_0_20px_rgba(182,255,0,0.5)]">
                <FaGithub size={20} />
              </Link>
              <Link href="https://www.linkedin.com/in/tanishq-farkya-a97945290/" target="_blank" aria-label="LinkedIn" className="w-12 h-12 rounded-full border-2 border-primary text-primary flex items-center justify-center transition-all duration-300 hover:bg-primary hover:text-black hover:shadow-[0_0_20px_rgba(182,255,0,0.5)]">
                <FaLinkedin size={20} />
              </Link>
            </div>

          </div>

          {/* RIGHT SIDE: Profile Image */}
          <div className="relative flex justify-center items-center order-1 lg:order-2 mt-8 lg:mt-0">
            {/* Neon Ring / Glow Effect */}
            <div className="absolute inset-0 max-w-[280px] max-h-[280px] md:max-w-[400px] md:max-h-[400px] m-auto rounded-full border-2 border-primary/30 blur-[4px]"></div>
            <div className="absolute inset-0 max-w-[300px] max-h-[300px] md:max-w-[420px] md:max-h-[420px] m-auto rounded-full border border-primary/10 animate-[spin_10s_linear_infinite]"></div>

            {/* Glowing Semi-circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] md:w-[380px] md:h-[380px] rounded-full bg-primary/20 blur-[60px] md:blur-[80px] -z-10"></div>

            {/* Profile Image Frame */}
            <div className="relative w-[240px] h-[240px] md:w-[360px] md:h-[360px] rounded-full p-2 border-2 border-primary/50 bg-[#0B0F14] shadow-[0_0_40px_rgba(182,255,0,0.15)] overflow-hidden group">
              <div className="absolute inset-0 border-[4px] border-transparent border-t-primary rounded-full transition-transform duration-1000 group-hover:rotate-180"></div>
              <div className="w-full h-full rounded-full overflow-hidden relative bg-gray-900">
                <Image
                  src="/profile.png"
                  alt="Tanishq Farkya"
                  fill
                  sizes="(max-width: 768px) 240px, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
