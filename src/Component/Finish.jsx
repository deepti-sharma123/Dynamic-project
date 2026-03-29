import React from 'react'
import { FiMessageSquare } from "react-icons/fi";
import { FiFileText } from "react-icons/fi";
import { CiDeliveryTruck } from "react-icons/ci";
import { FaRegCheckCircle } from "react-icons/fa";
const Finish = () => {
  return (
    <>
      <div className="finish-main">
        <div className="container">
          <div className="finish">
            <div className="finish-header">
              <h5>Our Process</h5>
              <h2>Seamless from starts  to finish</h2>
              <p> A proven four steps process designed to transparency, effecency  and your complete peace of mind</p>
            </div>
            <div className="finish-parent">
              <div className="finish-card">
                <div className="iicon"><FiMessageSquare /></div>
                <span>01</span>
                <div className="line"></div>
                <h3>Consultation</h3>
                <p>We asses your needs and provide a detailed transparent quate</p>
              </div>
              <div className="finish-card">
                <div className="iicon"><FiFileText /></div>
                <span>02</span>
                <div className="line"></div>
                <h3>Planning</h3>
                <p>Custom relocation plan crafted around your scdeuale and requirment</p>
              </div>
              <div className="finish-card">
                <div className="iicon"><CiDeliveryTruck /></div>
                <span>03</span>
                <div className="line"></div>
                <h3>Moving Day</h3>
                <p>We asses your needs and provide a detailed transparent quate</p>
              </div>
              <div className="finish-card">
                <div className="iicon"><FaRegCheckCircle /></div>
                <span>04</span>
                <div className="line"></div>
                <h3>Completion</h3>
                <p>Custom relocation plan crafted around your scdeuale and requirment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Finish