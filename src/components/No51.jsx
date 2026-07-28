import React from "react";
import "./No51.css"
import gif2 from "../assets/no.1.gif";
import gif1 from "../assets/no.5.gif";
import ass from "../assets/cake.gif";
import c1 from "../assets/c1.gif";
import c2 from "../assets/c2.gif";
import cp from "../assets/cake-party.gif";
import c from "../assets/cake.gif";
import gift from "../assets/gift.gif";
import hbd from "../assets/happy-birthday-hbd.gif";
import sappy from "../assets/sappy-seal.gif";


const No51 = () => {
  return (
    <div id="#about" >
      <div className="box" >
        <img className="gif1"src={gif1} alt="first" width="200px" />
        <img className="gif2" src={gif2} alt="second gif" width="200px" />
      </div>
<div className="gift-row" style={{ display: "flex", justifyContent:"space-around", flexWrap: "wrap", gap: "16px"}}>
      <img className="gift" src={hbd} alt="ihjk" width="200px"  height="200px" />
          <img className="gift-c2" src={c2} alt="ihjk" />
            
          <img className="gift" src={gift} alt="ihjk" width="200px" height="200px"  />
          </div>

    </div>

  );
};

export default No51;
