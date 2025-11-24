import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/bryant-ac-heat-pump-recharge.jpg.webp")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px] desktop:text-[48px] font-bold">
            Why Air Conditioner is Not Working: Common Reasons and Solutions
          </h1>
          <p className="text-[18px]">
            An air conditioner (AC) not working can be frustrating, especially
            during hot weather. Several common issues can cause an AC to stop
            functioning properly. This article will explore these issues and
            offer simple solutions to help get your AC back up and running.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            1. Dirty Air Filters
          </h3>
          <p className="text-[18px]">
            <strong>Why it Happens:</strong> Air filters collect dust, dirt, and
            other particles to keep the air clean. Over time, these filters can
            become clogged.
          </p>
          <p className="text-[18px]">
            <strong>Signs:</strong> Reduced airflow, AC not cooling as well as
            before
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Check and clean the air filters every
            month. Replace filters every 1-3 months, depending on use.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            2. Thermostat Issues
          </h3>
          <p className="text-[18px]">
            <strong>Why it Happens:</strong> Thermostats control the temperature
            settings of your AC. A malfunctioning thermostat can prevent the AC
            from turning on or reaching the desired temperature.
          </p>
          <p className="text-[18px]">
            <strong>Signs:</strong> AC not turning on, inconsistent temperature
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Ensure the thermostat is set to the
            correct mode (cooling mode). Replace the batteries if needed.
            Consider upgrading to a smart thermostat for better control.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            3. Refrigerant Leaks
          </h3>
          <p className="text-[18px]">
            <strong>Why it Happens:</strong> Refrigerant is the substance that
            cools the air in your AC. Leaks can reduce the amount of
            refrigerant, making the AC less effective.
          </p>
          <p className="text-[18px]">
            <strong>Signs:</strong> AC not cooling, hissing sounds from the AC
            unit
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Contact a professional to check for leaks
            and recharge the refrigerant.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            4. Electrical Problems
          </h3>
          <p className="text-[18px]">
            <strong>Why it Happens:</strong> AC units rely on electrical
            components to function. Issues with wiring, circuit breakers, or
            capacitors can cause the AC to stop working.
          </p>
          <p className="text-[18px]">
            <strong>Signs:</strong> AC not turning on, frequent tripping of the
            circuit breaker
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Check the circuit breaker and reset it if
            necessary. If the problem persists, call an electrician to inspect
            the wiring.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            5. Dirty Condenser Coils
          </h3>
          <p className="text-[18px]">
            <strong>Why it Happens:</strong> The condenser coils in your AC unit
            release heat outside. If they are dirty, the AC has to work harder
            to cool your home.
          </p>
          <p className="text-[18px]">
            <strong>Signs:</strong> Reduced cooling efficiency, higher energy
            bills
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Clean the condenser coils regularly. Keep
            the area around the outdoor unit free of debris.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            6. Frozen Evaporator Coils
          </h3>
          <p className="text-[18px]">
            <strong>Why it Happens:</strong> Evaporator coils absorb heat from
            the air. If they freeze, the AC cannot cool the air properly.
          </p>
          <p className="text-[18px]">
            <strong>Signs:</strong> Ice on the AC unit, warm air coming from the
            vents
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Turn off the AC and let the coils thaw.
            Check for airflow issues and clean the filters.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            7. Blocked Drains
          </h3>
          <p className="text-[18px]">
            <strong>Why it Happens:</strong> AC units remove moisture from the
            air, which drains out through a pipe. If the drain is blocked, water
            can back up and damage the system.
          </p>
          <p className="text-[18px]">
            <strong>Signs:</strong> Water leaks around the AC unit, musty smells
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Clear the drain line using a vacuum or a
            plumber’s snake. Regularly check and clean the drain line.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            8. Fan Problems
          </h3>
          <p className="text-[18px]">
            <strong>Why it Happens:</strong> The fans in the AC unit move air
            through the system. If they are not working correctly, the AC cannot
            cool your home effectively.
          </p>
          <p className="text-[18px]">
            <strong>Signs:</strong> No air from the vents, strange noises from
            the AC unit
          </p>
          <p className="text-[18px]">
            <strong>Solution:</strong> Check for visible obstructions or damage
            to the fan blades. If the fan motor is faulty, contact a
            professional for repair or replacement.
          </p>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Conclusion
          </h2>
          <p className="text-[18px]">
            Understanding why your air conditioner is not working can help you
            fix the problem quickly and efficiently. Regular maintenance, such
            as cleaning filters and coils, checking the thermostat, and ensuring
            proper airflow, can prevent many common issues. If your AC is still
            not working after trying these solutions, it’s best to contact a
            professional HVAC technician for further assistance.
          </p>

          <p className="text-[18px] font-semibold">
            For air conditioner repair service, visit our page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
