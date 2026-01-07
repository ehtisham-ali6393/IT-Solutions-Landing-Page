import "./hero_block.css"
import { IoLogoIonic } from "react-icons/io5";
import { IoLogoXing } from "react-icons/io5";
import { IoLogoStencil } from "react-icons/io5";



function Hero_Block() {

  return (
    <div className="hero-block">
        <div className="hero-container-main">
            <div className="hero-left">
                <h1 className="title-hero">Creative Design and Development for your product</h1>
                <p className="para-hero">Helped more than 200+ startups to develop their website</p>
                <button className='button-menu'>Get Started</button>

                <div className="company-logo-box">
                    <div className="company-logo">
                        <IoLogoIonic />
                        <p className="para-company-logo">Company <br/>Text Logo</p>
                    </div>
                    <div className="company-logo">
                        <IoLogoXing />
                        <p className="para-company-logo">Company <br/>Tag Line</p>
                    </div>
                    <div className="company-logo">
                        <IoLogoStencil />
                        <p className="para-company-logo">A Company <br/> Logo</p>
                    </div>

                </div>

            </div>

            <div className="hero-right">
                <div className="hero-image-box-left">
                    <div className="image-left-box-1"></div>
                    <div className="image-left-box-2"></div>
                </div>
                <div className="hero-image-box-middle">
                    <div className="image-middle-box"></div>
                </div>
                <div className="hero-image-box-right">
                    <div className="image-right-box-1"></div>
                    <div className="image-right-box-2"></div>
                </div>

            </div>
        </div>
        <div className="hero-container-footer">
            <div className="footer-info-container">
                <div className="info-social-media">
                    <a>Li</a>
                    <a>Ig</a>
                    <a>Tw</a>
                    <a>Dr</a>
                    <a>Be</a>
                </div>
                <div className="info-contacts">
                    <p>Odading Street</p>
                    <p>+62 8787 8787</p>
                </div>
            </div>
        </div>

    </div>

  )
}

export default Hero_Block
