import './Contact.css'
import {
  FaFacebook,
  FaHome,
  FaLinkedin,
  FaMailBulk,
  FaPhone,
  FaTwitter,
  FaCoffee,
} from 'react-icons/fa'

function Contact() {
  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
        <FaCoffee className="img" />
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Lets talk</h1>
          <p>
            I'm currently available to take on new projects,so feel free to
            reach out to me
          </p>
          <div className="contact-details">
            <div className="contact-detail">
              <FaMailBulk
                size={20}
                style={{ color: 'white' }}
                className="img"
              />
              <p>thompsoneneo1@gmail.com</p>
            </div>
            <div className="contact-detail">
              {' '}
              <FaPhone size={20} style={{ color: 'white' }} className="img" />
              <p>08129145788</p>
            </div>
            <div className="contact-detail">
              {' '}
              <FaHome size={20} style={{ color: 'white' }} className="img" />
              <p>1,Daleko street,Ejigbo Lagos. Nigeria</p>
            </div>
          </div>
        </div>
        <div className="contact-right">
          <form className="contact-right">
            <label htmlFor="">Your Name</label>
            <input type="text" placeholder="Enter your Name" />
            <label htmlFor="email">Your Name</label>
            <input type="email" placeholder="Enter your Email" name="email" />
            <label htmlFor="email">write your message here</label>
            <textarea
              name="message"
              rows="8"
              placeholder="Enter your Message"
            />
            <button type="submit" className="contact-submit">
              Submit now
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
export default Contact
