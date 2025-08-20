import Section from "./Section";
import Heading from "./Heading";
import { campusRiderSpecs } from "../constants";

const Specifications = () => {
  return (
    <Section className="overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50" id="specs">
      <div className="container relative z-2">
        <Heading
          tag="Technical Excellence"
          title="Campus Rider Specifications"
        />

        {/* Hero Stats Section */}
        <div className="mt-16 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-[2rem] p-8 text-center border border-blue-200/50">
              <div className="text-4xl font-bold text-blue-600 mb-2">35-40km</div>
              <div className="text-lg text-gray-700 font-medium">Range</div>
              <div className="text-sm text-gray-500 mt-1">With pedal assist</div>
            </div>
            <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-[2rem] p-8 text-center border border-green-200/50">
              <div className="text-4xl font-bold text-green-600 mb-2">25km/h</div>
              <div className="text-lg text-gray-700 font-medium">Top Speed</div>
              <div className="text-sm text-gray-500 mt-1">Safe & controlled</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-[2rem] p-8 text-center border border-purple-200/50">
              <div className="text-4xl font-bold text-purple-600 mb-2">5h</div>
              <div className="text-lg text-gray-700 font-medium">Charge Time</div>
              <div className="text-sm text-gray-500 mt-1">Quick & efficient</div>
            </div>
          </div>
        </div>

        {/* Specifications Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {campusRiderSpecs.map((category, index) => (
              <div
                key={index}
                className="group bg-white rounded-[2rem] p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-gray-200 relative overflow-hidden"
              >
                {/* Background gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Category header */}
                <div className="relative z-10">
                  <h3 className="h3 mb-6 text-gradient">{category.category}</h3>
                  
                  {/* Specifications list */}
                  <ul className="space-y-4">
                    {category.specs.map((spec, specIndex) => (
                      <li
                        key={specIndex}
                        className="flex items-start space-x-4 group/item hover:bg-gray-50/50 p-3 rounded-xl transition-colors duration-200"
                      >
                        <div className="w-2.5 h-2.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mt-2.5 flex-shrink-0 shadow-sm" />
                        <div className="flex-1">
                          <p className="body-2 text-gray-700 leading-relaxed">{spec}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Specifications; 