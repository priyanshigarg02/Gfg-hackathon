import "../styles/homepage.css"
import herobg from "../../assets/hero-banner.png"
import { useNavigate } from "react-router-dom";
export default function Homepage() {

    const navigate = useNavigate();

    return (
        <div className="homepage">
            <nav className="navbar">
                <div className="nav-logo">
                    <div className="icon">
                        <h2 className="logo">M</h2>
                    </div>
                    <div >
                        <h2 className="nav-title">Mini BI</h2>
                    </div>
                </div>
                <div className="nav-links">
                    <a href="#">Features</a>
                    <a href="#">Pricing</a>
                    <a href="#">Contact</a>
                </div>
                <div className="nav-button">
                    <button className="login-btn" onClick={() => navigate("/login")}>
      Login
    </button>
                </div>
            </nav>

            <section>
                <div className="content">
                    <div className="heading-container">
                        <h1 className="main-heading">✨ Simple data analytics for everyone</h1>
                    </div>

                    <div className="sub-heading-container
                  ">
                        <h1 className="title-2">Mini BI</h1>
                        <h1 className="title-3">Dashboard</h1>
                        <p className="sub-heading">Analyze your data with simple queries. No complex setup, no
                            steep learning curve. Just insights when you need them most.</p>
                    </div>
                </div>
                <div className="image">
                    <img src={herobg} alt="Dashboard Illustration" />
                </div>
            </section>
            <footer>
                <h1>Mini BI</h1>
                <div className="nav-links">
                    <a href="#">Privacy</a>
                    <a href="#">Terms</a>
                    <a href="#">Support</a>
                </div>
                <p>&copy; 2023 Mini BI. All rights reserved.</p>

            </footer>
        </div>
    );
}