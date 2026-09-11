import "./Loader.css";

function Loader() {
    return (
        <div className="loader-screen">
            <div className="clock-loader">
                <div className="clock-hand hour"></div>
                <div className="clock-hand minute"></div>
                <div className="clock-center"></div>
            </div>

            <h2>Tick Tock Time</h2>
            <p>Loading...</p>
        </div>
    );
}

export default Loader;