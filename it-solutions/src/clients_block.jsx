import './clients_block.css'


function Clients_Block() {

    return (
        <div className="clients-block">
            <div className="clients-container">
                <div className="clients-container-box-left">
                    <h1 className='title-clients'>How about some <br/> fact number <br/> about us</h1>
                </div>

                <div className="clients-container-box-right">
                    <div className="milestone-clients-container">
                        <div className="milestone-box">
                            <h1 className='text-box'>12.8K</h1>
                            <p className='para-box'>Years Experience</p>
                        </div>
                        <div className="milestone-box">
                            <h1 className='text-box'>375K</h1>
                            <p className='para-box'>Work Completed</p>
                        </div>
                        <div className="milestone-box">
                            <h1 className='text-box'>19.2K</h1>
                            <p className='para-box'>Clients Satisfied</p>
                        </div>
                    </div>

                    <p className='para-lorem'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.<br/> Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>

                    <p className='para-footer'>See our works</p>
                </div>

            </div>

        </div>


    )
  }
  
  export default Clients_Block
  