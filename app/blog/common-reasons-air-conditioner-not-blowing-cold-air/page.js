import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/images/imageBlow.jpeg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Common Reasons Your Air Conditioner Isn’t Blowing Cold Air
          </h1>

          <h2 className="text-[22px] mt-4 desktop:text-[36px] font-semibold">
            1. Dirty Air Filter
          </h2>
          <p className="text-[18px]">
            A common reason for an AC not blowing cold air is a dirty air
            filter. When the filter is clogged with dust and debris, it
            restricts airflow and reduces cooling efficiency.
          </p>
          <h3 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Solution:
          </h3>
          <p className="text-[18px]">
            Replace the air filter every 1-3 months to keep the air flowing
            properly and maintain cooling.
          </p>

          <h2 className="text-[22px] mt-4 desktop:text-[36px] font-semibold">
            2. Refrigerant Leak
          </h2>
          <p className="text-[18px]">
            Refrigerant is essential for cooling air in your AC. If there is a
            leak, the refrigerant level drops, and the air coming from your AC
            will not be cold.
          </p>
          <h3 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Solution:
          </h3>
          <p className="text-[18px]">
            Call a professional HVAC technician to find and fix the leak, then
            recharge the refrigerant to get your AC back to normal.
          </p>

          <h2 className="text-[22px] mt-4  desktop:text-[36px] font-semibold">
            3. Thermostat Issues
          </h2>
          <p className="text-[18px]">
            If the thermostat is not set correctly or is malfunctioning, your AC
            might not blow cold air.
          </p>
          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Solution:
          </h3>
          <p className="text-[18px] mt-4 ">
            Check that the thermostat is set to "Cool" mode and that the
            temperature is lower than the room temperature. Replace the
            batteries if needed, or consider a new thermostat if it’s old or
            faulty.
          </p>

          <h2 className="text-[22px] mt-4 desktop:text-[36px] font-semibold">
            4. Dirty Condenser Coils
          </h2>
          <p className="text-[18px]">
            The condenser coils in the outdoor unit can get dirty over time.
            This dirt prevents the coils from releasing heat properly, making
            your AC blow warm air.
          </p>
          <h3 className="text-[18px] mt-4  desktop:text-[28px] font-semibold">
            Solution:
          </h3>
          <p className="text-[18px]">
            Clean the condenser coils regularly. You can gently spray them with
            a garden hose or hire a professional to do a thorough cleaning.
          </p>

          <h2 className="text-[22px] mt-4  desktop:text-[36px] font-semibold">
            5. Electrical Issues
          </h2>
          <p className="text-[18px]">
            Problems with electrical parts, like a bad capacitor or faulty
            wiring, can stop your AC from working correctly.
          </p>
          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Solution:
          </h3>
          <p className="text-[18px]">
            Contact a qualified HVAC technician to check and fix any electrical
            issues to ensure your AC works safely and effectively.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
