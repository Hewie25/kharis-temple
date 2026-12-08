import {Link} from 'react-router-dom'

function Events() {
    return(
        <>
            <section className="page-header">
                <div className="container">
                    <h1>Events</h1>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2>Upcoming & Annual Events</h2>
                    <div className="grid-2">
                        <div className="card">
                            <h3>Greater Works 2026</h3>
                            <p className="date">3rd – 7th August 2026</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p><br/>
                            <Link to="#" className="btn btn-sm">Learn More</Link>
                        </div>

                        <div className="card">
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
                            <Link to="#" className="btn btn-sm">Learn More</Link>
                        </div>

                        <div className="card">
                            <h3>Life Walk</h3>
                            <p className="date">Annual</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nisi. Nulla quis sem at nibh elementum imperdiet.</p><br/>
                            <Link to="#" className="btn btn-sm">Learn More</Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Events