import React, { useState } from 'react';
import './contact_form.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data submitted:', formData);
  };

  return (

 <div className="contact_block">   
    <div className="contact-form-container">
      <h1>Get in Touch</h1>
      <p>
        Have a project in mind that you think we’d be a great fit for it? We’d love to know what you’re thinking.
      </p>
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="input-group">
          <input
            type="text"
            name="fullName"
            placeholder="Input your full name in here"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Input your email address in here"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="subject-group">
          {['Illustration', 'Web Design', 'Mobile Design', 'Development', 'Motion Graphic', 'Other'].map((subject) => (
            <label key={subject}>
              <input
                type="radio"
                name="subject"
                value={subject}
                checked={formData.subject === subject}
                onChange={handleChange}
                required
              />
              {subject}
            </label>
          ))}
        </div>

        <textarea
          name="message"
          placeholder="Write your messages in here"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button className='button-form' type="submit">Send Messages</button>
      </form>


    </div>

    <div className="contact-right"></div>


</div>   
  );
};

export default ContactForm;
