import React from 'react'
import { CiLocationOn } from "react-icons/ci";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoIosTime } from "react-icons/io";

const Footer = () => {
  return (
    <>
    <div className="footer-main">
        <div className="container">
            <div className="footer">
                <div className="left-foot">
                    <div className="logos">
                        <div className="logos-box">D</div>
                        <h3>Dynamic Movers</h3>
                        
                    </div>
                    <p>Germanys trusted relocation partner deliverying excellence in moving services since 2008</p>
                </div>
                <div className="mid-footer">
                    <h4>Services</h4>
                    <ul>
                        <li>Residential Moving </li>
                        <li>Commercial relocation</li>
                        <li>International Moves</li>
                        <li>Packing service</li>
                        <li>Storage Solution</li>
                    </ul>
                </div>
                <div className="mid-footer">
                    <h4>Company</h4>
                    <ul>
                        <li>About Us</li>
                        <li>Our Team</li>
                        <li>Career </li>
                        <li>Blog</li>
                        <li>Press</li>
                    </ul>
                </div>
                <div className="mid-footer">
                    <h4>Contact</h4>
                    <ul>
                        <li><CiLocationOn /> Berlin Germany</li>
                        <li><FaPhoneAlt />  +49 123 456 789</li>
                        <li><MdEmail />    info@dynamicmover.de</li>
                        <li><IoIosTime />  Mon-Sat : 9AM-6AM</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>2024 dynamic movers gmbh .all right reserved </p>
            </div>
        </div>
    </div>
    </>
  )
}

export default Footer