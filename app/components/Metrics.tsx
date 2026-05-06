"use client";

const metrics = [
  { value: "2500+", label: "Stores Protected" },
  { value: "$100M+", label: "Revenue Processed" },
  { value: "100+", label: "Countries Served" },
  { value: "8 Years", label: "In The Game" },
];

export default function Metrics() {
  return (
    <section className="w-full py-8">
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center divide-x divide-white/20">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="flex flex-col items-center px-8 py-4 min-w-[200px]"
            >
              <span
                className="text-white font-medium leading-none mb-1"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "30px",
                }}
              >
                {metric.value}
              </span>
              <span
                className="text-[#DFE5F9] text-[12px] font-normal text-center"
                style={{ fontFamily: "Prosto One, cursive" }}
              >
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
