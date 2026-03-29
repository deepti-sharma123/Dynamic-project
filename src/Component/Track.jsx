import React from 'react'
import { CiCalendar } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { CiCalculator1 } from "react-icons/ci";
import { FiUsers } from "react-icons/fi";

const Track = () => {
  return (
    <>
    <div className="track-main">
        <div className="container">
            <div className="track">
                <div className="track-header">
                    <h5>Our Truck Record</h5>
                    <h1>Number That Speak Trust</h1>
                    <p>Our Commitment to Excellence is reflected in every move  we completed every and every client  we serve.</p>
                </div>
                <div className="track-parent">
                    <div className="track-card">
                        <div className="icoon"><CiCalendar /></div>
                        <h1>15+</h1>
                        <h4>Years of Experience</h4>
                        <p>Trusted Expertise Since 2009</p>
                    </div>
                     <div className="track-card">
                        <div className="icoon"><CiLocationOn /></div>
                        <h1>50+</h1>
                        <h4>Countries Served</h4>
                        <p>Global Reach Local Care</p>
                    </div>
                     <div className="track-card">
                        <div className="icoon"><CiCalculator1 /></div>
                        <h1>500+</h1>
                        <h4>Corparate Client</h4>
                        <p>Enterprise- Ready Solution</p>
                    </div>
                     <div className="track-card">
                        <div className="icoon"><FiUsers /></div>
                        <h1>25k+</h1>
                        <h4>Families Moved</h4>
                        <p>Homes handle with care</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Track