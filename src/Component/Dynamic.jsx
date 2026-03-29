import React from 'react'
import { FaRegDotCircle } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa6";
import { MdOutlineAccessTime } from "react-icons/md";
import { FaShieldAlt } from "react-icons/fa";
const Dynamic = () => {
  return (
    <>
      <div className="dynamic-main">
        <div className="container">
          <div className="dynamic">
            <div className="dynamic-header">
              <h5>Why Dynamic Movers</h5>
              <h2>Excellence In Every Move</h2>
              <p>We Combines Decades Of Experience With Modern Logistics To Deliver Relocation Services That Exceed Expection</p>
            </div>
            <div className="excellence-parent">
              <div className="excellence-card">
                <div className="left-icon">
                  <div className="iccons"><FaRegDotCircle /></div>
                </div>
                <div className="right-text">
                  <h1>Precision & Care</h1>
                  <p>Every item is handle with meticulous attention to detail, ensuring safe arrivale at your new destination</p>
                  <p> <span>99.8%</span> Damage free deliveries</p>
                </div>
              </div>
              <div className="excellence-card">
                <div className="left-icon">
                <div className="iccons"><MdOutlineAccessTime /></div>
                </div>
                <div className="right-text">
                <h1>Professional Team</h1>
                <p>Every item is handle with meticulous attention to detail, ensuring safe arrivale at your new destination</p>
                <p> <span>200+</span> certified professional</p>
              </div>
              </div>
              <div className="excellence-card">
                <div className="left-icon">
                <div className="iccons"><FaRegUser /></div>
                </div>
                <div className="right-text">
                <h1>Reliable Timelines</h1>
                <p>Every item is handle with meticulous attention to detail, ensuring safe arrivale at your new destination</p>
                <p> <span>98%</span>On -time complation</p>
                </div>
              </div>
              <div className="excellence-card">
                <div className="left-icon">
                <div className="iccons"><FaShieldAlt /></div>
                </div>
                <div className="right-text">
                <h1>End-to-End Service</h1>
                <p>Every item is handle with meticulous attention to detail, ensuring safe arrivale at your new destination</p>
                <p> <span>15k+</span>Successfull Relocation</p>
                
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Dynamic