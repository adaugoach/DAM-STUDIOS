import { useState } from "react";

function Booking() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="booking" id="contact">
      <div className="booking-intro">
        <p className="section-label">LET'S CREATE SOMETHING!</p>

        <h2>Have a Story Worth Capturing?</h2>

        <p>
          Whether it's a personal portrait, a special occasion or a creative
          project, we'd love to hear what you have in mind
        </p>
      </div>

      <form
        className="booking-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input
            type="text"
            id="name"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="service">What Do You Need?</label>
          <select id="service" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            <option value="photography">Photography</option>
            <option value="videography">Videography</option>
            <option value="documentary">Documentary</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="message">Tell Us About Your Project</label>
          <textarea
            id="message"
            rows="5"
            placeholder="Share a few details about what you have in mind..."
            required
          ></textarea>
        </div>

        <button type="submit">Send An Enquiry</button>
      </form>
      {submitted && (
        <p className="form-success">
          Thank you for your enquiry! We'll be in touch soon
        </p>
      )}
    </section>
  );
}

export default Booking;
