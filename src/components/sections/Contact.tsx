"use client";

import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

export function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const subject = (form.elements.namedItem("subject") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const mailtoLink = `mailto:tanishqfarkya2004@gmail.com?subject=${encodeURIComponent(
      subject || "Portfolio Contact"
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-24 bg-[#0d131a]">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-muted max-w-2xl text-lg mx-auto">
            Looking for a developer to build scalable applications? Let's discuss your next project.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">

          {/* Contact Info */}
          <div className="md:col-span-2 space-y-6">
            <Card className="h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-white mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">

                {/* Email */}
                <Link
                  href="mailto:tanishqfarkya2004@gmail.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="text-muted group-hover:text-primary transition-colors" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-muted font-medium">Email</p>
                    <p className="text-white font-medium group-hover:text-primary transition-colors">
                      tanishqfarkya2004@gmail.com
                    </p>
                  </div>
                </Link>

                {/* GitHub */}
                <Link
                  href="https://github.com/Champvasu"
                  target="_blank"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <FaGithub className="text-muted group-hover:text-primary transition-colors" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-muted font-medium">GitHub</p>
                    <p className="text-white font-medium group-hover:text-primary transition-colors">
                      github.com/Champvasu
                    </p>
                  </div>
                </Link>

                {/* LinkedIn */}
                <Link
                  href="https://www.linkedin.com/in/tanishq-farkya-a97945290/"
                  target="_blank"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <FaLinkedin className="text-muted group-hover:text-primary transition-colors" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-muted font-medium">LinkedIn</p>
                    <p className="text-white font-medium group-hover:text-primary transition-colors">
                      linkedin.com/in/tanishq-farkya
                    </p>
                  </div>
                </Link>

              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3">
            <Card>
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name + Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <input
                    type="text"
                    name="name"
                    required
                    aria-label="Full Name"
                    placeholder="Full Name"
                    className="w-full bg-[#0B0F14] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    aria-label="Email Address"
                    placeholder="Email Address"
                    className="w-full bg-[#0B0F14] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                  />

                </div>

                {/* Subject */}
                <input
                  type="text"
                  name="subject"
                  aria-label="Subject"
                  placeholder="Subject"
                  className="w-full bg-[#0B0F14] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                />

                {/* Message */}
                <textarea
                  name="message"
                  rows={5}
                  required
                  aria-label="Message"
                  placeholder="Tell me about your project..."
                  className="w-full bg-[#0B0F14] border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary resize-none"
                />

                {/* Button */}
                <div className="flex flex-col gap-2">
                  <Button type="submit" size="lg" className="w-full group">
                    Send Message
                    <Send className="ml-2 h-4 w-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                  </Button>

                </div>

              </form>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
}