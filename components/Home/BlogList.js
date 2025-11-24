"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const BlogList = () => {
  // State to manage the number of visible cards
  const [visibleCards, setVisibleCards] = useState(6);

  // Array of card data (you can replace this with your actual data)
  const cards = [
    {
      id: 22,
      title:
        "Top Reasons Why Professional AC Installation in Orlando is Key to Comfort and Efficiency",
      description:
        "Discover the key benefits of professional AC installation in Orlando, including enhanced energy efficiency, comfort, system longevity, and noise reduction. Learn why proper installation is essential for long-lasting performance and reliability in your cooling system.",
      image:
        "/images/top-reasons-professional-ac-installation-orlando-key-comfort-efficiency.jpg",
      url: "/blog/top-reasons-professional-ac-installation-orlando-key-comfort-efficiency",
    },
    {
      id: 1,
      title: "Are HVAC Maintenance Plans Worth It?",
      description:
        "Yes, HVAC maintenance plans are worth it. They keep your heating and cooling systems running well, save money on energy bills and repairs, and prevent unexpected breakdowns. ",
      image: "/images/bryant_dealer_furnace_basement_faraway.webp",
      url: "/blog/are-hvac-maintenance-plans-worth-it",
    },
    {
      id: 2,
      title: "Average HVAC Costs",
      description:
        "Modern HVAC systems offer additional features such as zoning systems, smart thermostats, and advanced air filtration. These add-ons can increase the overall cost but enhance efficiency and comfort.",
      image: "/cost.png",
      url: "/blog/average-hvac-costs",
    },
    {
      id: 3,
      title: "Average Lifespan of HVAC Systems",
      description:
        "The typical lifespan of an air conditioner or heat pump is between 10 to 15 years. With proper maintenance, some units can last up to 20 years. Regular servicing, such as cleaning and checking refrigerant levels, can make a significant difference in their longevity.",
      image: "/images/ac-replacemnt.webp",
      url: "/blog/average-hvac-lifespan",
    },
    {
      id: 4,
      title: "How Often Should You Change Your HVAC Filter?",
      description:
        "Standard Recommendation Most HVAC filters should be replaced every 1 to 3 months. However, the exact timeframe can vary based on several factors:",
      image: "/images/screenshot_2023-09-26_at_103805_am.png",
      url: "/blog/how-often-change-hvac-filter",
    },
    {
      id: 5,
      title: "Lifespan of HVAC Systems",
      description:
        "Central Air Conditioning Systems Central air conditioning systems typically last between 12 and 15 years. Regular maintenance, such as cleaning coils and changing filters, can help maximize their lifespan.",
      image: "/images/images.jpeg",
      url: "/blog/lifespan-of-hvac-systems",
    },
    {
      id: 6,
      title: "How to Calculate the Right AC Size",
      description:
        "Measure Your Room Size Start by measuring the square footage of the room or area you want to cool. To do this, multiply the length of the room by its width. Example: A room that is 15 feet long and 12 feet wide has a square footage of 180 (15 x 12 = 180).",
      image: "/images/split-system-air-conditioning-how-much-repair.webp",
      url: "/blog/how-to-calculate-the-right-ac-size",
    },
    {
      id: 7,
      title: "Common Reasons Your Air Conditioner Is Not Cooling",
      description:
        "One of the most common reasons for an air conditioner not cooling is a dirty air filter. When the air filter is clogged with dust and debris, it restricts airflow, making it difficult for the AC to cool the air effectively.",
      image:
        "/images/6639d2952bae31d6bc4b1265_653b3df02d5e3e4b6b050c41_Bryant20Conditioner20Guide.jpeg",
      url: "/blog/common-reasons-air-conditioner-not-cooling",
    },
    {
      id: 8,
      title: "Average Costs for Air Conditioner Installation",
      description:
        "The size and power of the air conditioner, measured in BTUs (British Thermal Units), affect both the cost of the unit and the installation. Bigger units cost more and take more work to install.",
      image:
        "/images/homeguide-bryant-air-conditioner-dealer-talking-with-homeowners.jpg",
      url: "/blog/average-costs-air-conditioner-installation",
    },
    {
      id: 9,
      title: "Common Causes of Air Conditioner Leaks",
      description:
        "One of the most common reasons for an air conditioner to leak water is a clogged condensate drain line. The drain line is responsible for removing the moisture that your AC unit collects from the air. Over time, dust, dirt, and algae can build up and block the line, causing water to back up and overflow.",

      image: "/images/imagesnotcoling.jpeg",
      url: "/blog/common-causes-air-conditioner-leaks",
    },
    {
      id: 10,
      title: "Common Reasons Your Air Conditioner Isn’t Blowing Cold Air",
      description:
        "A common reason for an AC not blowing cold air is a dirty air filter. When the filter is clogged with dust and debris, it restricts airflow and reduces cooling efficiency.Solution: Replace the air filter every 1-3 months to keep the air flowing properly and maintain cooling.",
      image: "/images/imageBlow.jpeg",
      url: "/blog/common-reasons-air-conditioner-not-blowing-cold-air",
    },
    {
      id: 11,
      title: "How Many Air Conditioner BTUs Do I Need?",
      description:
        "For smaller rooms, like a cozy bedroom or a small office, an air conditioner with around 5,000 BTUs is usually enough. This amount of cooling power can keep the room comfortable without overworking the unit.",
      image:
        "/images/evolution-extreme-26-variable-speed-air-conditioner-red-shield-186C.png",
      url: "/blog/how-many-air-conditioner-btus-do-i-need",
    },
    {
      id: 12,
      title: "How Much Does an Air Conditioner Cost?",
      description:
        "An air conditioner can cost between $150 and $7,000. The price depends on the type of air conditioner and its features. Here’s a simple guide to help you understand what affects the cost.",
      image: "/images/HowMuchDoesanAirConditionerCost.jpg",
      url: "/blog/how-much-does-air-conditioner-cost",
    },

    {
      id: 13,
      title: "Where to Find the Air Conditioner Filter?",
      description:
        "The location of the air conditioner filter can vary depending on the type of unit you have. Here are the common places to check: 1. Central Air Conditioning System For central air conditioning systems, the filter is usually located in one of the following places:Return Air Duct: The return air duct is where the air returns to the AC system to be cooled again. ",
      image: "/ConditionerFilter.jpeg",
      url: "/blog/where-to-find-the-air-conditioner-filter",
    },
    {
      id: 14,
      title: "Does an Air Conditioner Filter Smoke?",
      description:
        "The ability of your air conditioner to filter smoke depends mostly on the type of filter it has. Standard filters are not very effective at filtering smoke. For better results, you should upgrade to a HEPA filter or use an air purifier with an activated carbon filter along with your AC.",
      image: "/bryant-airquality-tech-wide_original.webp",
      url: "/blog/does-an-air-conditioner-filter-smoke",
    },
    {
      id: 15,
      title: "Why Is My Air Conditioner Blowing Hot Air?",
      description:
        "If your air conditioner is blowing hot air, it can be really annoying, especially when it's hot outside. There are a few common reasons why this might happen, and most of them are easy to understand. Here's a simple guide to help you figure it out and fix it.",
      image: "/Bryant-10-Year-HVAC-Warranty.webp",
      url: "/blog/why-is-my-air-conditioner-blowing-hot-air",
    },
    {
      id: 16,
      title: "The Best Air Conditioner Temperature for Summer",
      description:
        "During the summer, the goal is to stay cool without overworking the air conditioner. The U.S. Department of Energy recommends setting the thermostat to 78°F (26°C) when you are at home and need cooling. This temperature provides a comfortable environment while saving energy.",
      image: "/Bryant-Products.jpg",
      url: "/blog/best-air-conditioner-temperature-for-summer",
    },
    {
      id: 17,
      title: "Why Air Conditioner is Not Working: Common Reasons and Solutions",
      description:
        "An air conditioner (AC) not working can be frustrating, especially during hot weather. Several common issues can cause an AC to stop functioning properly. This article will explore these issues and offer simple solutions to help get your AC back up and running.",
      image: "/bryant-ac-heat-pump-recharge.jpg.webp",
      url: "/blog/why-air-conditioner-is-not-working-common-reasons-and-solutions",
    },
    {
      id: 18,
      title: "Why Does an Air Conditioner Freeze Up?",
      description:
        "Air conditioners keep homes cool, but sometimes they freeze up. This can be confusing, but there are simple reasons why it happens. Understanding these reasons can help prevent and fix the problem. Poor Airflow One common reason for an air conditioner freezing up is poor airflow. If air doesn't move through the system well, the refrigerant inside can get too cold and cause ice to form. This can happen because of:",
      image: "/ac-keeps-freezing-up-4th-time-v0-at5m57x6dz0d1.webp",
      url: "/blog/why-does-an-air-conditioner-freeze-up",
    },
    {
      id: 19,
      title: "How Often Should You Service Your Air Conditioner?",
      description:
        "Keeping your air conditioner in good shape requires regular service and maintenance. How often should you do it? Here's a simple guide to help you stay on top of your AC's needs. Annual Service Most experts recommend servicing your air conditioner at least once a year. Ideally, this should be done in the spring before the cooling season starts. Annual service includes checking the refrigerant levels, cleaning the coils, inspecting the electrical components, and ensuring everything is working correctly.",
      image: "/bryant-dealer-servicing-furnace.avif",
      url: "/blog/how-often-should-you-service-your-air-conditioner",
    },
    {
      id: 20,
      title: "Average AC Repair Costs",
      description:
        "Air conditioner repairs can range in cost depending on the type of repair, the type of AC unit, and the severity of the issue. Below is a general guide to what you might expect to pay for common AC repairs. 1. Common AC Repairs and Their Costs Replacing a filter: $50 - $100 Thermostat replacement: $100 - $300 Fixing refrigerant leaks: $200 - $1,500 Replacing a compressor: $1,000 - $2,500 Fixing electrical issues: $150 - $300 Replacing a fan motor: $300 - $600",
      image: "/homeguide-bryant-air-conditioner-cost-by-series-chart.jpg",
      url: "/blog/average-ac-repair-costs",
    },
    {
      id: 21,
      title: "How to Fix My Air Conditioning: Easy Steps to Try",
      description:
        "Air conditioning problems can be frustrating, especially in the heat of summer. Before calling a professional, you can try some basic troubleshooting steps yourself. Here's a simple guide to help you fix common air conditioning issues. 1. Check the Thermostat Make sure your thermostat is set to 'cool' and the temperature is lower than the current room temperature. Sometimes, the issue can be as simple as incorrect settings. Also, replace the thermostat batteries if needed.",
      image: "/how-to-fix-ac-near-me.jpg",
      url: "/blog/how-to-fix-my-air-conditioning-easy-steps-to-try",
    },
  ];

  // Function to handle "See More" button click
  const handleSeeMore = () => {
    setVisibleCards(cards.length); // Show all cards
  };

  return (
    <div>
      <div
        id="blog"
        className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-x-6 gap-y-10"
      >
        {cards.slice(0, visibleCards).map((card) => (
          <Link href={card?.url}>
            <div key={card.id} className="flex group flex-col h-full ">
              <div className="flex-shrink-0 overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={500}
                  height={280} // Set fixed height for images
                  className="w-full max-h-[260px] min-h-[260px] object-cover rounded-t-xl group-hover:scale-[1.05] duration-300 delay-0-100 ease-linear"
                />
              </div>
              <div className="flex-1 p-5 flex flex-col border border-t-0 rounded-b-xl  border-[#E1E1E1] group-hover:border-[#ef7b04] shadow-md duration-300 delay-100 ease-linear">
                <h3 className="text-[#111] text-[26px] font-semibold mb-2">
                  {card.title}
                </h3>
                <p className="text-[18px] text-[#111] flex-1">
                  {card.description}
                </p>

                <Link
                  href={card?.url} // Use `href` instead of `ref`
                  onClick={handleSeeMore}
                  className="btn_bg max-w-[156px] text-center mt-[10px] bg-gradient-to-r from-[#d36b1b] to-[#fe9320] text-white text-[18px] font-semibold px-6 py-3 rounded-full transition duration-300"
                >
                  Read More
                </Link>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {visibleCards < cards.length && (
        <div className="text-center mt-10">
          <button
            onClick={handleSeeMore}
            className="btn_bg bg-gradient-to-r from-[#d36b1b] to-[#fe9320]  text-white text-[18px] font-semibold px-6 py-3 rounded-full transition duration-300"
          >
            See More
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogList;
