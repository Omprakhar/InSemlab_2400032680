import { useState } from "react";

function FormValidation() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setEmailError("Invalid email format");
      return false;
    } else {
      setEmailError("");
      return true;
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    const isEmailValid = validateEmail(value);
    setIsFormValid(isEmailValid && password.length >= 6);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setIsFormValid(validateEmail(email) && value.length >= 6);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "20px",
        backgroundColor: "#222",
        color: "white",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(255,255,255,0.2)",
      }}
    >
      <h2 style={{ textAlign: "center" }}>React Form Validation</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label>Email:</label>
          <input
            type="text"
            value={email}
            onChange={handleEmailChange}
            placeholder="Enter email"
            required
            style={{
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #555",
              backgroundColor: "#333",
              color: "white",
            }}
          />
          {emailError && <p style={{ color: "red", fontSize: "14px" }}>{emailError}</p>}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter password (min 6 chars)"
            required
            style={{
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #555",
              backgroundColor: "#333",
              color: "white",
            }}
          />
        </div>

        <button
          type="submit"
          disabled={!isFormValid}
          style={{
            marginTop: "10px",
            padding: "10px",
            backgroundColor: isFormValid ? "#4CAF50" : "#555",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: isFormValid ? "pointer" : "not-allowed",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormValidation;