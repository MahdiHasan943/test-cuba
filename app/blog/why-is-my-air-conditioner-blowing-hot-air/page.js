import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/Bryant-10-Year-HVAC-Warranty.webp")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Why Is My Air Conditioner Blowing Hot Air?
          </h1>
          <p className="text-[18px]">
            If your air conditioner is blowing hot air, it can be really
            annoying, especially when it's hot outside. There are a few common
            reasons why this might happen, and most of them are easy to
            understand. Here's a simple guide to help you figure it out and fix
            it.
          </p>
          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            1. Thermostat Problems
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>Wrong Settings:</strong> Sometimes, the thermostat is
              accidentally set to "heat" instead of "cool." Check and make sure
              it's on "cool."
            </li>
            <li>
              <strong>Broken Thermostat:</strong> If the settings are right but
              it’s still blowing hot air, the thermostat might be broken and
              need to be replaced.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            2. Dirty Air Filters
          </h3>
          <p className="text-[18px]">
            Air filters catch dust and dirt. When they get too dirty, they block
            the airflow and make the AC overheat.
          </p>
          <ul className="text-[18px]">
            <li>
              <strong>Fix:</strong> Change or clean the filters regularly, about
              every 1-3 months.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            3. Low Refrigerant
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>Leaking Refrigerant:</strong> Refrigerant helps cool the
              air. If there's a leak, the AC can't cool the air properly.
            </li>
            <li>
              <strong>Signs:</strong> If you hear hissing sounds or see ice on
              the unit, there might be a leak.
            </li>
            <li>
              <strong>Fix:</strong> Call a professional to fix the leak and add
              more refrigerant.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            4. Dirty Outdoor Unit
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>Dirty Coils:</strong> The outdoor unit can get dirty with
              leaves and debris. This makes it hard for the AC to cool the air.
            </li>
            <li>
              <strong>Fix:</strong> Clean the outdoor unit regularly to keep it
              working well.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            5. Electrical Problems
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>Blown Fuses or Tripped Breakers:</strong> Sometimes,
              electrical problems can stop the AC from cooling.
            </li>
            <li>
              <strong>Fix:</strong> Check the circuit breaker and fuses. If
              needed, reset the breaker or replace the fuses.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            6. Blocked Vents
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>Blocked Airflow:</strong> Furniture, curtains, or other
              objects can block the vents and stop cool air from flowing.
            </li>
            <li>
              <strong>Fix:</strong> Make sure all vents are clear and not
              blocked.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            7. Broken Compressor
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>Compressor Issues:</strong> The compressor is very
              important for cooling. If it's not working, the AC won’t cool.
            </li>
            <li>
              <strong>Fix:</strong> This is a job for a professional to repair
              or replace the compressor.
            </li>
          </ul>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            8. Lack of Maintenance
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>No Regular Service:</strong> Regular check-ups help keep
              the AC parts working well.
            </li>
            <li>
              <strong>Fix:</strong> Have a professional check and service your
              AC every year.
            </li>
          </ul>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Conclusion
          </h2>
          <p className="text-[18px]">
            If your air conditioner is blowing hot air, try to find out why and
            fix it quickly. Some problems you can fix yourself, but others need
            a professional. Regular maintenance and quick repairs can help your
            AC keep you cool all summer.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
