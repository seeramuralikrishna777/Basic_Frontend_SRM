import "../index.css";

function Hero() {
    return (
        <>
            <div className="hero">
                <div className="hero-image">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQekqJInQdMToIlCwXzj3xRf-WQtLw_KIhbPg&s"
                        alt="Hero Image"
                    />
                </div>

                <div className="hero-section">
                    <div>
                        <h1>MERN Stack Training</h1>
                    </div>

                    <div>
                        The MERN stack is a popular, JavaScript-centric framework
                        used to build modern, full-stack web applications. It
                        comprises four key technologies: MongoDB, Express, React,
                        and Node.js. Using a single language across the entire
                        project streamlines development and allows for smooth data
                        handling.
                    </div>

                    <div className="hero-meta">
                        <div className="meta-data">
                            <strong>Date</strong>
                            <p>17 June 2026</p>
                        </div>

                        <div className="meta-data">
                            <strong>Time</strong>
                            <p>03:30 pm</p>
                        </div>

                        <div className="meta-data">
                            <strong>Author</strong>
                            <p>Murali Krishna</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Hero;