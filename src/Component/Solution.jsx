import React from 'react'
import { IoHomeOutline } from "react-icons/io5";
import { FaBuilding } from "react-icons/fa";
import { FiTruck } from "react-icons/fi";
import { FiCodesandbox } from "react-icons/fi";
import { SiTextpattern } from "react-icons/si";
import { SiRenovate } from "react-icons/si";
import { BsSignNoParking } from "react-icons/bs";
const Solution = () => {
  return (
    <>
    <div className="solution-main">
        <div className="container">
            <div className="solution">
                <div className="solution-header">
                <h5>Our Services</h5>
                <h2>Compernsive Relocation <br />Solution</h2>
                <p>From initial planning to final placement our end to end services ensure a sameless <br /> transition to your new location</p>
                </div>
                <div className="card-parent">
                    <div className="card-solution">
                        <div className="icons"><IoHomeOutline /></div>
                        <h3>Residential Moves</h3>
                        <p>Complete home relocation with meticulos care for your belongings and memorie </p>
                    </div>
                     <div className="card-solution">
                        <div className="icons"><FaBuilding /></div>
                        <h3>Commerical relocation</h3>
                        <p>Complete home relocation with meticulos care for your belongings and memorie </p>
                    </div>
                     <div className="card-solution">
                        <div className="icons"><FiTruck /></div>
                        <h3>Transport & logostics</h3>
                        <p>Complete home relocation with meticulos care for your belongings and memorie </p>
                    </div>
                     <div className="card-solution">
                        <div className="icons"><FiCodesandbox /></div>
                        <h3>Packing and unpacking</h3>
                        <p>Complete home relocation with meticulos care for your belongings and memorie </p>
                    </div>
                     <div className="card-solution">
                        <div className="icons"><SiTextpattern /></div>
                        <h3>Assembly and disassembly</h3>
                        <p>Complete home relocation with meticulos care for your belongings and memorie </p>
                    </div>
                     <div className="card-solution">
                        <div className="icons"><BsSignNoParking /></div>
                        <h3>No Parking Zone Setup</h3>
                        <p>Complete home relocation with meticulos care for your belongings and memorie </p>
                    </div>
                     <div className="card-solution">
                        <div className="icons"><SiRenovate /></div>
                        <h3>Renovation Service</h3>
                        <p>Complete home relocation with meticulos care for your belongings and memorie </p>
                    </div>
                     <div className="card-solution">
                        <div className="icons"><FiTruck /></div>
                        <h3>Disposal Service</h3>
                        <p>Complete home relocation with meticulos care for your belongings and memorie </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Solution