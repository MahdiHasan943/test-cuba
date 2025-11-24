import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/cost.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4 ">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Average HVAC Costs
          </h1>
          <p className="text-[18px] pb-2">
            To give you a clearer picture, here is a breakdown of average HVAC
            costs:
          </p>
          <Image
            src={"/images/listofrets.png"}
            alt=""
            width={800}
            height={300}
          ></Image>

          <h3 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Size of the System
          </h3>
          <p className="text-[18px]">
            The size of the HVAC system needed depends on the square footage of
            the space it will serve. Larger areas require more powerful systems,
            increasing the cost.
          </p>

          <h3 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Installation Costs
          </h3>
          <p className="text-[18px]">
            Professional installation is essential for optimal performance.
            Installation costs can vary based on the complexity of the job and
            the rates of local contractors. Typically, installation can add
            $1,500 to $3,000 to the total cost.
          </p>

          <h3 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Additional Features
          </h3>
          <p className="text-[18px]">
            Modern HVAC systems offer additional features such as zoning
            systems, smart thermostats, and advanced air filtration. These
            add-ons can increase the overall cost but enhance efficiency and
            comfort.
          </p>

          <h3 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Energy Efficiency
          </h3>
          <p className="text-[18px]">
            Investing in energy-efficient systems can save money in the long
            run. Look for systems with a high SEER (Seasonal Energy Efficiency
            Ratio) rating.
          </p>

          <h3 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Rebates and Tax Credits
          </h3>
          <p className="text-[18px]">
            Check for available rebates and tax credits for installing
            energy-efficient HVAC systems. These incentives can significantly
            reduce the initial cost.
          </p>

          <h3 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Regular Maintenance
          </h3>
          <p className="text-[18px]">
            Regular maintenance extends the life of your HVAC system and ensures
            it runs efficiently, saving money on repairs and energy bills.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
