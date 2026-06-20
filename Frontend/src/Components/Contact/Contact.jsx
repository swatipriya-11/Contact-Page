import React from 'react'
import './Contact.css'
import Swal from 'sweetalert2'

const Contact = () => {

 const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "9b8988da-81af-41ae-acab-75ce49db5ba7");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    Swal.fire({
      title: "Success!",
      text: "Message sent successfully!",
      icon: "success"
    });
  };


  return (
    <section className="contact">
        <form onSubmit={onSubmit}>
            <h2>Contact Form</h2>
            <div className="input-box">
                <label>Full Name</label>
                <input type="text" className="field" placeholder='Enter your name' name='name' required />
            </div>
            <div className="input-box">
                <label>Email Address</label>
                <input type="email" className="field" placeholder='Enter your email' name='email' required />
            </div>
            <div className="input-box">
                <label>Your Message</label>
                <textarea name="message" className="field mess" placeholder='Enter your message' required></textarea>
            </div>
            <button className="submit">Send Message</button>
        </form>
    </section>
  )
}

export default Contact