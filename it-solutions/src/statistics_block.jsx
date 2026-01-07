import './statistics_block.css'


function Statistics_Block() {

    return (
        <div className="statistics-block">
            <h1 className='title-statistics'>Our Statistic</h1>
            <p className='para-statistics'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</p>
            <p className='para-statistics'>tempor incididunt ut labore et dolore magna aliqua.</p>

            <div className="milestone-container">

                <div className="milestone-card-left">
                    <div className="side-pad-l"></div>
                    <div className="card-num-l">489</div>
                    <p>Happy <br/> Client</p>
                    <div className="milestone-image-l"></div>
                </div>

                <div className="milestone-card-right">
                    <div className="side-pad-r"></div>
                    <div className="card-num-r">325</div>
                    <p>Project <br/> Done</p>
                    <div className="milestone-image-r"></div>
                </div>

            </div>

        </div>


    )
  }
  
  export default Statistics_Block
  