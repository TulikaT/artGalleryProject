import React from 'react';
import'./Footer.css';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

function Footer() {
  return (
    <footer >
        <div className='footer-info'>
            <div className='info'>
                <h3>About Us</h3>
                <p>Here choices are unlimited, You will find works that you love and take away with you.</p>
            </div>
            <div className='quick-links'>
                <h3 >Quick Links</h3>
                <ul className='links'>
                    <li><NavLink to='/'>Home</NavLink> </li>
                    <li><NavLink to='/paintings' >Paintings</NavLink></li>
                    <li><NavLink to='/about' >About</NavLink></li>
                    <li><NavLink to='/contact' >Contact</NavLink></li>
                </ul>
            </div>
            <div>
                <h3>Follow Us</h3>
                <ul className='font-icons'>
                    <li>
                        <FontAwesomeIcon className='icon' icon="fa-brands fa-square-facebook" />
                    </li>
                    <li>
                        <FontAwesomeIcon className='icon' icon="fa-brands fa-square-x-twitter" />
                    </li>
                    <li>
                        <FontAwesomeIcon className='icon' icon="fa-brands fa-square-linkedin" />
                    </li>
                    <li>
                        <FontAwesomeIcon className='icon' icon="fa-brands fa-square-instagram" />
                    </li>
                </ul>
            </div>
        </div>
        <hr />
        <div className='copyright'>
            &copy; Art Galley 2025. All right reseved
        </div>
    </footer>
  )
}

export default Footer
