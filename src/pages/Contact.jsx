import React from "react";
import "./Contact.css";

function Contact() {
  return (
   <section className="contact-section">
  <div className="contact-container">
    <div className="contact-text">
      <h1>Contact Us</h1>
      <p>
        We're here to help! Whether you have a question, feedback, or just want to say hello — feel free to reach out.  
        <br/><br/>
        📍 Location: Mumbai, India  
        <br/>
        📧 Email: support@example.com  
        <br/>
        📞 Phone: +91 98765 43210
      </p>
    </div>
    <div className="contact-image">
      <img src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fmedia.istockphoto.com%2Fphotos%2Fneed-help-picture-id1364450102%3Fb%3D1%26k%3D20%26m%3D1364450102%26s%3D170667a%26w%3D0%26h%3DuC24X12XWDmAgOaSAgBbzVHPnx7uhQ-emt75TZmZDI4%3D&f=1&nofb=1&ipt=bf19cda49c2c373908c9fab9ca29dd40f04a370cf7a49d6154e5cb716a7751a2" alt="Contact illustration"/>
    </div>
  </div>
</section>

  );
}

export default Contact;
