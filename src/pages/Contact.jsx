
import { useState } from "react";

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {

    event.preventDefault();

    setSubmitted(true);

    event.currentTarget.reset();

  }

  return (

    <section className="contact-section">

      <p className="eyebrow">
        WE ARE HERE TO HELP
      </p>

      <h1>Contact Us</h1>

      <p>Have a question? Send us a message.</p>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >

        <label>
          Name

          <input
            type="text"
            placeholder="Enter your name"
            required
          />
        </label>

        <label>
          Email

          <input
            type="email"
            placeholder="Enter your email"
            required
          />
        </label>

        <label>
          Message

          <textarea
            rows="5"
            placeholder="Write your message"
            required
          />

        </label>

        <button className="button" type="submit">
          Send Message
        </button>

      </form>

      {submitted && (
        <p className="success">
          Thank you! Your message has been received.
        </p>
      )}

    </section>

  );

}

export default Contact;
