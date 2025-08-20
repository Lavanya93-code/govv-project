import Section from "./Section";
import Heading from "./Heading";
import { service1, service2, service3, check } from "../assets";
import { govvServices, govvServicesIcons } from "../constants";
import Generating from "./Generating";

const Services = () => {
  return (
    <Section id="features" className="min-h-screen flex items-center bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container">
        

        {/* Main Product Showcase */}
        <div className="relative">
          <div className="relative z-1 flex flex-col md:flex-row md:items-center h-auto md:h-[40rem] mb-8 p-4 md:p-8 rounded-3xl overflow-hidden lg:p-20 xl:h-[45rem] bg-gradient-to-br from-white to-gray-100 shadow-2xl">
            <div className="relative md:absolute md:top-0 md:left-0 w-full md:w-2/5 xl:w-auto h-56 sm:h-64 md:h-full pointer-events-auto md:pointer-events-none">
              <img
                className="w-full h-full object-contain md:object-center transform hover:scale-105 transition-transform duration-700"
                width={600}
                alt="Campus Rider Electric Cycle"
                height={500}
                src={service1}
              />
            </div>

            <div className="relative z-1 w-full md:max-w-[25rem] md:ml-auto mt-4 md:mt-0 text-center md:text-left">
              <h4 className="h2 mb-4 md:mb-6 text-gradient">Campus Rider Features</h4>
              <p className="body-1 mb-6 md:mb-8 text-light-3">
                Advanced features that make every ride smooth, safe, and enjoyable
              </p>
              <ul className="space-y-3 md:space-y-4">
                {govvServices.map((item, index) => (
                  <li key={index} className="flex items-start py-3 md:py-4 group">
                    <div className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center mr-3 md:mr-4">
                      <img width={16} height={16} src={check} />
                    </div>
                    <p className="body-1 text-light-1">{item}</p>
                  </li>
                ))}
              </ul>

            </div>

      
          </div>

          {/* Feature Cards Grid */}
          <div className="relative z-1 grid gap-6 md:gap-8 lg:grid-cols-2">
            <div className="relative min-h-[22rem] sm:min-h-[28rem] md:min-h-[35rem] lg:min-h-[45rem] rounded-3xl overflow-hidden group">
              <div className="absolute inset-0">
                <img
                  src={service2}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  width={630}
                  height={750}
                  alt="Smart Technology"
                />
              </div>

              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-b from-transparent via-transparent to-light-13/90 lg:p-15">
                <h4 className="h2 mb-6 text-black">Smart Technology</h4>
                <p className="body-1 mb-6 text-light-3">
                  Advanced IoT integration with real-time monitoring and smart connectivity features.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                    <span className="text-sm text-black">GPS Tracking</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                    <span className="text-sm text-black">Mobile App</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                    <span className="text-sm text-black">Battery Monitor</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                    <span className="text-sm text-black">Anti-Theft</span>
                  </div>
                </div>
                <p className="body-2 text-light-3">
                  Integrated LED lighting, horn, and dust-proof sensors for enhanced safety and convenience on every ride.
                </p>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-white to-gray-50 rounded-3xl overflow-hidden lg:min-h-[45rem] group hover:shadow-2xl transition-all duration-300 shadow-lg">
              <div className="py-12 px-6 xl:px-12">
                <h4 className="h2 mb-6 text-gradient">Eco-Friendly Design</h4>
                <p className="body-1 mb-8 text-light-3">
                  Zero emissions transportation that helps reduce your carbon 
                  footprint while saving on fuel costs.
                </p>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {govvServicesIcons.map((item, index) => (
                    <div
                      key={index}
                      className={`rounded-2xl flex items-center justify-center p-4 group-hover:scale-110 transition-transform ${
                        index === 2
                          ? "bg-gradient-to-r from-blue-500 to-purple-500"
                          : "bg-gradient-to-r from-gray-100 to-gray-200"
                      }`}
                    >
                      <img src={item} width={32} height={32} alt={item} />
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl">
                    <span className="body-1">Battery Life</span>
                    <span className="body-1 font-bold text-gradient">35-40km</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl">
                    <span className="body-1">Charging Time</span>
                    <span className="body-1 font-bold text-gradient">5 hours</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl">
                    <span className="body-1">Max Speed</span>
                    <span className="body-1 font-bold text-gradient">25km/hr</span>
                  </div>
                </div>
              </div>

              <div className="relative h-[25rem] bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl overflow-hidden md:h-[30rem] group-hover:shadow-xl transition-all duration-300">
                <img
                  src={service3}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  width={520}
                  height={400}
                  alt="Campus Rider in action"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Services;
