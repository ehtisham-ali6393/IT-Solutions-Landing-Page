import "./about_block.css"
import { IoBag } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa";
import { MdGraphicEq } from "react-icons/md";



function About_Block() {

  return (
    <div className="about-block">
        <div className="about-title"><b>How it Works</b></div>
        <div className="about-container">
            <div className="about-card">
                <button className="card-button-icon"><IoBag /></button>
                <h1 className="text-card-about">UI/UX</h1>
                <p className="para-card-about">Make your website design / mobile application <b/>
                   design more colorful and give a cool impression <b/>
                   on the eyes of the user</p>
                <h3 className="text-h3">Explore <FaArrowRight /></h3>   
            </div>
            <div className="about-card">
                <button className="card-button-icon"><MdGraphicEq /></button>
                <h1 className="text-card-about">Development</h1>
                <p className="para-card-about">Create customizable illustrations with
                   attractive designs that are made visually
                   through high creativity</p>
                <h3 className="text-h3">Explore <FaArrowRight /></h3>   
            </div>
            <div className="about-card">
                <button className="card-button-icon"><MdGraphicEq /></button>
                <h1 className="text-card-about">Database Security</h1>
                <p className="para-card-about">Create 2d / 3d video animation in a short <br/>
                   period of time designed to promote a <br/>
                   company product</p>
                <h3 className="text-h3">Explore <FaArrowRight /></h3>   

            </div>
        </div>

    </div>


  )
}

export default About_Block
