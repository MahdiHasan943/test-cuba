import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/Bryant-Products.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            The Best Air Conditioner Temperature for Summer
          </h1>
          <p className="text-[18px]">
            During the summer, the goal is to stay cool without overworking the
            air conditioner. The U.S. Department of Energy recommends setting
            the thermostat to 78°F (26°C) when you are at home and need cooling.
            This temperature provides a comfortable environment while saving
            energy.
          </p>
          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Tips for Summer Cooling:
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>Use Fans:</strong> Ceiling fans can help distribute cool
              air, allowing you to feel comfortable at higher temperatures.
            </li>
            <li>
              <strong>Close Blinds:</strong> Keeping blinds and curtains closed
              during the hottest part of the day can reduce heat from entering
              your home.
            </li>
            <li>
              <strong>Avoid Heat-Generating Activities:</strong> Try to limit
              using the oven or dryer during peak heat hours.
            </li>
          </ul>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            The Best Air Conditioner Temperature for Winter
          </h2>
          <p className="text-[18px]">
            In winter, the aim is to stay warm without overusing the heating
            system. The recommended thermostat setting is 68°F (20°C) when you
            are home and awake. Lowering the temperature when you are asleep or
            away can further save energy.
          </p>
          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Tips for Winter Warmth:
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>Wear Warm Clothes:</strong> Layering up with sweaters and
              blankets can help you stay warm at lower thermostat settings.
            </li>
            <li>
              <strong>Seal Leaks:</strong> Ensure windows and doors are sealed
              properly to prevent cold air from entering.
            </li>
            <li>
              <strong>Use a Programmable Thermostat:</strong> Set it to lower
              the temperature when you are not home and raise it before you
              return.
            </li>
          </ul>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Energy-Saving Tips Year-Round
          </h2>
          <p className="text-[18px]">
            No matter the season, following these tips can help keep energy
            bills low and maintain a comfortable indoor climate:
          </p>
          <ul className="text-[18px]">
            <li>
              <strong>Maintain Your HVAC System:</strong> Regular maintenance,
              like changing filters and scheduling professional check-ups,
              ensures your system runs efficiently.
            </li>
            <li>
              <strong>Use Smart Thermostats:</strong> These devices learn your
              schedule and adjust temperatures automatically for optimal comfort
              and energy savings.
            </li>
            <li>
              <strong>Keep Vents Open:</strong> Ensure air vents are not blocked
              by furniture or curtains to allow free airflow.
            </li>
          </ul>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Finding Your Comfort Zone
          </h2>
          <p className="text-[18px]">
            While the recommended temperatures provide a good starting point,
            individual preferences may vary. Some people might find 78°F too
            warm in summer or 68°F too cool in winter. Adjust the thermostat a
            degree or two to find what works best for you.
          </p>

          <h3 className="text-[18px] desktop:text-[28px] font-semibold">
            Experiment and Adjust
          </h3>
          <ul className="text-[18px]">
            <li>
              <strong>Test Different Settings:</strong> Spend a few days trying
              different temperatures to see what feels best.
            </li>
            <li>
              <strong>Consider Humidity:</strong> Higher humidity levels can
              make temperatures feel warmer, so adjust accordingly.
            </li>
            <li>
              <strong>Account for Activity Levels:</strong> More active
              households may require cooler temperatures for comfort.
            </li>
          </ul>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Conclusion
          </h2>
          <p className="text-[18px]">
            Setting the right air conditioner temperature is key to balancing
            comfort and energy efficiency. By following the recommended
            guidelines and making small adjustments, it's possible to create a
            pleasant indoor environment all year round. Remember, personal
            comfort is important, so feel free to tweak settings to find what
            feels best for your home.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
