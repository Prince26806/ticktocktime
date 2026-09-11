import react from "react";
import video from '../assets/TickTock.mp4'
import './Home.css'
import Man_cover from '../assets/Man_cover.png'
import Card from '../components/Card'
import { Link } from "react-router-dom";
import Collection from "./Collection";
import Reviews from "./Reviews";
import FeaturedProducts from "./FeaturedProducts";

function Home() {
    return (
        <div className="body">

            <video src={video} type="video/mp4" autoPlay muted loop className="video"></video>

            <div className="split-container">
                <br></br><br></br><br></br>
                <br></br><br></br><br></br>
                <div className="Conten-side">
                    <h1 id="sectxt">
                        TICK TOCK TIME
                        <br></br><br></br>

                        Time That Defines Your Style
                        <br></br><br></br>

                        Discover premium watches designed to make <br></br>
                        every moment unforgettable.
                        <br></br><br></br>

                        <Link to="/Collection"  className="shop_now">Discover New &rarr;</Link>
                    </h1>
                </div>

                <div className="photo-side">
                    <img src={Man_cover}></img>
                </div>


            </div>
            <br></br><br></br><br></br>
            <br></br><br></br><br></br>
            <FeaturedProducts/>
            
           
            <br></br><br></br>
            <Reviews/>
        </div>
    )
}

export default Home;