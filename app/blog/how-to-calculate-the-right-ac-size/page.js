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
              'url("/images/split-system-air-conditioning-how-much-repair.webp")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4 ">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            How to Calculate the Right AC Size
          </h1>
          <p className="text-[18px] py-2">
            Start by measuring the square footage of the room or area you want
            to cool. To do this, multiply the length of the room by its width.
            Example: A room that is 15 feet long and 12 feet wide has a square
            footage of 180 (15 x 12 = 180).
          </p>
          <p className="text-[18px]">
            Air conditioners are rated by their cooling capacity, measured in
            British Thermal Units (BTUs). As a general rule, an AC unit needs
            about 20 BTUs per square foot of living space.
          </p>
          <p className="text-[18px] py-2">
            Several factors can affect the cooling needs of your space: Ceiling
            Height: Higher ceilings require more BTUs. Sun Exposure: Rooms with
            a lot of sunlight need more cooling power. Insulation: Poorly
            insulated rooms require more BTUs. Number of Occupants: More people
            generate more heat. Appliances and Electronics: Devices that
            generate heat increase cooling needs.
          </p>
          <p className="text-[18px]">
            If the room is heavily shaded, reduce the BTU capacity by 10%. If
            the room is very sunny, increase the capacity by 10%.
          </p>
          <p className="text-[18px] py-2">
            For larger, multi-room spaces, consider a central air conditioning
            system or multiple units. Calculate the total square footage and
            follow the BTU guidelines.
          </p>
          <p className="text-[18px]">
            In open floor plans, airflow is crucial. Ensure there are no
            obstructions and consider a unit with a higher BTU rating to ensure
            even cooling.
          </p>
          <p className="text-[18px]">
            Your local climate also affects your cooling needs. Hotter climates
            may require more BTUs to maintain comfortable indoor temperatures.
          </p>

          <h2 className="text-[22px] mt-3  desktop:text-[36px] font-semibold">
            Why AC Size Matters
          </h2>
          <p className="text-[18px]">
            The size of your air conditioner affects how well it cools your
            space. An undersized unit will struggle to keep your home cool,
            while an oversized unit will cool too quickly, leading to frequent
            cycling and higher energy bills.
          </p>
          <p className="text-[18px] py-2">
            Properly sized air conditioners last longer and require fewer
            repairs. An oversized unit will wear out faster due to frequent
            cycling. Meanwhile, an undersized unit will run continuously,
            leading to higher energy costs and more frequent maintenance.
          </p>

          <h2 className="text-[22px] mt-3  desktop:text-[36px] font-semibold">
            Professional Help
          </h2>
          <p className="text-[18px]">
            If you are unsure about the right size air conditioner for your
            home, consult with an HVAC professional. They can perform a detailed
            load calculation, considering all factors to recommend the best unit
            for your space.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
