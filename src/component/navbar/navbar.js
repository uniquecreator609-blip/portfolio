import React from 'react';
import { useState } from 'react';
import './navbar.css';
import logoo from '../../picture/logoo.jpg';
import { Link } from 'react-scroll';
import OIP from '../../picture/OIP.jpeg';
import menuu from '../../picture/menuu.png';
const Navbar = () => {
  const[show,setShow]=useState(false);
  return (
    <nav className='navbar'>
        <img src={logoo} alt="Logo" className='logo'/>
        <div className="nav-items">
            <Link activeClass='active' to='intro' spy={true} smooth={true} offset={-50} duration={500} className='nav-item' >Home</Link>
            <Link activeClass='active' to='skill' spy={true} smooth={true} offset={-50} duration={500} className='nav-item' >About</Link>
            <Link activeClass='active' to='work' spy={true} smooth={true} offset={-50} duration={500} className='nav-item' >Portfolio</Link>
            <Link activeClass='active' to='' spy={true} smooth={true} offset={-50} duration={500} className='nav-item' >Skills</Link>
        </div>
        <button className="btn" onClick={()=>{
          document.getElementById('contact').scrollIntoView({behavior:'smooth'});
        }}>
            <img src={OIP} alt="" className='btnImg'/>Contact Me</button>

        <img src={menuu} alt="Logo" className='logo' onClick={()=>setShow(!show)}/>
        <div className="mob-items" style={{display:show?'flex':'none'}}>
            <Link activeClass='active' to='intro' spy={true} smooth={true} offset={-50} duration={500} className='mob-item' onClick={()=>setShow(false)} >Home</Link>
            <Link activeClass='active' to='skill' spy={true} smooth={true} offset={-50} duration={500} className='mob-item'  onClick={()=>setShow(false)}>About</Link>
            <Link activeClass='active' to='work' spy={true} smooth={true} offset={-50} duration={500} className='mob-item'  onClick={()=>setShow(false)}>Portfolio</Link>
            <Link activeClass='active' to='' spy={true} smooth={true} offset={-50} duration={500} className='mob-item'  onClick={()=>setShow(false)}>Skills</Link>
             <Link activeClass='active' to='contact' spy={true} smooth={true} offset={-50} duration={500} className='mob-item'  onClick={()=>setShow(false)}>Contact</Link>
        </div>
    </nav>
  )
}

export default Navbar