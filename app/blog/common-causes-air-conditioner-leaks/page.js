import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/images/imagesnotcoling.jpeg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Common Causes of Air Conditioner Leaks
          </h1>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            1. Clogged Condensate Drain Line
          </h2>
          <p className="text-[18px]">
            A clogged condensate drain line is a frequent cause of air
            conditioner leaks. This line removes moisture from your AC unit, but
            over time, dust, dirt, and algae can block it, causing water to back
            up and leak.
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Regularly check and clean the condensate
            drain line using a wet/dry vacuum to remove any clogs. If the clog
            is severe, consider calling a professional.
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            2. Dirty Air Filters
          </h2>
          <p className="text-[18px]">
            Dirty air filters restrict airflow, potentially freezing the
            evaporator coil. When the coil melts, the excess water can overwhelm
            the drain pan and cause leaks.
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Replace air filters every 1-3 months,
            depending on usage, to prevent leaks and other issues.
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            3. Low Refrigerant Levels
          </h2>
          <p className="text-[18px]">
            Low refrigerant can cause the evaporator coil to freeze, and when it
            melts, the water may not drain properly, leading to leaks. This may
            also indicate a refrigerant leak, which requires professional
            attention.
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Contact an HVAC professional to check
            refrigerant levels and fix any leaks.
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            4. Damaged or Rusty Drain Pan
          </h2>
          <p className="text-[18px]">
            The drain pan collects condensation from the evaporator coil, but
            over time, it can become damaged or rusty, causing water leaks.
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Inspect the drain pan for damage or rust.
            Replace it immediately if needed.
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            5. Improper Installation
          </h2>
          <p className="text-[18px]">
            Improper installation, particularly if the air conditioner is not
            level, can result in poor drainage and leaks.
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Ensure that your air conditioner is
            installed by a certified professional. If you suspect improper
            installation, have a technician inspect the unit and make
            adjustments.
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            Preventing Future Leaks
          </h2>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Regular Maintenance
          </h3>
          <p className="text-[18px]">
            Schedule annual HVAC check-ups to ensure your system is running
            efficiently and catch any potential problems early.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Use a Programmable Thermostat
          </h3>
          <p className="text-[18px]">
            A programmable thermostat can maintain consistent indoor
            temperatures, reducing strain on the AC and preventing evaporator
            coil freezing and leaks.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Monitor Humidity Levels
          </h3>
          <p className="text-[18px]">
            High humidity increases the amount of condensation your AC must
            handle. Using a dehumidifier can reduce humidity and the risk of
            leaks.
          </p>

          <h2 className=" mt-4   text-[22px] desktop:text-[36px] font-semibold">
            When to Call a Professional
          </h2>
          <p className="text-[18px]">
            If you're unable to identify or fix the cause of the leak or if the
            issue persists, contact an HVAC professional. They can accurately
            diagnose and repair the problem to ensure your air conditioner runs
            smoothly and efficiently.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
