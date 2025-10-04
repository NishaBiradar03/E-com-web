import React from "react";
import { FaLeaf, FaIndustry, FaAward, FaTruck } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "Sourcing",
    desc: "It is a long established fact that a reader",
    icon: <FaLeaf />,
  },
  {
    id: 2,
    title: "Manufacturing",
    desc: "It is a long established fact that a reader",
    icon: <FaIndustry />,
  },
  {
    id: 3,
    title: "Quality Control",
    desc: "It is a long established fact that a reader",
    icon: <FaAward />,
  },
  {
    id: 4,
    title: "Logistics",
    desc: "It is a long established fact that a reader",
    icon: <FaTruck />,
  },
];

const Process = () => {
  return (
    <section className="py-20 max-w-[1400px] mx-auto px-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
        {steps.map((step) => (
          <div
            key={step.id}
            className="flex flex-col items-center gap-4"
          >
            {/* Step Number */}
            <div className="w-16 h-16 flex items-center justify-center rounded-full border-2 border-dashed border-zinc-600 text-2xl font-bold">
              {step.id}
            </div>

            {/* Icon */}
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-orange-500 text-white text-2xl">
              {step.icon}
            </div>

            {/* Title & Description */}
            <h3 className="font-bold text-lg text-zinc-800">{step.title}</h3>
            <p className="text-zinc-600">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
