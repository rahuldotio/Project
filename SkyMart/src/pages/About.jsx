
import React, { useContext } from "react";


import {
  Zap,
  Package,
  Users,
  Star,
  Truck,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { useNavigate } from "react-router";
import { ProductContext } from "../context/ProductContext";

const stats = [
  { icon: Package, value: "20K+", label: "Products" },
  { icon: Users, value: "50K+", label: "Happy Customers" },
  { icon: Star, value: "4.9", label: "Avg. Rating" },
  { icon: Truck, value: "99%", label: "On-time Delivery" },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Trust",
    description:
      "Every product is verified for quality and authenticity before listing.",
  },
  {
    icon: Truck,
    title: "Speed",
    description:
      "We obsess over delivery times so your orders arrive when promised.",
  },
  {
    icon: HeartHandshake,
    title: "Community",
    description:
      "Built around real customer feedback, not just business metrics.",
  },
  {
    icon: Star,
    title: "Quality",
    description:
      "We curate the best — no filler, no junk, just great products.",
  },
];

const team = [
  {
    initial: "A",
    name: "Aryan Shah",
    role: "Founder & CEO",
    color: "bg-lime-400 text-black",
  },
  {
    initial: "P",
    name: "Priya Mehta",
    role: "Head of Product",
    color: "bg-blue-500",
  },
  {
    initial: "R",
    name: "Rohan Verma",
    role: "Lead Engineer",
    color: "bg-purple-500",
  },
  {
    initial: "S",
    name: "Sneha Kapoor",
    role: "Design Director",
    color: "bg-rose-500",
  },
];


const  About =()=> {
  const navigate = useNavigate()
 const {handleBrowserProduct} = useContext(ProductContext)
  return (
    <main className="min-h-screen bg-[#0c0c0c] py-5 px-5  text-white">

      {/* Hero */}
      <section className="mx-auto mb-11 max-w-xl text-center">
        <div className="mx-auto mb-4 flex h-15 w-15 items-center justify-center rounded-2xl bg-lime-400 text-black transition-all duration-300 hover:-translate-y-2">
          <Zap size={23} fill="currentColor" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-6xl transition-all duration-300 hover:-translate-y-2">
          About <span className="text-lime-400">SkyMart</span>
        </h1>

        <p className="mx-auto mt-3 max-w-md text-xs leading-5 text-gray-500 sm:text-sm transition-transform duration-300 hover: scale-y-100">
          SkyMart is a next-generation e-commerce platform built to
          make online shopping fast, fair, and enjoyable — for everyone.
        </p>
      </section>

      {/* Statistics */}
      <section className="mx-auto grid max-w-[670px] grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex min-h-[85px] flex-col items-center justify-center rounded-xl border border-white/60 bg-[#111111] p-3 transition hover:border-lime-400/60"
          >
            <Icon size={16} className="mb-2 text-lime-400" />
            <h3 className="text-base font-semibold">{value}</h3>
            <p className="mt-1 text-[10px] text-gray-500">{label}</p>
          </div>
        ))}
      </section>

      {/* Our Story */}
      <section className="mx-auto mt-11 max-w-[670px]">
        <div className="rounded-2xl border border-white/60 bg-[#111111] p-6 sm:p-7">
          <h2 className="mb-3 text-base font-semibold">Our Story</h2>

          <div className="space-y-3 text-[14px] leading-[1.8] text-gray-400">
            <p>
              SkyMart started in 2022 as a small side project — two
              engineers tired of bloated, slow e-commerce experiences.
              We asked ourselves: what if shopping online was actually
              <i> enjoyable?</i>
            </p>

            <p>
              Three years later, SkyMart serves over 50,000 customers
              across the country. We stock electronics, fashion, jewelry,
              and everyday essentials — all at prices that don't require
              a second mortgage.
            </p>

            <p>
              We're still the same team at heart: obsessed with speed,
              transparency, and making you feel good about every purchase
              you make here.
            </p>
          </div>
        </div>
      </section>

      {/* What We Stand For */}
      <section className="mx-auto mt-8 max-w-[670px]">
        <h2 className="mb-4 text-center text-xl font-semibold">
          What We Stand For
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex min-h-[87px]  gap-3 rounded-xl border border-white/60 bg-[#111111] p-8  transition hover:border-lime-400/50"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-lime-400/10 text-lime-400">
                <Icon size={20} />
              </div>

              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-[14px] leading-[1.7] text-gray-500">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Meet the Team */}
      <section className="mx-auto mt-8 max-w-[670px]">
        <h2 className="mb-4 text-center text-xl font-semibold">
          Meet the Team
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {team.map((person) => (
            <div
              key={person.name}
              className="flex min-h-[98px] flex-col items-center justify-center rounded-xl border border-white/60 bg-[#111111] p-3 transition hover:border-lime-400/50"
            >
              <div
                className={`mb-2 flex h-8 w-8 items-center justify-center rounded-xl text-xl font-semibold ${person.color}`}
              >
                {person.initial}
              </div>

              <h3 className="text-[13px] font-medium">
                {person.name}
              </h3>

              <p className="mt-1 text-[11px] text-gray-500">
                {person.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA - UI only */}
      <section className="mx-auto mb-10 mt-8 max-w-[670px]">
        <div className="rounded-2xl border border-lime-400/15 bg-[#10110c] px-5 py-7 text-center">
          <h2 className="text-lg font-semibold">Ready to shop?</h2>

          <p className="mt-2 text-[13px] text-gray-500">
            Explore thousands of products at unbeatable prices.
          </p>

          <div
          onClick={()=> {handleBrowserProduct; navigate("/main/shop")}}
          className="mx-auto mt-4 inline-flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-[11px] font-semibold text-black cursor-pointer">
            Browse Products <span>→</span>
          </div>
        </div>
      </section>

    </main>
  );
}
export default About;