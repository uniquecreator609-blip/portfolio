import React from 'react'
import './intro.css'
import profile from '../../picture/profile.jpg'
const Intro = () => {
  return (
    <section id="intro">
      <div className="introContant">
        <span className="hello">Hello,</span>
        <span className="introtext"> I`m <span className='introname'>Danish Khan</span> <br></br> Web Development</span>
         <p className='intropara'>I build responsive, user-friendly web applications with HTML , <br/>CSS , Javascript , React, PHP , and modern web technologies</p>
      </div>
      <img src={profile} alt="introImg" className="introImg" />
     
    </section>
  )
}

export default Intro