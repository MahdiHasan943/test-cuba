import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/images/ac-replacemnt.webp")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4 ">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Tips to Extend the Life of Your HVAC System
          </h1>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Average Lifespan of HVAC Systems
          </h2>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Air Conditioners and Heat Pumps
          </h3>
          <p className="text-[18px]">
            The typical lifespan of an air conditioner or heat pump is between
            10 to 15 years. With proper maintenance, some units can last up to
            20 years. Regular servicing, such as cleaning and checking
            refrigerant levels, can make a significant difference in their
            longevity.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Furnaces
          </h3>
          <p className="text-[18px]">
            Furnaces usually last longer than air conditioners, with an average
            lifespan of 15 to 20 years. High-quality models and regular
            maintenance can extend this to 25 or even 30 years. Key maintenance
            tasks include replacing filters, checking burners, and inspecting
            the heat exchanger.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Boilers
          </h3>
          <p className="text-[18px]">
            Boilers are known for their durability, often lasting 20 to 30
            years. Proper water treatment, annual inspections, and timely
            repairs are essential for maximizing their lifespan. In some cases,
            well-maintained boilers can function efficiently for more than 30
            years.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Ductless Mini-Splits
          </h3>
          <p className="text-[18px]">
            Ductless mini-split systems generally have a lifespan of 10 to 15
            years. Their longevity depends on factors like usage, maintenance,
            and the environment. Regular cleaning of filters and coils is
            crucial to ensure these systems run efficiently for as long as
            possible.
          </p>

          <h2 className="text-[22px] desktop:text-[36px] font-semibold">
            Factors Affecting HVAC Lifespan
          </h2>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Quality of Installation
          </h3>
          <p className="text-[18px]">
            A high-quality installation can significantly impact the lifespan of
            an HVAC system. Poor installation can lead to issues like improper
            airflow, refrigerant leaks, and inefficient operation. Always hire a
            certified professional to install your HVAC system.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Maintenance
          </h3>
          <p className="text-[18px]">
            Regular maintenance is vital for extending the life of your HVAC
            system. Annual inspections, timely repairs, and routine cleaning can
            prevent major issues and ensure efficient operation. Maintenance
            tasks include replacing filters, checking electrical connections,
            and cleaning coils.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Usage
          </h3>
          <p className="text-[18px]">
            The frequency and intensity of usage affect the lifespan of an HVAC
            system. Systems that run constantly or are oversized for the space
            they cool or heat tend to wear out faster. Properly sizing your HVAC
            system to your home’s needs can help prolong its life.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Environment
          </h3>
          <p className="text-[18px]">
            The environment in which your HVAC system operates plays a role in
            its longevity. Systems in coastal areas may corrode faster due to
            salty air, while those in dusty environments may need more frequent
            filter changes. Indoor humidity levels and exposure to pollutants
            also affect system performance and lifespan.
          </p>

          <h2 className="text-[22px] mt-3 desktop:text-[36px] font-semibold">
            Tips to Extend the Life of Your HVAC System
          </h2>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Regular Maintenance
          </h3>
          <p className="text-[18px]">
            Schedule annual maintenance with a certified HVAC professional.
            Regular tune-ups can identify and fix minor issues before they
            become major problems. This includes checking refrigerant levels,
            inspecting electrical components, and cleaning the system.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Change Filters Regularly
          </h3>
          <p className="text-[18px]">
            Dirty filters reduce airflow and force your HVAC system to work
            harder, which can shorten its lifespan. Replace filters every 1 to 3
            months, depending on usage and the type of filter.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Keep the Area Around Your HVAC System Clear
          </h3>
          <p className="text-[18px]">
            Ensure there is ample space around your HVAC units, both indoors and
            outdoors. This allows for proper airflow and prevents the system
            from overheating. Keep the outdoor unit free from debris, leaves,
            and plants.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Install a Programmable Thermostat
          </h3>
          <p className="text-[18px]">
            A programmable thermostat helps reduce the workload on your HVAC
            system by automatically adjusting the temperature when you’re not
            home. This can lead to less wear and tear and lower energy bills.
          </p>

          <h3 className=" mt-4 text-[18px] desktop:text-[28px] font-semibold">
            Seal Ducts and Insulate
          </h3>
          <p className="text-[18px]">
            Leaky ducts and poor insulation make your HVAC system work harder to
            maintain the desired temperature. Sealing ducts and adding
            insulation can improve efficiency and extend the system’s life.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
