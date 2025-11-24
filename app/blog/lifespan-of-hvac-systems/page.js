import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] text-[#111] mx-auto py-4 px-4 desktop:px-16">
        <div
          className="rounded-lg h-[280px] tablet:h-[580px]"
          style={{
            backgroundImage: 'url("/images/images.jpeg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Other content can go here */}
        </div>
        <div className="py-4 ">
          <h1 className="text-[28px]  desktop:text-[48px] font-bold">
            Lifespan of HVAC Systems
          </h1>
          <p className="text-[18px] py-2">
            Central air conditioning systems typically last between 12 and 15
            years. Regular maintenance, such as cleaning coils and changing
            filters, can help maximize their lifespan.
          </p>
          <p className="text-[18px]">
            Ductless mini-split systems generally have a lifespan of 15 to 20
            years. Their longevity can be attributed to fewer components and the
            absence of ductwork, which reduces the risk of leaks and other
            issues.
          </p>
          <p className="text-[18px] py-2">
            Heat pumps usually last about 15 years. However, their lifespan can
            be extended with proper care and regular maintenance, such as
            checking refrigerant levels and cleaning filters.
          </p>
          <p className="text-[18px]">
            Furnaces are known for their long lifespan, often lasting 20 to 30
            years. The type of fuel used can impact their durability, with gas
            furnaces typically lasting longer than electric ones.
          </p>

          <h2 className="text-[22px] desktop:text-[36px] mt-3  font-semibold">
            Factors Affecting HVAC Lifespan
          </h2>
          <p className="text-[18px]">
            Regular maintenance is crucial for extending the lifespan of any
            HVAC system. This includes cleaning or replacing filters, checking
            refrigerant levels, and inspecting components for wear and tear.
          </p>
          <p className="text-[18px] py-2">
            Proper installation plays a significant role in the longevity of an
            HVAC system. An improperly installed system can lead to various
            issues, such as reduced efficiency and premature breakdowns.
          </p>
          <p className="text-[18px]">
            How frequently the HVAC system is used can also impact its lifespan.
            Systems that run continuously or under extreme conditions may wear
            out faster than those used moderately.
          </p>
          <p className="text-[18px] py-2">
            Environmental factors, such as humidity, temperature extremes, and
            air quality, can affect the performance and durability of HVAC
            systems. For example, high humidity levels can cause rust and
            corrosion, shortening the system's lifespan.
          </p>

          <h2 className="text-[22px] mt-3  desktop:text-[36px] font-semibold">
            Tips for Extending HVAC Lifespan
          </h2>
          <p className="text-[18px]">
            Schedule regular maintenance checks with a professional HVAC
            technician. This can help identify and address potential issues
            before they become major problems.
          </p>
          <p className="text-[18px] py-2">
            Change air filters regularly to ensure proper airflow and prevent
            dust and debris from clogging the system. This simple task can
            significantly improve the efficiency and lifespan of the HVAC
            system.
          </p>
          <p className="text-[18px]">
            Keep the outdoor unit clean and free of debris. Trim any vegetation
            around the unit to ensure proper airflow and prevent damage.
          </p>
          <p className="text-[18px] py-2">
            Use the HVAC system efficiently by setting the thermostat to an
            appropriate temperature and avoiding extreme settings. This can
            reduce the strain on the system and prolong its life.
          </p>

          <h3 className="text-[18px] mt-3  desktop:text-[28px] font-semibold">
            Conclusion
          </h3>
          <p className="text-[18px]">
            When choosing an HVAC system, it's essential to consider its
            lifespan to ensure a long-term, cost-effective investment. Ductless
            mini-split systems and furnaces are among the longest-lasting
            options, with proper maintenance and care playing a crucial role in
            their durability. By following the tips mentioned above, it's
            possible to maximize the lifespan of any HVAC system, ensuring
            comfort and efficiency for years to come.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
