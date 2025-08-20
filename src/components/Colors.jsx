import Section from "./Section";
import Heading from "./Heading";
import { campusRiderColors } from "../constants";
import { useState } from "react";

const Colors = () => {
  const [selectedColor, setSelectedColor] = useState(campusRiderColors[0]);

  return (
    <Section className="overflow-hidden bg-gradient-to-br from-gray-50 to-purple-50" id="colors">
      <div className="container relative z-2">
        <Heading
          tag="Choose Your Style"
          title="4 Stunning Colors Available"
        />

        <div className="relative">
          {/* Large Selected Color Display */}
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-block w-full bg-gradient-to-br from-white to-gray-50 rounded-2xl sm:rounded-[2rem] p-6 sm:p-10 max-w-4xl shadow-xl sm:shadow-2xl">
              <h3 className="h2 mb-4 sm:mb-6">Selected: {selectedColor.name}</h3>
              <div className="w-full h-64 sm:h-80 rounded-2xl sm:rounded-[2rem] mx-auto mb-6 sm:mb-8 
                bg-gray-100 flex items-center justify-center">
  <img
    src={selectedColor.image}
    alt={`Campus Rider in ${selectedColor.name}`}
    className="max-h-full max-w-full object-contain"
  />
</div>

              <p className="body-1 text-light-1/50 max-w-2xl mx-auto px-2">
                {selectedColor.description}
              </p>
            </div>
          </div>

          {/* Small Color Dots Selection */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {campusRiderColors.map((color) => (
              <div
                key={color.id}
                className="flex flex-col items-center cursor-pointer group"
                onClick={() => setSelectedColor(color)}
              >
                <div
                  className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full mb-2 transition-all duration-300 ${
                    selectedColor.id === color.id
                      ? "scale-125 ring-2 ring-white shadow-lg"
                      : "hover:scale-110"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
                <h4 className="h5 text-center text-sm sm:text-base">{color.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Colors; 