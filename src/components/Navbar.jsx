import { useRef, useState } from 'react'
import './Navbar.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { FaBars, FaTimes } from 'react-icons/fa'

function Navbar() {
  const [menu, setMenu] = useState('home')
  const menuRef = useRef()
  function openMenu() {
    menuRef.current.style.right = '0'
  }
  function closeMenu() {
    menuRef.current.style.right = '-350px'
  }
  return (
    <div className="navbar">
      <h1>ThoM</h1>
      <div className="nav-mob-open" onClick={openMenu}>
        <FaBars />
      </div>
      <ul ref={menuRef} className="nav-menu">
        <div className="nav-mob-close" onClick={closeMenu}>
          <FaTimes />
        </div>
        <li>
          <AnchorLink className="anchor-link" href="#home">
            <p onClick={() => setMenu('home')}>Home</p>
            {menu === 'home' ? <FaTimes /> : <></>}
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#about">
            <p onClick={() => setMenu('about')}>About me</p>{' '}
            {menu === 'about' ? <FaTimes /> : <></>}
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#services">
            <p onClick={() => setMenu('services')}>services</p>{' '}
            {menu === 'services' ? <FaTimes /> : <></>}
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#portfolio">
            <p onClick={() => setMenu('portfolio')}>Portfolio</p>{' '}
            {menu === 'portfolio' ? <FaTimes /> : <></>}
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            <p onClick={() => setMenu('contact')}>Contact</p>{' '}
            {menu === 'contact' ? <FaTimes /> : <></>}
          </AnchorLink>
        </li>
      </ul>
      <div className="nav-connect">
        <AnchorLink className="anchor-link" offset={50} href="#contact">
          <p onClick={() => setMenu('contact')}> Connect with me</p>
        </AnchorLink>
      </div>
    </div>
  )
}
export default Navbar
