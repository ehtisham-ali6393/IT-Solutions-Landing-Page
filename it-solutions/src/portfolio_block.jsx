import './portfolio_block.css'
import { FaArrowRight } from "react-icons/fa";


function Portfolio_Block() {

    return (

        <div className="portfolio-block">
            <div className="portfolio-container">
                <div className="portfolio-container-box-1">
                    <h1 className='title-box-1'>Our Works</h1>
                    <p className='para-box-1'>Leverage agile frameworks to provide a robust <br/> 
                    synopsis for high level overviews. </p>
                    <button className='button-menu'>Get Started</button>
                </div>
                <div className="portfolio-container-box-2">
                    <p className='para-box-2'>UI/UX & Dev</p>
                    <h4 className='title-box-2'>Odading Market <br/> eCommerce Website <br/> Design and Development</h4>
                    <h4 className="text-h4">Read More <FaArrowRight /></h4>   

                </div>
                <div className="portfolio-container-box"></div>
                <div className="portfolio-container-box"></div>
                <div className="portfolio-container-box"></div>
                <div className="portfolio-container-box"></div>

            </div>

        </div>

    )
  }
  
  export default Portfolio_Block
