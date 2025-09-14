import './About.css'
import about_img from '../../assets/about.jpg'
import profile_img from '../../assets/profile.jpg'

function About() {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About me</h1>
        <img src={about_img} alt="about me" height="10px" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img
            src={profile_img}
            width="200px"
            height="350px"
            className="pro-img"
          />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              I'm an experienced Frontend Developer with 3 years of experience.
            </p>
            <p>
              As a skilled software developer with a passion for sharing
              knowledge I've had the opportunity to teach and mentor students in
              web development,guilding them through the intricacies of coding
              and helping them bring their projects to life. With a strong
              foundation in software development and a knack for explaining
              complex concept in an approachable way I've been able to make a
              positive impact on the next generation of developers
            </p>
          </div>
          <div className="about-skills">
            <div className="about-skill">
              <p>HTML & CSS</p> <hr style={{ width: '95%' }} />
            </div>
            <div className="about-skill">
              <p>BOOTSTRAP & TAILWIND</p>
              <hr style={{ width: '80%' }} />
            </div>
            <div className="about-skill">
              <p>JAVASCRIPT</p>
              <hr style={{ width: '75%' }} />
            </div>
            <div className="about-skill">
              <p>REACT.JS</p> <hr style={{ width: '70%' }} />
            </div>
            <div className="about-skill">
              <p>NEXT.JS</p> <hr style={{ width: '65%' }} />
            </div>
            <div className="about-skill">
              <p>NODE.JS</p> <hr style={{ width: '60%' }} />
            </div>
            <div className="about-skill">
              <p>EXPRESS.JS</p> <hr style={{ width: '60%' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="about-achievements">
        <div className="about-achievement">
          <h1>3+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>10+</h1>
          <p>PROJECT COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>3+</h1>
          <p>HAPPY CLIENT</p>
        </div>
      </div>
    </div>
  )
}
export default About
