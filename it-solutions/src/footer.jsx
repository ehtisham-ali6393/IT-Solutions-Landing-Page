import './footer.css'
import { IoLogoBitbucket } from "react-icons/io";
import { MdOutlineLocationOn } from "react-icons/md";
import { IoMailOutline } from "react-icons/io5";
import { IoCallOutline } from "react-icons/io5";


function Footer() {

    return (
        <div className="footer">

            <div className="footer-box-sides">
                <p className='para-title-footer'> <IoLogoBitbucket className='logo-footer' /> tanahstudio</p>
                <p className='para-footer-box'><MdOutlineLocationOn className='logo-footer' /> 8819 Ohio St. South Gate,<br/>CA 90280</p>
                <p className='para-footer-box'><IoMailOutline className='logo-footer'/> Ourstudio@hello.com</p>
                <p className='para-footer-box'><IoCallOutline className='logo-footer'/> +1 386-688-3295</p>
            </div>

            <div className="footer-box-middle">
                <p className='para-title-footer'>Service</p>
                <p className='para-footer-box'>UI/UX Design</p>
                <p className='para-footer-box'>Mobile Dev</p>
                <p className='para-footer-box'>IT Consultancy</p>
                <p className='para-footer-box'>Web Dev</p>
                <p className='para-footer-box'>Development</p>
                <p className='para-footer-box'>QA Testing</p>
            </div>

            <div className="footer-box-middle">
                <p className='para-title-footer'>Company</p>
                <p className='para-footer-box'>Service</p>
                <p className='para-footer-box'>Features</p>
                <p className='para-footer-box'>Our Team</p>
                <p className='para-footer-box'>Portfolio</p>
                <p className='para-footer-box'>Blog</p>
                <p className='para-footer-box'>Contact Us</p>
            </div>

            <div className="footer-box-middle">
                <p className='para-title-footer'>Our Social Media</p>
                <p className='para-footer-box'>Dribbble</p>
                <p className='para-footer-box'>Behance</p>
                <p className='para-footer-box'>Medium</p>
                <p className='para-footer-box'>Instagram</p>
                <p className='para-footer-box'>Facebook</p>
                <p className='para-footer-box'>Twitter</p>
            </div>

            <div className="footer-box-sides">
                <p className='para-title-footer'>Join a Newsletter</p>
                <p className='para-footer-box'>Your Email</p>
                <input className='input-box-footer' type="text" placeholder='Enter Your Email' />
                <button className='button-footer'>Send</button>
                <p className='para-footer-box'>Copyright Tanah Air Studio</p>

            </div>





        </div>


    )
  }
  
  export default Footer
  