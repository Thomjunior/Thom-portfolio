import './Hero.css'
import profile_img from '../assets/profile.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
function Hero() {
  return (
    <div id="home" className="hero">
      <img src={profile_img} height="200px" width="200px" />
      <h1>
        <span>I'm Thom Ekpo,</span>a frontend developer based in Nigeria.
      </h1>
      <p>I am a frontend developer from Nigeria with 3 years of Experience</p>
      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            Connect with me
          </AnchorLink>
        </div>

        {/* <div className="hero-resume">my resume</div> */}
      </div>
    </div>
  )
}
export default Hero
