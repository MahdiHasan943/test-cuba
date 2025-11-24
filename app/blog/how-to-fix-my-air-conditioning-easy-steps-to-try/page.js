import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/how-to-fix-ac-near-me.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            How to Fix My Air Conditioning: Easy Steps to Try
          </h1>
          <p className="text-[18px]">
            Air conditioning problems can be frustrating, especially in the heat
            of summer. Before calling a professional, you can try some basic
            troubleshooting steps yourself. Here's a simple guide to help you
            fix common air conditioning issues.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            1. Check the Thermostat
          </h3>
          <p className="text-[18px]">
            Make sure your thermostat is set to "cool" and the temperature is
            lower than the current room temperature. Sometimes, the issue can be
            as simple as incorrect settings. Also, replace the thermostat
            batteries if needed.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            2. Look at the Air Filter
          </h3>
          <p className="text-[18px]">
            A dirty air filter can block airflow and reduce efficiency. Check
            your filter and replace it if it's dirty. Regularly changing or
            cleaning the filter improves system performance and air quality.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            3. Ensure the Unit Is Powered
          </h3>
          <p className="text-[18px]">
            Check if the air conditioner is plugged in and whether the circuit
            breaker has tripped. Resetting the breaker may solve the issue, but
            if it keeps tripping, there may be a more serious electrical
            problem.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            4. Clean the Outdoor Unit
          </h3>
          <p className="text-[18px]">
            The outdoor condenser unit can collect dust and debris, restricting
            airflow. Turn off the power and gently clean the coils with a vacuum
            or garden hose to help improve the unit's efficiency.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            5. Check the Refrigerant Levels
          </h3>
          <p className="text-[18px]">
            Low refrigerant levels can prevent proper cooling. If your air
            conditioner isn’t cooling well, this could be the cause, and you’ll
            need a professional to check and recharge the refrigerant.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            6. Inspect the Ductwork
          </h3>
          <p className="text-[18px]">
            Leaks or blockages in the ductwork can reduce airflow. Check any
            visible ducts for damage or blockages and temporarily seal leaks
            with duct tape until a professional can repair them.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            7. Clear the Drain Line
          </h3>
          <p className="text-[18px]">
            The drain line helps remove moisture from your system. If it gets
            clogged, water can back up, leading to problems. Use a wet/dry
            vacuum to clear any debris and ensure proper drainage.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            8. Look for Ice
          </h3>
          <p className="text-[18px]">
            Ice on the coils or refrigerant lines is a sign of poor airflow or
            low refrigerant. Turn off the system and let the ice melt, then
            check the filter and airflow. If the issue persists, call a
            professional for help.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            9. Listen for Strange Sounds
          </h3>
          <p className="text-[18px]">
            Unusual noises like banging, rattling, or squealing can indicate
            mechanical problems. If you hear strange sounds, it’s best to
            contact a technician to diagnose and fix the issue.
          </p>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Conclusion
          </h2>
          <p className="text-[18px]">
            These simple steps can help resolve common air conditioning
            problems. Regular maintenance and quick fixes can extend the life of
            your system. If these solutions don’t work, it’s time to call a
            professional for further assistance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
