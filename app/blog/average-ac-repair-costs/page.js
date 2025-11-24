import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage:
              'url("/homeguide-bryant-air-conditioner-cost-by-series-chart.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Average AC Repair Costs
          </h1>
          <p className="text-[18px]">
            Air conditioner repairs can range in cost depending on the type of
            repair, the type of AC unit, and the severity of the issue. Below is
            a general guide to what you might expect to pay for common AC
            repairs.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            1. Common AC Repairs and Their Costs
          </h3>
          <ul className="list-disc pl-8 text-[18px]">
            <li>Replacing a filter: $50 - $100</li>
            <li>Thermostat replacement: $100 - $300</li>
            <li>Fixing refrigerant leaks: $200 - $1,500</li>
            <li>Replacing a compressor: $1,000 - $2,500</li>
            <li>Fixing electrical issues: $150 - $300</li>
            <li>Replacing a fan motor: $300 - $600</li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            2. Average Costs by AC Type
          </h3>
          <ul className="list-disc pl-8 text-[18px]">
            <li>
              Central Air Conditioning: $100 - $500 for minor repairs, $500 -
              $1,500 for major repairs
            </li>
            <li>
              Ductless Mini-Split Systems: $200 - $1,000 depending on the issue
            </li>
            <li>Window Units: $50 - $300</li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Tips to Reduce AC Repair Costs
          </h3>
          <p className="text-[18px]">
            While some repairs are unavoidable, there are several ways to
            minimize costs and extend the life of your air conditioning unit:
          </p>
          <ul className="list-disc pl-8 text-[18px]">
            <li>
              <strong>Regular Maintenance:</strong> Simple tasks like cleaning
              filters and coils can prevent many common problems and keep your
              AC running efficiently.
            </li>
            <li>
              <strong>Prompt Repairs:</strong> Addressing small issues early on
              can prevent larger, more expensive problems later.
            </li>
            <li>
              <strong>Warranty Coverage:</strong> Check if your AC unit is still
              under warranty. Many manufacturers offer warranties that cover
              parts and sometimes labor for a certain period.
            </li>
            <li>
              <strong>Energy Efficiency Upgrades:</strong> Upgrading to a more
              energy-efficient unit can save money in the long run through
              reduced energy bills and fewer repairs.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Factors Affecting AC Repair Costs
          </h3>
          <p className="text-[18px]">
            Several factors can influence the overall cost of repairing your air
            conditioner:
          </p>
          <ul className="list-disc pl-8 text-[18px]">
            <li>
              <strong>Type of Problem:</strong> Simple repairs, like replacing a
              filter or thermostat, will generally cost less than more complex
              repairs like fixing refrigerant leaks or replacing a compressor.
            </li>
            <li>
              <strong>Type of AC Unit:</strong> Central air conditioning
              systems, ductless mini-split systems, and window units each have
              different repair needs and costs.
            </li>
            <li>
              <strong>Age of the AC Unit:</strong> Older units may cost more to
              repair due to difficulty in finding parts and the increased
              likelihood of multiple components needing attention.
            </li>
            <li>
              <strong>Labor Costs:</strong> Labor costs vary depending on your
              location and the experience of the technician. In some areas,
              labor can be more expensive due to higher living costs or demand
              for skilled professionals.
            </li>
          </ul>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Conclusion
          </h2>
          <p className="text-[18px]">
            Understanding the average costs of AC repairs can help you budget
            for maintenance and avoid unexpected expenses. Regular maintenance
            and prompt repairs can reduce the need for costly fixes. If you're
            looking for expert AC repair services, contact EverCool Mechanical
            today.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
