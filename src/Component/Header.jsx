import React, {useState, useEffect, useCallback } from 'react'
import { IoCallOutline } from "react-icons/io5";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";

const Header = () => {
    const [toggle, setToggle] = useState(false)
    // Initialize state with current window width
    const [width, setWidth] = useState(window.innerWidth);

    // Function to update the width state
    const updateWidth = useCallback(() => {
        setWidth(window.innerWidth);
    }, []); // Empty dependency array means this function is created once

    useEffect(() => {
        // Add event listener for window resize
        window.addEventListener('resize', updateWidth);

        if (width > 767) {
            setToggle(false);
        }

        // Cleanup function to remove event listener when component unmounts
        return () => window.removeEventListener('resize', updateWidth);
    }, [updateWidth, width]); // Dependency array ensures the listener is set up correctly


    const handleclick = () => {
        if (toggle) {
            setToggle(false);
        } else {
            setToggle(true);
        }
    }
    return (
        <>
            <div className="header-main">
                <div className="container">
                    <div className="header">

                        <div className="logo">
                            <div className="icon">D</div>
                            <div>
                                <h2>Dynamic Movers</h2>
                                <p>Premium relocation</p>
                            </div>
                        </div>
                        <div className={`nav ${toggle ? "active" : ""}`}>
                            <div className={`top-sec ${toggle ? "top-sec--active" : ""}`}>
                                <h2>Dynamic</h2>


                                <button onClick={handleclick}>
                                    <RxCross2 />
                                </button>
                            </div>
                            <ul>
                                <li><a href="#">Our Process</a></li>
                                <li><a href="#">Services</a></li>
                                <li><a href="#">About Us</a></li>
                                <li><a href="#"> contact us</a></li>
                            </ul>

                        </div>
                        <button className='menu' onClick={handleclick}>
                            <IoIosMenu />
                        </button>
                        <div className="btn">
                            <a href="#"><IoCallOutline /> + 896456321</a>
                            <a href="#" className='get'> Get a Quate</a>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Header