import React from 'react'
import './skill.css'
import des from '../../picture/des.jpeg'
import ui from '../../picture/ui.png'
import web from '../../picture/web.jpg'
const Skill = () => {
  return (
   <section id='skill'>
    <span className='skill_title'>What I Do</span>
    <span class name="skill_description">A passionate and detail-oriented web development student seeking to apply my knowledge of HTML, CSS, JavaScript,React.Js and PHP in a growth-focused organization. Eager to contribute to dynamic projects and enhance user experience</span>
   <div className='skillbars'>
    <div className='skillbar'>
        <img src={des} alt=''className='skillImg'/>
        <div>
            <h2>Web Design</h2>
            <p>This is demo text you can write your own content</p>
        </div>
    </div>
    <div className='skillbar'>
        <img src={ui} alt=''className='skillImg'/>
        <div>
            <h2>UI/Ux Design</h2>
            <p>This is demo text you can write your own content</p>
        </div>
    </div>
    <div className='skillbar'>
        <img src={web} alt=''className='skillImg'/>
        <div>
            <h2>Website Developer</h2>
            <p>This is demo text you can write your own content~</p>
        </div>
    </div>
   </div>
   </section>
  )
}

export default Skill