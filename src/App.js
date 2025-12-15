import "./App.css";
import { useState } from "react";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const resetForm = () => {
    setUsername("");
    setEmail("");
    setDob("");
    setPhone("");
  };

  const handleOverlayClick = () => {
    closeModal();
    resetForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Email: required and must be valid
    if (!email.trim()) {
      alert("Please fill out the Email field.");
      return;
    }

    if (!email.includes("@")) {
      alert("Invalid email. Please check your email address.");
      return;
    }

    // Phone number: required and must be exactly 10 digits
    if (!phone.trim()) {
      alert("Please fill out the Phone Number field.");
      return;
    }
    const digitsOnlyPhone = phone.replace(/\D/g, "");
    if (digitsOnlyPhone.length !== 10) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return;
    }

    // Date of Birth: required and must not be a future date
    if (!dob.trim()) {
      alert("Please fill out the Date of Birth field.");
      return;
    }
    const dobDate = new Date(dob);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (dobDate > today) {
      alert("Invalid date of birth. Date of birth cannot be in the future.");
      return;
    }

    // Username: required (validated last so other field-specific tests run first)
    if (!username.trim()) {
      alert("Please fill out the Username field.");
      return;
    }

    // All validations passed – close modal and reset to initial state
    closeModal();
    resetForm();
  };

  return (
    <div className="App">
      {!isModalOpen && <h1>User Details Modal</h1> && (
        <button
          className="open-form-button"
          onClick={openModal}>
          Open Form
        </button>
      )}

      {isModalOpen && (
        <div
          className="modal"
          onClick={handleOverlayClick}>
          <div
            className="modal-content"
            onClick={(e) => {
              // Prevent closing when clicking inside the modal content
              e.stopPropagation();
            }}>
            <h2 className="modal-title">XModal Form</h2>
            <form
              onSubmit={handleSubmit}
              className="modal-form">
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="dob">Date of Birth</label>
                <input
                  id="dob"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="submit-button">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
