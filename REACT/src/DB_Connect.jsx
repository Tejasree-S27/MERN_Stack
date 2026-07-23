import React, { useState } from "react";
import "./DB_connect.css";


function DB_connect() {
  const [FormData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "",
    msg: "",
  });

  const [fetching, setFetching] = useState(false);

  const handleInputData = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFetching(true);
    setStatus({ type: "", msg: "" });

    try {
      const response = await fetch("", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(FormData),
      });

      if (response.ok) {
        setStatus({
          type: "success",
          msg: "Form Submitted Successfully..",
        });

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus({
          type: "failure",
          msg: "Submission Failed..",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        msg: "Could not connect to Localhost",
      });
    } finally {
      setFetching(false);
    }
  };

  return (
  <div className="container">
    <div className="form-box">
      <h1>Send Message</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={FormData.name}
            onChange={handleInputData}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={FormData.email}
            onChange={handleInputData}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            name="message"
            value={FormData.message}
            onChange={handleInputData}
            placeholder="Enter your message"
            required
          />
        </div>

        <button type="submit" disabled={fetching}>
          {fetching ? "Submitting..." : "Submit"}
        </button>
      </form>

      {status.msg && (
        <p className={status.type === "success" ? "success" : "error"}>
          {status.msg}
        </p>
      )}
    </div>
  </div>
);
}

export default DB_connect;