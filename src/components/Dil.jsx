
import React from 'react'
import footer from "../assets/footer.png"
import sappy from "../assets/sappy-seal.gif"
import "./Dil.css"

const Dil = () => {
  return (
 
    <div>
      
<canvas id="stars-canvas"></canvas>
<canvas id="confetti-canvas"></canvas>

<div className="page">

  <div className="top-badge">
    <div className="badge-line"></div>
    <span className="badge-text">✦ A special message ✦</span>
    <div className="badge-line right"></div>
  </div>

 
  <div className="number-hero">
    <span className="number-big">51</span>
    <span className="number-th">Years of Wonderful You</span>
  </div>


  <h1 className="main-title">
   {" Happy Birthday,"}
  <br />
    <span className="highlight">Baccha</span> 🎂
  </h1>


  <div className="dots-row">
    <div className="dot"></div>
    <div className="dot"></div>
    <div className="dot big"></div>
    <div className="dot"></div>
    <div className="dot"></div>
  </div>


  <div className="card">
    <div className="card-icon-row">
      <div className="card-icon">🌟</div>
      <span className="card-tag">Birthday wishes</span>
    </div>
    <p className="english-wish">
      Wishing you a very <em>happy birthday!</em> May your special day be filled with
      <em>joy, laughter,</em> and unforgettable moments, and may the year ahead bring
      you <em>endless success and happiness.</em>
    </p>
  </div>

  <div className="card poem-card">
    <div className="card-icon-row">
      <div className="card-icon">💌</div>
      <span className="card-tag">Dil ki baatein</span>
    </div>
    <div className="poem-text">

      <span className="stanza">
        51th janmadin ki shubhkamnaye
        <br/>
        <span className="italic-line">Kiya aap mere saath aane wale saare din mere saath rahoge?</span>
      </span>

      <span className="stanza">
        Aapke janamdin par bas itna sa armaan lekar aaya hoon,<br/>
        Bheed mein bahut hain chahne wale…<br/>
        Par main aapko apni jaan banakar aaya hoon.
      </span>

      <span className="stanza">
        Aaj ke is khaas din par ek baat kehni hai dil se,<br/>
        <span className="italic-line">Kya aap apni poori zindagi mere saath rahogi…</span>
      </span>

      <span className="stanza">
        Har saal ye din khushiyon se bhara rahe,<br/>
        Bas ek khwahish hai meri —
      </span>

    </div>

    <div className="ending-box">
      <p className="ending-quote">
        <pre>
        ❝ <strong>Tera haath umarbhar<br/>mere haath mein rahe.</strong> ❞</pre>
      </p>
    </div>
  </div>

  <div className="footer-row">
    
    <span className="footer-pill" onclick="burst()">🎉 Celebrate!</span>

    <img src={"https://1000logos.net/wp-content/uploads/2023/06/Thor-Logo-2011.png"} height={100} width={100} alt="" />
    <img src="src/assets/sappy-seal.gif" alt="" />
  

  </div>

</div>
    </div>

   
  )
}

export default Dil
