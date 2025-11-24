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
              'url("/images/6639d2952bae31d6bc4b1265_653b3df02d5e3e4b6b050c41_Bryant20Conditioner20Guide.jpeg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4 ">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Common Reasons Your Air Conditioner Is Not Cooling
          </h1>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            1. Dirty Air Filter
          </h2>
          <p className="text-[18px]">
            One of the most common reasons for an air conditioner not cooling is
            a dirty air filter. When the air filter is clogged with dust and
            debris, it restricts airflow, making it difficult for the AC to cool
            the air effectively.
          </p>
          <p className="text-[18px] mt-2 font-semibold">Solution:</p>
          <p className="text-[18px]">
            Check the air filter monthly. Clean or replace it as needed.
          </p>

          <h2 className="mt-4 text-[22px] desktop:text-[36px] font-semibold">
            2. Thermostat Issues
          </h2>
          <p className="text-[18px]">
            Sometimes, the problem lies with the thermostat. If the thermostat
            is not set correctly or is malfunctioning, it can prevent the air
            conditioner from cooling the room.
          </p>
          <p className="text-[18px] font-semibold">Solution:</p>
          <p className="text-[18px]">
            Ensure the thermostat is set to "cool" mode. Check the temperature
            setting. Replace the batteries if needed.
          </p>

          <h2 className="mt-4 text-[22px] desktop:text-[36px] font-semibold">
            3. Low Refrigerant Levels
          </h2>
          <p className="text-[18px] py-2">
            Refrigerant is essential for the cooling process. If the refrigerant
            level is low, the air conditioner cannot cool the air effectively.
            This could be due to a leak or improper filling.
          </p>
          <p className="text-[18px] font-semibold">Solution:</p>
          <p className="text-[18px]">
            Contact a professional to check and refill the refrigerant.
          </p>

          <h2 className="text-[22px] mt-4 desktop:text-[36px] font-semibold">
            4. Blocked Condenser Unit
          </h2>
          <p className="text-[18px]">
            The outdoor condenser unit can become blocked by leaves, dirt, or
            other debris. This blockage can hinder the heat exchange process,
            making it difficult for the air conditioner to cool the air.
          </p>
          <p className="text-[18px] py-2 font-semibold">Solution:</p>
          <p className="text-[18px]">
            Inspect the condenser unit. Clear any debris around it. Clean the
            unit regularly.
          </p>

          <h2 className="text-[22px] mt-4 desktop:text-[36px] font-semibold">
            5. Faulty Compressor
          </h2>
          <p className="text-[18px]">
            The compressor is the heart of the air conditioning system. If it is
            not working properly, the AC will not cool the air.
          </p>
          <p className="text-[18px] py-2 font-semibold">Solution:</p>
          <p className="text-[18px]">
            Call a professional technician to inspect and repair the compressor.
          </p>

          <h2 className="text-[22px] mt-4 desktop:text-[36px] font-semibold">
            6. Leaky Ducts
          </h2>
          <p className="text-[18px]">
            Leaky ducts can cause cool air to escape before it reaches the
            rooms. This reduces the efficiency of the air conditioner.
          </p>
          <p className="text-[18px] py-2 font-semibold">Solution:</p>
          <p className="text-[18px]">
            Inspect the ducts for leaks. Seal any leaks with duct tape or mastic
            sealant.
          </p>

          <h2 className="text-[22px] mt-4 desktop:text-[36px] font-semibold">
            7. Dirty Coils
          </h2>
          <p className="text-[18px]">
            Both the evaporator and condenser coils can get dirty over time.
            Dirty coils reduce the efficiency of the air conditioner, making it
            difficult to cool the air.
          </p>
          <p className="text-[18px] font-semibold">Solution:</p>
          <p className="text-[18px]">Clean the coils regularly.</p>

          <h2 className="text-[22px] mt-4 desktop:text-[36px] font-semibold">
            Preventive Maintenance Tips
          </h2>
          <p className="text-[18px]">
            Regular maintenance can prevent many of the issues that cause an air
            conditioner to stop cooling. Here are some tips to keep your AC
            running efficiently:
          </p>

          <h3 className="text-[18px] py-2 desktop:text-[28px] font-semibold">
            1. Schedule Regular Maintenance
          </h3>
          <p className="text-[18px]">
            Have a professional technician inspect and service your air
            conditioner at least once a year. This will help identify and fix
            any potential issues before they become major problems.
          </p>

          <h3 className="text-[18px] mt-4 desktop:text-[28px] font-semibold">
            2. Keep the Area Around the Condenser Unit Clear
          </h3>
          <p className="text-[18px]">
            Ensure there is at least a two-foot clearance around the condenser
            unit. Remove any plants, debris, or objects that could block
            airflow.
          </p>

          <h3 className="text-[18px]  mt-4 desktop:text-[28px] font-semibold">
            3. Change the Air Filter Regularly
          </h3>
          <p className="text-[18px]">
            Replace or clean the air filter every one to three months, depending
            on usage and the type of filter.
          </p>

          <h3 className="text-[18px] mt-4 desktop:text-[28px] font-semibold">
            4. Check the Thermostat Settings
          </h3>
          <p className="text-[18px]">
            Ensure the thermostat is set to the correct mode and temperature.
            Replace the batteries if needed.
          </p>

          <h3 className="text-[18px] mt-4 desktop:text-[28px] font-semibold">
            5. Inspect and Clean the Coils
          </h3>
          <p className="text-[18px]">
            Clean the evaporator and condenser coils regularly to ensure
            efficient operation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
