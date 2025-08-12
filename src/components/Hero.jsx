import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import HeroBackground from "../assets/Hero-background.jpg";
import bridge from "../assets/bridge-shoot.jpg";
import model from "../assets/model-shoot.jpg";
import Birthday from "../assets/brithdayshoot.jpg";
import "../style/Hero.css";

const Hero = () => {
  const slides = [
    { img: HeroBackground, text: "Nature Photography" },
    { img: bridge, text: "Bridge Photography" },
    { img: model, text: "Model Photography" },
    { img: Birthday, text: "Birthday Photography" },
  ];

  return (
    <div>
      {/* Hero Slider */}
      <div className="hero-container">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 10000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          effect="fade"
          className="hero-swiper"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="hero-slide">
                <img
                  className="hero-img"
                  src={slide.img}
                  alt={`Slide ${index}`}
                />
                <h1>{slide.text}</h1>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Hero Main Content */}
      <div className="hero-main">
        <div className="hero-content">
          <div className="img-box">
            <div>
              <img className="top-right" src={bridge} alt="Bridge" />
              <img className="bottom-img" src={model} alt="Model Shoot" />
              <img className="left-img" src={Birthday} alt="Birthday Shoot" />
            </div>
          </div>

          <div className="text-box">
            <h2 className="text-h2">Capturing Moments,</h2>
            <span className="text-span">Creating Memories</span>
            <div className="main-statement">
              <p>
                Welcome to Basit Sawati Photography, where every click is a
                story, and every frame is a masterpiece. We passionately
                freeze moments in time, crafting unforgettable memories
                through a blend of creativity and cutting-edge technology.
              </p>
            </div>
            <ul className="main-list">
              <li>Unforgettable Moments, Captured</li>
              <li>Creative Excellence</li>
              <li>Cutting-Edge Technology, Timeless Results</li>
            </ul>
            <button className="Connect-btn">Let's Connect</button>
          </div>

          <div className="Svg-container">
            <div className="gold-cube"></div>
            <div className="black-cube"></div>
          </div>
        </div>
      </div>

      {/* Section with Scrolling Background */}
      <section className="section-display">
        <div>
          <h1 className="section-taxt">
            Unleash Memories, <br />
          </h1>
          <span className="outlineText-secondary">
            Frame by Frame
          </span>
        </div>
      </section>
    </div>
  );
};

export default Hero;
