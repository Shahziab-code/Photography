import HeroBackground from "../assets/Hero-background.jpg";
import "../style/Hero.css";
const Hero = () => {
  return (
    <div>
        <img className="hero-img" src={HeroBackground} alt="background-Img" />
    </div>
  )
}

export default Hero