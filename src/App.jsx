import React from "react";
import SplashCursor from "./components/SplashCursor";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Reels from "./components/pages/Reels";
import Camera from "./components/pages/Camera";
import Gallery from "./components/pages/Gallery";
import CircularGallery from "./components/CircularGallery";
import Hero from "./assets/Hero.mp4";
import video from "./assets/1000035388.mp4";
import Loader from "./components/Loader";

import ExpandableCards from "./components/ExpandableCards";
import TextType from "./components/TextType";
import Box from "./components/Box";
import Marquee from "./components/Marquee";
import No51 from "./components/No51";
import Dil from "./components/Dil";
import Footer from "./components/Footer";


const Home = () => {
  return (

    <>


    <SplashCursor
  DENSITY_DISSIPATION={3.5}
  VELOCITY_DISSIPATION={2}
  PRESSURE={0.1}
  CURL={3}
  SPLAT_RADIUS={0.2}
  SPLAT_FORCE={6000}
  COLOR_UPDATE_SPEED={10}
  SHADING
  RAINBOW_MODE={false}
  COLOR="#A855F7"
/>


      <Navbar />
{/* music */}
          <audio autoPlay loop>
        <source src="src/assets/song.mp3" type="audio/mp3" />
      </audio>

      <main>
        <section className="hero">
          <video autoPlay muted loop id="bg-video">
            <source src={video} type="video/mp4" />
          </video>

          <div className="overlay">
            <h1 className="fade">Welcome to My World</h1>

            <button className="fade">Explore</button>
          </div>
        </section>


        <Marquee />


        <section>
          <div className="gallery-wrap">
            <CircularGallery
              bend={1}
              textColor="#ffffff"
              borderRadius={0.05}
              scrollEase={0.05}
              scrollSpeed={2}
            />
          </div>
        </section>

        <section>
          <div style={{ textAlign: "center", marginTop: "90px" }}>
            <video autoPlay muted loop style={{ width: "min(350px, 80vw)" }}>
              <source src={Hero} type="video/mp4" />
            </video>
          </div>
        </section>

        <div
          style={{
            width: "100%",
            maxWidth: "1400px",
            justifySelf: "center",
            textAlign: "center",
            margin: "0 auto",
            padding: "0 20px",
          }}
        >
          <Loader />
{/* 
          <center>
            <div className="line">
              <TextType
                text={[
                  "Happy Birthday Priya",
                  "Happy Birthday Bacchaa",
                  "Happy Birthday khargosh",
                  "Happy Birthday Supriya",
                ]}
                typingSpeed={75}
                pauseDuration={1500}
                showCursor
                cursorCharacter="_"
                texts={[
                  "Welcome to React Bits! Good to see you!",
                  "Build some amazing experiences!",
                ]}
                deletingSpeed={50}
                variableSpeedEnabled={false}
                variableSpeedMin={60}
                variableSpeedMax={120}
                cursorBlinkDuration={0.5}
              />
            </div>
          </center> */}
        </div>
        <section>
          <ExpandableCards />
           
        </section>
<section id="about"  > <No51 /></section>
       
        <br />
        <br />
        <br />
     {/* <Box />  */}
    <Dil/>
    
    </main>
    
        <br />

        <Footer  /> 
          
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reels" element={<Reels />} />
        <Route path="/camera" element={<Camera />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
