import {Link} from 'react-router-dom'
import Cards from '../components/Cards.jsx'

function Testimonies(){
  return(
    <>  
        <section className="testimonies">
                <div className="container">
                    <h2>Share Your Testimony!</h2>
                    <div className="grid-2">
                        <div className="card">
                            <h3>No testimonies have been added yet!</h3>
                            <p><br/> We would love to hear what God has been up to in your life. Also know that the more we share what God has done in our lives, the more He blesses us. <br/>Share your testimony today to inspire someone!</p><br/>
                            <Link to="/reachout" className="btn btn-sm">Share Yours!</Link>
                            <Cards />
                        </div>
                        

                       {/* <div className="card">
                            <h3>40 Days of Power</h3>
                            <p className="date">Coming Soon</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.</p><br/>
                            <Link to="#" className="btn btn-sm">Learn More</Link>
                        </div>

                        <div className="card">
                            <h3>Crossover 2026</h3>
                            <p className="date">31st December 2026</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.</p><br/>
                            <Link to="#" className="btn btn-sm">Learn More</Link>
                        </div>

                        <div className="card">
                            <h3>Fresh Start</h3>
                            <p className="date">January</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p><br/>
                        </div>

                         <div className="card">
                            <h3>Life Walk</h3>
                            <p className="date">Annual</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nisi. Nulla quis sem at nibh elementum imperdiet.</p><br/>
                            
                        </div> */}
                    </div>
                </div>
            </section>
    </>
  )
}

export default Testimonies;