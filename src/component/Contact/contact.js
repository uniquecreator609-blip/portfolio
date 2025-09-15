import React, { useRef } from 'react'
import './contact.css'
import emailjs from '@emailjs/browser';
import yt from '../../picture/yt.jpeg'
import facebook from '../../picture/facebook.png'
import insta from '../../picture/insta.webp'  
const Contact = () => {
  const form = useRef();
    const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_hs6qb3f', 'template_aplplqp', form.current,'GM8tYd1kKLyq_uj3TVoEr')
         .then((result) => {
              console.log('SUCCESS!');
          e.target.reset();
            alert('Message sent successfully');
          }, (error) => {
                console.log('FAILED...', error.text);
          });
  };
  return (
    <section id="contact">
        <h1 className='contactme'>Contact Me</h1>
        <span className='contacttext'>Please fill out  the form below to discuss any work opportunities</span>
        <form className='contactform' ref={form} onSubmit={sendEmail} >
            <input type="text" className='name' placeholder='Your Full Name' name='your_name' required />
            <input type="email" className='email' placeholder='Your Email' name='your_email' required />
            <textarea className="msg" rows="7" placeholder='Your Message' name='message' required></textarea>
            <button type='submit' className='btnn'>Send Message</button>
            <div className='socials'>
                <img src={yt} alt="youtube" className='link'/>
                <img src={facebook} alt="facebook" className='link'/>
                <img src={insta} alt="instagram" className='link'/>

            </div>
        </form>
    </section>
  )
}

export default Contact