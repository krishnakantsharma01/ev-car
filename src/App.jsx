import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";  
import Background from "./components/Background/Background";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Routes from "./Routes";

function App() {
  const location = useLocation();   

  const herodata = [
    { text1: "Drive with Confidence", text2: "Experience ultimate comfort and safety" },
    { text1: "Feel the Power", text2: "Unleash passion with every mile" },
    { text1: "Explore New Roads", text2: "Your journey, your adventure" }
  ];

  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setHeroCount((count) => (count === 2 ? 0 : count + 1));
    }, 3000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <Navbar />

      {/* Render Background and Hero ONLY on Home "/" page */}
      {location.pathname === "/" && (
        <>
          <Background playStatus={playStatus} heroCount={heroCount} />
          <Hero
            setPlayStatus={setPlayStatus}
            herodata={herodata[heroCount]}
            heroCount={heroCount}
            setHeroCount={setHeroCount}
            playStatus={playStatus}
          />
        </>
      )}

      <Routes />
    </>
  );
}

export default App;
