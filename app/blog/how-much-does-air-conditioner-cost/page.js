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
              'url("/images/HowMuchDoesanAirConditionerCost.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            How Much Does an Air Conditioner Cost?
          </h1>

          <p className="text-[18px]">
            An air conditioner can cost between $150 and $7,000. The price
            depends on the type of air conditioner and its features. Here’s a
            simple guide to help you understand what affects the cost.
          </p>

          <h2 className="text-[22px]  mt-4   desktop:text-[36px] font-semibold">
            Cost Breakdown by Size
          </h2>
          <p className="text-[18px]">
            The size of the air conditioner also affects the price. Here’s a
            general cost estimate based on BTU (British Thermal Unit) output:
          </p>
          <ul className="list-disc list-inside">
            <li className="text-[18px]">
              5,000 to 8,000 BTU: $150 to $350 (good for small rooms)
            </li>
            <li className="text-[18px]">
              8,000 to 12,000 BTU: $250 to $600 (suitable for medium-sized
              rooms)
            </li>
            <li className="text-[18px]">
              12,000 to 18,000 BTU: $400 to $800 (best for larger rooms)
            </li>
            <li className="text-[18px]">
              18,000 to 24,000 BTU: $600 to $1,200 (enough for very large rooms)
            </li>
          </ul>

          <h2 className="text-[22px]  mt-4   desktop:text-[36px] font-semibold">
            Factors Affecting Air Conditioner Cost
          </h2>
          <p className="text-[18px]">
            Several things can change the cost of an air conditioner. These
            include the type of unit, installation fees, and extra features.
            Let's look at each factor.
          </p>

          <h3 className="text-[22px] mt-4  desktop:text-[36px] font-semibold">
            Type of Air Conditioner
          </h3>
          <p className="text-[18px]">
            The kind of air conditioner you choose affects the price. Here are
            the most common types:
          </p>

          <h4 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Central Air Conditioner
          </h4>
          <p className="text-[18px]">
            A central air conditioner cools the whole house. It usually costs
            between $3,000 and $7,000, including installation. The price can
            change based on the size of your home and the system's efficiency.
          </p>

          <h4 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Ductless Mini-Split
          </h4>
          <p className="text-[18px]">
            Ductless mini-split systems cool specific areas or rooms. They
            usually cost between $2,000 and $5,000 per unit, including
            installation. These systems save energy and can be placed flexibly.
          </p>

          <h4 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Window Air Conditioner
          </h4>
          <p className="text-[18px]">
            Window air conditioners are cheaper options for cooling single
            rooms. Prices range from $150 to $800, depending on the unit's size
            and features. Installation is easy and can often be done by the
            homeowner.
          </p>

          <h4 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Portable Air Conditioner
          </h4>
          <p className="text-[18px]">
            Portable air conditioners can be moved from room to room. They
            usually cost between $250 and $700. These units are easy to set up
            but may not be as efficient as other types.
          </p>

          <h2 className="text-[22px]  mt-4   desktop:text-[36px] font-semibold">
            Installation Costs
          </h2>
          <p className="text-[18px]">
            Installation is a big part of the total cost. Professional
            installation ensures your system works well and lasts longer. Here’s
            what installation might cost:
          </p>
          <ul className="list-disc list-inside">
            <li className="text-[18px]">
              Central Air Conditioner: $1,200 to $3,500
            </li>
            <li className="text-[18px]">
              Ductless Mini-Split: $500 to $2,000 per unit
            </li>
            <li className="text-[18px]">
              Window Air Conditioner: $50 to $200 (if done by a professional)
            </li>
            <li className="text-[18px]">
              Portable Air Conditioner: Minimal, usually just the cost of
              setting up the venting kit
            </li>
          </ul>

          <h2 className="text-[22px]  mt-4   desktop:text-[36px] font-semibold">
            Extra Features
          </h2>
          <p className="text-[18px]">
            Extra features can also affect the cost. Here are a few features to
            think about:
          </p>
          <ul className="list-disc list-inside">
            <li className="text-[18px]">
              <strong>Energy Efficiency:</strong> Higher SEER (Seasonal Energy
              Efficiency Ratio) ratings often mean higher upfront costs but can
              save money on energy bills over time.
            </li>
            <li className="text-[18px]">
              <strong>Smart Technology:</strong> Units with smart technology,
              like Wi-Fi, cost more but offer convenience and potential energy
              savings.
            </li>
            <li className="text-[18px]">
              <strong>Noise Level:</strong> Quieter units might cost more but
              provide a more comfortable living space.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default page;
