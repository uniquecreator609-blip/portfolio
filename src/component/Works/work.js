import React from 'react'
import './work.css'
import des from '../../picture/des.jpeg'
const Work = () => {
  return (
      <section id="work">
        <h2 className='head'>My Portfolio</h2>
        <span className='subhead'>I take pride in paying attention to the smallest details and making sure that my work is pixel perfect. I am excited to bring my skills and experience to help businesses achieve their goals and create a strong online presence.</span>
        <div className="workImgs">
          <img src={des} alt="project1" className='workimg'/>
          <img src={des} alt="project1" className='workimg'/>
          <img src={des} alt="project1" className='workimg'/>
          <img src={des} alt="project1" className='workimg'/>
          <img src={des} alt="project1" className='workimg'/>
        </div>
    </section>
  )
}

export default Work