import React from 'react'
import { BsTrophy } from "react-icons/bs";
const Move = () => {
    return (
        <>
            <div className="move-main">
                <div className="container">
                    <div className="move">
                        <div className='germany'> Germany Trusted Relocation Partner</div>
                        <h1>your ,move <span>Perfected</span></h1>
                        <p>Experience stress- free relocation germany premier moving service. <br /> from meticulous packing to seamless delivery we handle every details <br /> with precision and care so you can focus on your new begnning </p>
                        <div className="btns">
                            <a href="#" className='first'>Request a premium Quote</a>
                            <a href="#" className='second'> Explore Our Services</a>
                        </div>

                        <div className="features-parent">

                            <div className="feature-card">
                                <div className="feature-icon"><BsTrophy /></div>
                                <div className='feature-card--text'>
                                    <h3>Fully Insured</h3>
                                    <p>Complete protection</p>
                                </div>

                            </div>

                            <div className="feature-card">
                                <div className="feature-icon"><BsTrophy /></div>
                                <div className='feature-card--text'>
                                    <h3>On-Time Delivery</h3>
                                    <p>98 punctuality rate</p>
                                </div>

                            </div>

                            <div className="feature-card">
                                <div className="feature-icon"><BsTrophy /></div>
                                <div className='feature-card--text'>
                                    <h3>15+ years</h3>
                                    <p>Industry Experties</p>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Move