import React from 'react'
import { MdOutlinePhone } from "react-icons/md";
import { MdOutlineEmail } from "react-icons/md";
const Relocatation = () => {
  return (
    <>
    <div className="relocate-main">
        <div className="container">
            <div className="relocate">
                <div className="relocate-header">
                    <h5>Ready To Move</h5>
                    <h1>Lets Plan Your Perfect Relocation</h1>
                    <p>Get A personalized Quote tailored to your specific needs. our team is ready to make your move seanless and stress free</p>
                </div>
                <div className="btn-group">
                    <a href="#" className='primary'>Request your free quate</a>
                    <a href="#" className='seconadary'> Schedule a Consultation</a>
                </div>
                <div className="contact">
                    <span><MdOutlinePhone /> + 49 123 156 875</span>
                    <span><MdOutlineEmail /> info@dynamicmovers.de</span>
                </div>
                <div className="dynamic-text">
                    <p>fee consoltation .no obligation .response within 24 hrs</p>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Relocatation