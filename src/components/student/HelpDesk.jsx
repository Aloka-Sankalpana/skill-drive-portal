import React from 'react';

const HelpDesk = () => {
  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header">
              <h4 className="mb-0"><i className="bi bi-question-circle-fill me-2"></i>Help Desk</h4>
            </div>
            <div className="card-body">
              <p className="card-text">
                Have a question or need assistance? Fill out the form below, and our support team will get back to you as soon as possible.
              </p>

              <form>
                <div className="mb-3">
                  <label htmlFor="helpSubject" className="form-label">Subject</label>
                  <select className="form-select" id="helpSubject" required>
                    <option selected disabled value="">Choose a subject...</option>
                    <option value="schedule">Scheduling Issue</option>
                    <option value="payment">Payment Question</option>
                    <option value="technical">Technical Problem</option>
                    <option value="feedback">Feedback & Suggestions</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="helpMessage" className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    id="helpMessage"
                    rows="6"
                    placeholder="Describe your issue in detail here..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">
                  <i className="bi bi-send-fill me-2"></i>Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpDesk;
