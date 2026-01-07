import './blog_block.css'


function Blog_Block() {

    return (
        <div className="blog-block">
            <h1 className='title-blog'>Our Latest News</h1>
            <div className="blog-container">

                <div className="blog-card">
                    <div className="info-card-blog-1">
                        <h2 className='text-blog'>How to make a website look more attractive with illustrations</h2>
                    </div>
                </div>

                <div className="blog-card">
                    <div className="info-card-blog-1">
                        <h2 className='text-blog'>8 Rules of Thumb in UI Design</h2>
                    </div>
                </div>

                <div className="blog-card">
                    <div className="info-card-blog-1">
                        <h2 className='text-blog'>How to build strong portfolio and get a Job in UI/UX</h2>
                    </div>
                </div>


            </div>

        </div>


    )
  }
  
  export default Blog_Block
  