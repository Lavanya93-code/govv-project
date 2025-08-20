import { useState, useEffect } from "react";
import ButtonGradient from "./assets/svg/ButtonGradient";
import Benefits from "./components/Benefits";

import Footer from "./components/Footer";
import Header from "./components/Header";
import Pricing from "./components/Pricing";
import Colors from "./components/Colors";
import Specifications from "./components/Specifications";
import Services from "./components/Services";
import Roadmap from "./components/Roadmap";
import AnalyticsTracker from "./components/AnalyticsTracker";
import TestRideModal from "./components/TestRideModal";

const App = () => {
  const [isTestRideModalOpen, setIsTestRideModalOpen] = useState(false);

  // Handle hash changes to open modal
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#test-ride") {
        setIsTestRideModalOpen(true);
        // Remove the hash to prevent issues
        window.history.replaceState(null, null, window.location.pathname);
      }
    };

    // Check on mount
    handleHashChange();

    // Listen for hash changes
    window.addEventListener("hashchange", handleHashChange);
    
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const openTestRideModal = () => {
    setIsTestRideModalOpen(true);
  };

  const closeTestRideModal = () => {
    setIsTestRideModalOpen(false);
  };

  return (
    <>
      <div className="pt-[4rem] lg:pt-[4.5rem] overflow-hidden">
        <AnalyticsTracker />
        <Header onTestRideClick={openTestRideModal} />
        <Services />
        <Benefits />
        <Colors />
        <Specifications />
        <Pricing />
        <Footer onTestRideClick={openTestRideModal} />
      </div>

      <ButtonGradient />
      
      {/* Test Ride Modal */}
      <TestRideModal 
        isOpen={isTestRideModalOpen} 
        onClose={closeTestRideModal} 
      />
    </>
  );
};

export default App;
