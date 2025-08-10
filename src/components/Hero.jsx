import HeroBackground from "../assets/Hero-background.jpg";
import "../style/Hero.css";

const Hero = () => {
  return (
    <div>
    <div className="hero-container">
      <img className="hero-img" src={HeroBackground} alt="background-Img" />
      <h1>Nature Photography</h1>
    </div>
    <main className="hero-main">
      <div className="hero-content">

      </div>
      <div className="hero-heading">
        <h2>
          Capture the Beautiful Moments of your life
        </h2>
      </div>
      <div className="hero-text">

      </div>
    </main>
    </div>
  );
};

export default Hero;
