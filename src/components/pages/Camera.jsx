import { color } from "framer-motion";
import { img } from "framer-motion/client";
import React, { useState, useRef } from "react";

const Camera = () => {
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (error) {
      alert("Camera permission denied or not available: " + error.message);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach((track) => track.stop());
      setCameraActive(false);
    }
  };

  return (
    <>

      <audio autoPlay loop>
        <source src="src/assets/chaand.mp3" type="audio/mp3" />
      </audio>

      <div
        style={{
          padding: "40px",
          textAlign: "center",
          minHeight: "100vh",
          color: "white",
        }}
      >
        {/* <h1>📷 Camera</h1> */}
        {/* <img src="src/assets/logo.gif" height={450} width={500} alt="" /> */}

        <h1
        style={{paddingTop:"16px"}}
        
        >
          Happy Birthday  {/*<span style={{ color: "red" }}></span> */}
        </h1>

        {cameraActive && (
          <div style={{ marginTop: "30px" }}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={{
                width: "100%",
                maxWidth: "600px",
                borderRadius: "12px",
                border: "2px solid #E1306C",
              }}
            />
          </div>
        )}

        <div style={{ marginTop: "40px" }}>
          {!cameraActive ? (
            <button
              onClick={openCamera}
              style={{
                display: "inline-block",
                padding: "12px 30px",
                margin: "10px",
                backgroundColor: "#E1306C",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              📷 Open Camera
            </button>
          ) : (
            <button
              onClick={stopCamera}
              style={{
                display: "inline-block",
                padding: "12px 30px",
                margin: "10px",
                backgroundColor: "#FF6B6B",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              ❌ Close Camera
            </button>
          )}

          <a
            href="https://www.instagram.com/priyashukla60413"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "12px 30px",
              margin: "10px",
              backgroundColor: "#E1306C",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
              fontSize: "16px",
            }}
          >
            📷 My Instagram
          </a>

          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "12px 30px",
              margin: "10px",
              backgroundColor: "#FF0000",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
              fontSize: "16px",
            }}
          >
            🎥 My YouTube
          </a>
          <a
            href="https://ascii-live.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "12px 30px",
              margin: "10px",
              backgroundColor: "#db5f5f",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
              fontSize: "16px",
            }}
          >
            🌐 ASCII Live
          </a>
          <a
            href="https://p-sproject16.netlify.app/1.html"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "12px 30px",
              margin: "10px",
              backgroundColor: "#5b89ee",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
              fontSize: "16px",
            }}
          >
            🎂 OLD Birthday WEBSITE
          </a>
          <a
            href="https://priyahbd.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "12px 30px",
              margin: "10px",
              backgroundColor: "#5beec7",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px",
              fontSize: "16px",
            }}
          >
            🎂 WEBSITE
          </a>
        </div>
      </div>
    </>
  );
};

export default Camera;
