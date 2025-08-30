import { useState } from "react";
import "../Styles/Feedback.css"; // External CSS import

const Feedback = () => {
  // State to hold user feedback text
  const [feedback, setFeedback] = useState("");
  // State to check whether form is submitted
  const [submitted, setSubmitted] = useState(false);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Optional: API call / backend integration
  };

  return (
    // Outer wrapper for page layout
    <div className="feedback-container">
      {/* Page Title */}
      <h1 className="feedback-title">📝 Share Your Feedback</h1>

      {/* Success message block (shown after submission) */}
      {submitted ? (
        <div className="feedback-success">
          <h3>✅ Thank you!</h3>
          <p>We truly appreciate your valuable feedback.</p>
        </div>
      ) : (
        // Feedback form (shown before submission)
        <form onSubmit={handleSubmit} className="feedback-form">
          <label htmlFor="feedback" className="feedback-label">
            Your Thoughts:
          </label>

          {/* Textarea for feedback input */}
          <textarea
            id="feedback"
            rows="5"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Let us know what you think..."
            required
            className="feedback-textarea"
          />

          {/* Submit button */}
          <button type="submit" className="feedback-button">
            Submit Feedback
          </button>
        </form>
      )}
    </div>
  );
};

export default Feedback;
