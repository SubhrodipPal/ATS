"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCpu,
  FiTarget,
  FiCalendar,
  FiCode,
  FiLayout,
  FiPieChart,
  FiFileText,
  FiMail,
  FiMenu,
  FiX,
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiStar,
} from "react-icons/fi";

const Features = [
  {
    icon: FiCpu,
    title: "AI Resume Screening",
    desc: "Automatically parse and score resumes based on job requirements.",
  },
  {
    icon: FiTarget,
    title: "Smart Job Matching",
    desc: "Find the best candidates for your open roles with semantic matching.",
  },
  {
    icon: FiCalendar,
    title: "Interview Scheduler",
    desc: "Automate interview scheduling and avoid calendar conflicts.",
  },
  {
    icon: FiCode,
    title: "Coding Assessments",
    desc: "Evaluate technical skills with built-in coding tests.",
  },
  {
    icon: FiLayout,
    title: "Kanban Pipeline",
    desc: "Visualize your hiring process with an intuitive drag-and-drop board.",
  },
  {
    icon: FiPieChart,
    title: "Analytics Dashboard",
    desc: "Track key hiring metrics, time-to-hire, and source quality.",
  },
  {
    icon: FiFileText,
    title: "Offer Management",
    desc: "Generate and track digital offer letters effortlessly.",
  },
  {
    icon: FiMail,
    title: "Email Automation",
    desc: "Keep candidates engaged with automated email sequences.",
  },
];

const Steps = [
  { title: "Post a Job", desc: "Create detailed job listings in minutes." },
  {
    title: "AI Screens Candidates",
    desc: "Our AI analyzes and ranks applicants instantly.",
  },
  {
    title: "Hire the Best",
    desc: "Interview top matches and make offers fast.",
  },
];

const Testimonials = [
  {
    name: "Sarah Jenkins",
    role: "HR Director",
    company: "TechFlow",
    quote:
      "HireSmart transformed our hiring process. We reduced time-to-hire by 40% in just one month.",
    initials: "SJ",
    color: "bg-blue-500",
  },
  {
    name: "Michael Chen",
    role: "Recruiting Lead",
    company: "Innovate Inc",
    quote:
      "The AI screening is incredibly accurate. It surfaces the best candidates that we might have missed otherwise.",
    initials: "MC",
    color: "bg-purple-500",
  },
  {
    name: "Elena Rodriguez",
    role: "Founder",
    company: "StartupX",
    quote:
      "As a small team, we needed an ATS that does the heavy lifting. HireSmart is exactly what we were looking for.",
    initials: "ER",
    color: "bg-indigo-500",
  },
];

const FAQs = [
  {
    q: "How does the AI resume screening work?",
    a: "Our AI uses natural language processing to understand the context of resumes and match them against your specific job requirements, scoring candidates on relevance.",
  },
  {
    q: "Can I integrate HireSmart with my existing tools?",
    a: "Yes! We offer integrations with popular calendars, email providers, and HRIS systems on our Professional and Enterprise plans.",
  },
  {
    q: "Is there a limit to how many users I can add?",
    a: "No, you can add unlimited team members across all pricing tiers to collaborate on hiring.",
  },
  {
    q: "Do you offer a free trial?",
    a: "We have a forever-free Starter plan that lets you experience the core features before upgrading.",
  },
  {
    q: "Is candidate data secure?",
    a: "Absolutely. We use enterprise-grade encryption and comply with GDPR and CCPA regulations to keep your data safe.",
  },
  {
    q: "Can I customize the hiring pipeline?",
    a: "Yes, you can create custom stages in your Kanban pipeline to match your exact workflow.",
  },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 glass border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <Link
                href="/"
                className="text-2xl font-bold tracking-tighter gradient-text"
              >
                HireSmart
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="#features"
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Features
              </Link>
              <Link
                href="#pricing"
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="#faq"
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                FAQ
              </Link>
              <Link
                href="#contact"
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Contact
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Link
                href="/login"
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_rgba(79,70,229,0.5)]"
              >
                Get Started
              </Link>
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-300 hover:text-white"
              >
                {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-white/10"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                <Link
                  href="#features"
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5"
                >
                  Features
                </Link>
                <Link
                  href="#pricing"
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5"
                >
                  Pricing
                </Link>
                <Link
                  href="#faq"
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5"
                >
                  FAQ
                </Link>
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                  <Link
                    href="/login"
                    className="block text-center px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    className="block text-center px-3 py-2 rounded-full text-base font-medium bg-primary-600 text-white"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow"
          style={{ animationDelay: "1s" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
              Hire Smarter with <br className="hidden md:block" />
              <span className="gradient-text">AI-Powered Recruitment</span>
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-10">
              Transform your hiring process. Identify top talent instantly,
              automate tedious tasks, and build your dream team faster than ever
              before.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
              <Link
                href="/register"
                className="bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_30px_rgba(79,70,229,0.6)]"
              >
                Get Started Free
              </Link>
              <button className="glass hover:bg-white/10 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all flex items-center justify-center gap-2">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-10">
              {[
                { label: "Hires Made", value: "10K+" },
                { label: "Companies", value: "500+" },
                { label: "Satisfaction", value: "99%" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-400 font-medium uppercase tracking-wider text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-900/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Everything you need to{" "}
              <span className="gradient-text">scale</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Powerful tools designed to automate your workflow and bring the
              best candidates to the surface.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-6 rounded-2xl card-hover relative group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <feature.icon className="w-10 h-10 text-primary-400 mb-4" />
                <h3 className="text-xl font-bold mb-2 text-white">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              How it <span className="gradient-text">works</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              A streamlined process from job posting to offer letter.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-start gap-8 md:gap-4 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary-600/20 via-primary-500/50 to-primary-600/20 -z-10 transform -translate-y-1/2" />

            {Steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="flex-1 flex flex-col items-center text-center relative"
              >
                <div className="w-16 h-16 rounded-full bg-slate-900 border-2 border-primary-500 flex items-center justify-center text-2xl font-bold text-white mb-6 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                  {idx + 1}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {step.title}
                </h3>
                <p className="text-slate-400">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Loved by <span className="gradient-text">HR teams</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              See what our customers have to say about HireSmart.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="glass-card p-8 rounded-2xl flex flex-col"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className="fill-yellow-400 text-yellow-400 w-5 h-5"
                    />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-8 flex-grow">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${t.color}`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-sm text-slate-400">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Simple, transparent <span className="gradient-text">pricing</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Choose the perfect plan for your team's needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {/* Starter */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl"
            >
              <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
              <div className="text-4xl font-extrabold text-white mb-6">
                Free
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  "5 Active Jobs",
                  "50 Candidates/job",
                  "Basic Pipeline",
                  "Email Support",
                ].map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-slate-300"
                  >
                    <FiCheck className="text-primary-400" /> {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full font-semibold border border-white/20 hover:bg-white/5 transition-colors">
                Start Free
              </button>
            </motion.div>

            {/* Professional */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-b from-primary-900/50 to-primary-950 p-8 rounded-3xl border border-primary-500/50 relative shadow-[0_0_30px_rgba(79,70,229,0.2)] transform md:-translate-y-4"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                POPULAR
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Professional
              </h3>
              <div className="text-4xl font-extrabold text-white mb-1">
                ₹2,999
                <span className="text-lg text-slate-400 font-normal">/mo</span>
              </div>
              <p className="text-sm text-slate-400 mb-6">Billed annually</p>
              <ul className="space-y-4 mb-8">
                {[
                  "25 Active Jobs",
                  "Unlimited Candidates",
                  "AI Resume Screening",
                  "Automated Scheduling",
                  "Analytics Dashboard",
                ].map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-slate-200"
                  >
                    <FiCheck className="text-primary-400" /> {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full font-semibold bg-primary-600 hover:bg-primary-500 text-white transition-all shadow-[0_0_15px_rgba(79,70,229,0.4)]">
                Upgrade Now
              </button>
            </motion.div>

            {/* Enterprise */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl"
            >
              <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
              <div className="text-4xl font-extrabold text-white mb-1">
                ₹9,999
                <span className="text-lg text-slate-400 font-normal">/mo</span>
              </div>
              <p className="text-sm text-slate-400 mb-6">Billed annually</p>
              <ul className="space-y-4 mb-8">
                {[
                  "Unlimited Jobs",
                  "Custom Workflows",
                  "Advanced Integrations",
                  "Dedicated Account Manager",
                  "SLA Support",
                ].map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-slate-300"
                  >
                    <FiCheck className="text-primary-400" /> {feat}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full font-semibold border border-white/20 hover:bg-white/5 transition-colors">
                Contact Sales
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-slate-900/50 relative z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {FAQs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                >
                  <span className="font-semibold text-white">{faq.q}</span>
                  {activeFaq === idx ? (
                    <FiChevronUp className="text-primary-400" />
                  ) : (
                    <FiChevronDown className="text-slate-400" />
                  )}
                </button>
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-4 text-slate-400"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 rounded-3xl opacity-20 blur-xl"></div>
          <div className="bg-gradient-to-br from-slate-900 to-primary-950 border border-primary-500/30 rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl"></div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white relative z-10">
              Ready to Transform Your Hiring?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto relative z-10">
              Join 500+ companies that have revolutionized their recruitment
              process with HireSmart.
            </p>
            <Link
              href="/register"
              className="inline-block bg-white text-primary-900 hover:bg-slate-100 px-8 py-4 rounded-full text-lg font-bold transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] relative z-10"
            >
              Get Started for Free
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-1">
              <Link
                href="/"
                className="text-2xl font-bold tracking-tighter gradient-text mb-4 inline-block"
              >
                HireSmart
              </Link>
              <p className="text-slate-400 text-sm">
                AI-Powered recruitment platform designed to help you find,
                evaluate, and hire top talent faster.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Integrations
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-primary-400 transition-colors"
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} HireSmart Inc. All rights reserved.
            </p>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-500/20 text-slate-400 hover:text-primary-400 cursor-pointer transition-all">
                <FiMail />
              </div>
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-500/20 text-slate-400 hover:text-primary-400 cursor-pointer transition-all">
                <FiTarget />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
