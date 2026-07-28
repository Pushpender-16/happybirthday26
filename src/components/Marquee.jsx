import React from 'react'
import "./Marquee.css"
const Marquee = () => {
  return (
    <div>
      <div className="animated-element">
<marquee behavior="scroll" scrollamount="16"><ul className="marui" >
    <li style={{color:"black"}} >Happy Birthday  </li>
     <li style={{color:"black"}} >Follow us Instagram  </li>
    
    <li style={{color:"black"}} >Happy Birthday  </li>
     <li style={{color:"black"}} >Follow us Instagram  </li>
    
    <li style={{color:"black"}} >Happy Birthday  </li>
     <li style={{color:"black"}} >Follow us Instagram  </li>
    
    
    
    </ul></marquee>
</div>
    </div>
  )
}

export default Marquee
