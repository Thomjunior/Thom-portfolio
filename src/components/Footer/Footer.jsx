import './Footer.css'
import { FaFacebook, FaMailBulk } from 'react-icons/fa'

function Footer() {
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <FaFacebook size={20} style={{ color: 'white' }} />
          <p>
            I am a frontend developer from,Nigeria with 3 year of experience
          </p>
        </div>
        <div className="footer-top-right">
          <div className="footer-email-input">
            <FaMailBulk />
            <input type="email" placeholder="Enter your Email" />
          </div>
          <div className="footer-subscribe">Subscribe</div>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p className="footer-bottom-left">
          (c)2025 Thompson Ekpo.All rights reserved
        </p>
        <div className="footer-bottom-right">
          <p>Term of services</p>
          <p>Privacy policy</p>
          <p>Connect with me</p>
        </div>
      </div>
    </div>
  )
}
export default Footer
