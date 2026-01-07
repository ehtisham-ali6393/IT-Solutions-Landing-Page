import './navbar.css'
import { IoLogoRss } from "react-icons/io5";


function Navbar() {

    return (

        <div className="navbar">
            <div className="logo-box">
            <IoLogoRss className='logo-navbar'/>
            <p><b>logo</b>ipsum</p>
            </div>
            <div className="menu-navbar">
                <ul>
                    <a className='menu-items'>Home</a>
                    <a className='menu-items'>About</a>
                    <a className='menu-items'>Services</a>
                    <a className='menu-items'>How it Works</a>
                    <a className='menu-items'>Contact Us</a>
                </ul>
            </div>
            <button className='button-menu'>Let's Talk</button>

        </div>

    )
  }
  
  export default Navbar
  