import Image from "next/image";
import React from "react";
import { Roboto, Montserrat, Rubik } from "next/font/google";

const roboto = Roboto({ weight: "400", subsets: ["latin"] });
const montserrat = Montserrat({ weight: "400", subsets: ["latin"] });
const rubik = Rubik({ weight: "400", subsets: ["latin"] });

const page = () => {
  return (
    <div>
      <div className="max-w-[1400px] h-auto text-[#111] mx-auto py-4 px-4 desktop:px-16">
        {/* Image Section */}
        <div className="w-full h-[280px]">
          <img
            className="h-[280px] w-full object-cover"
            src="/images/50FCQMainImage-1024x552.webp"
            alt="Main Banner Image"
          />
        </div>

        <div className="my-6 min-h-[600px] overflow-hidden text-[#111] space-y-12">
          {/* Section with Roboto (https://abc-cleaninginc.com/) */}
          <div className={roboto.className}>
            <h2 className="text-2xl font-semibold mb-4">
              Font: Roboto (abc-cleaninginc.com)
            </h2>
            <h1 className="text-4xl font-bold mb-2">
              Why Choose Roboto for Your Website?
            </h1>
            <h2 className="text-3xl font-semibold mb-4">
              Modern, Clean, and Readable
            </h2>
            <h3 className="text-2xl font-medium mb-4">
              A Font Designed for User Experience
            </h3>
            <p className="text-lg leading-relaxed">
              Roboto is one of the most popular fonts in web design today, known
              for its clean and modern feel. It was designed by Christian
              Robertson and released by Google, originally for the Android
              operating system. The font features a geometric structure that
              gives it a professional and friendly appearance, making it a
              favorite for websites and applications that prioritize user
              experience. The letter shapes are easy to read, both in large and
              small sizes, making it ideal for long paragraphs of text.
            </p>
            <p className="text-lg leading-relaxed">
              If you're looking to create a sleek, modern website with a
              user-focused design, Roboto is a great choice. Its versatile
              nature allows it to fit into various types of layouts, whether
              it's for headings, paragraphs, or buttons.
            </p>
          </div>

          {/* Section with Montserrat (https://cleanductsorlando.com/) */}
          <div className={montserrat.className}>
            <h2 className="text-2xl font-semibold mb-4">
              Font: Montserrat (cleanductsorlando.com)
            </h2>
            <h1 className="text-4xl font-bold mb-2">
              What Makes Montserrat Stand Out?
            </h1>
            <h2 className="text-3xl font-semibold mb-4">
              A Font for Bold, Creative Statements
            </h2>
            <h3 className="text-2xl font-medium mb-4">
              Inspired by the Urban Typography of Buenos Aires
            </h3>
            <p className="text-lg leading-relaxed">
              Montserrat is a font family inspired by the historic signs and
              typography from the old Montserrat neighborhood in Buenos Aires.
              Its bold, geometric design makes it a great option for headings,
              branding, and web layouts that want to make a strong visual
              impact. Montserrat is both elegant and modern, providing a
              distinct look that draws attention and enhances the readability of
              your website.
            </p>
            <p className="text-lg leading-relaxed">
              Whether you're working on a blog, a business page, or an
              e-commerce site, Montserrat is ideal for creating bold headlines
              and eye-catching content. Its versatility also allows it to be
              used effectively in body text, giving your content a sense of
              cohesion and design consistency across different sections.
            </p>
          </div>

          {/* Section with Inline Helvetica Styles (https://ducksductcleaning.com/) */}
          <div style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: "600",
                marginBottom: "1rem",
              }}
            >
              Font: Helvetica (ducksductcleaning.com)
            </h2>
            <h1
              style={{
                fontSize: "2.25rem",
                fontWeight: "700",
                marginBottom: "0.5rem",
              }}
            >
              Why Helvetica is a Classic Choice?
            </h1>
            <h2
              style={{
                fontSize: "1.875rem",
                fontWeight: "600",
                marginBottom: "1rem",
              }}
            >
              Timeless and Universally Recognized
            </h2>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: "500",
                marginBottom: "1rem",
              }}
            >
              A Font That Never Goes Out of Style
            </h3>
            <p
              style={{
                fontSize: "1.125rem",
                lineHeight: "1.75rem",
                marginBottom: "1rem",
              }}
            >
              Helvetica is a classic sans-serif typeface that has been widely
              used in branding, signage, and design for decades. Its clean,
              neutral, and versatile style makes it a go-to font for many
              industries...
            </p>
            <p style={{ fontSize: "1.125rem", lineHeight: "1.75rem" }}>
              The font is known for its professional and modern look, providing
              an excellent reading experience for users on any type of device.
              Even though it has been around since the 1950s, it remains as
              relevant today as ever.
            </p>
          </div>

          {/* Section with Rubik */}
          <div className={rubik.className}>
            <h2 className="text-2xl font-semibold mb-4">Font: Rubik</h2>
            <h1 className="text-4xl font-bold mb-2">Rubik Sample Heading</h1>
            <h3 className="text-2xl font-medium mb-4">
              A Font Designed for User Experience
            </h3>
            <p className="text-lg leading-relaxed">
              Rubik is a classic sans-serif typeface that has been widely used
              in branding, signage, and design for decades. Its clean, neutral,
              and versatile style makes it a go-to font for many industries...{" "}
              <br></br>
              <br></br>
              The font is known for its professional and modern look, providing
              an excellent reading experience for users on any type of device.
              Even though it has been around since the 1950s, it remains as
              relevant today as ever. <br></br>
              <br></br>
              The font is known for its professional and modern look, providing
              an excellent reading experience for users on any type of device.
              Even though it has been around since the 1950s, it remains as
              relevant today as ever.{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
