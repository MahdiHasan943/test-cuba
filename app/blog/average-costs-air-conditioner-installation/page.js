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
              'url("/images/homeguide-bryant-air-conditioner-dealer-talking-with-homeowners.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4 ">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Average Costs for Air Conditioner Installation
          </h1>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            Central Air Conditioner Installation
          </h2>
          <p className="text-[18px]">
            <strong>Unit Cost:</strong> $2,500 - $7,500
          </p>
          <p className="text-[18px]">
            <strong>Installation Cost:</strong> $3,000 - $7,000
          </p>
          <p className="text-[18px]">
            <strong>Total Cost:</strong> $5,500 - $14,500
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            Ductless Mini-Split Installation
          </h2>
          <p className="text-[18px]">
            <strong>Unit Cost:</strong> $1,500 - $5,000
          </p>
          <p className="text-[18px]">
            <strong>Installation Cost:</strong> $2,000 - $5,000
          </p>
          <p className="text-[18px]">
            <strong>Total Cost:</strong> $3,500 - $10,000
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            Window Unit Installation
          </h2>
          <p className="text-[18px]">
            <strong>Unit Cost:</strong> $150 - $800
          </p>
          <p className="text-[18px]">
            <strong>Installation Cost:</strong> $100 - $500
          </p>
          <p className="text-[18px]">
            <strong>Total Cost:</strong> $250 - $1,300
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            Factors Affecting Air Conditioner Installation Cost
          </h2>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            1. Type of Air Conditioner
          </h3>
          <p className="text-[18px]">
            The type of air conditioner you choose affects the cost. Common
            types include:
          </p>
          <ul className="list-disc pl-5 text-[18px]">
            <li>
              Central Air Conditioners: These are the most expensive to install
              due to the extensive ductwork required.
            </li>
            <li>
              Ductless Mini-Split Systems: These are less costly to install and
              suitable for homes without ducts.
            </li>
            <li>
              Window Units: These are the cheapest, but they only cool one room
              at a time.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            2. Size and Power
          </h3>
          <p className="text-[18px]">
            The size and power of the air conditioner, measured in BTUs (British
            Thermal Units), affect both the cost of the unit and the
            installation. Larger units cost more and take more time to install.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            3. Labor Costs
          </h3>
          <p className="text-[18px]">
            Labor costs vary depending on your location and the complexity of
            the installation. Urban areas usually have higher labor costs than
            rural ones.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            4. Extra Components
          </h3>
          <p className="text-[18px]">
            Additional components such as ductwork, electrical upgrades, or
            smart thermostats can increase the total cost. Be sure to account
            for these extras in your budget.
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            How to Save on Air Conditioner Installation
          </h2>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            1. Get Multiple Quotes
          </h3>
          <p className="text-[18px]">
            Get quotes from several HVAC contractors to find the best price.
            Compare both the unit and labor costs to ensure you’re getting the
            best deal.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            2. Look for Rebates and Incentives
          </h3>
          <p className="text-[18px]">
            Many local utilities and government programs offer rebates for
            installing energy-efficient air conditioners. Check with your local
            utility company to see if you qualify for any programs.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            3. Consider Off-Season Installation
          </h3>
          <p className="text-[18px]">
            Installing your air conditioner during the off-season (fall or
            spring) can save you money on labor costs. Contractors may offer
            discounts to stay busy during these slower times.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            4. Maintain Your Current System
          </h3>
          <p className="text-[18px]">
            Regular maintenance on your current air conditioner can extend its
            life and delay the need for a new installation. Simple tasks like
            changing filters and cleaning coils can go a long way.
          </p>

          <p className="text-[18px]">
            For more information on air conditioner installation and to get a
            quote, contact EverCool Mechanical, the top-rated HVAC company in
            Orlando, FL.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
