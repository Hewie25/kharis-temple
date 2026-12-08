import {Link} from 'react-router-dom'

function About() {
    return(
        <>
            <section className="page-header">
                <div className="container">
                    <h1>Ways to Give</h1>
                </div>
            </section>

            <section className="section give-section">
                <div className="container">
                    <p className="quote">“The generous soul will be made rich, and he who waters will also be watered himself.” – Proverbs 11:25</p>
                    <div className="grid-3">
                        <div className="card">
                            <h3>Mobile Money</h3>
                            <p>Lorem ipsum dolor sit amet.<br/>
                            Account: XXXXXXXXXX<br/>
                            Name: ICGC Kharis Temple</p>
                        </div>

                        <div className="card">
                            <h3>Bank Transfer</h3>
                            <p>Lorem ipsum dolor sit amet.<br/>
                            Account: XXXXXXXXXX<br/>
                            Bank: Sample Bank</p>
                        </div>

                        <div className="card">
                            <h3>Online Giving</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Give securely online.</p>
                            <p className="cta">
                                <Link to="#" className="btn btn-sm">Give Online</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section light">
                <div className="container">
                    <h2>Thank You</h2>
                    <p className="text">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Your generosity helps us continue the work of the ministry and reach more people with the gospel.
                    </p>
                </div>
            </section><br/><br/>
        </>
    )
}

export default About