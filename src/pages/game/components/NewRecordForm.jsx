import React, { useState } from "react";
import { baseUrl } from "../../../api/baseUrl";
import PropTypes from "prop-types";

export default function NewRecordForm({ durationMs }) {
  const [body, setBody] = useState({
    name: "",
    durationMs: durationMs,
  });
  const [messages, setMessages] = useState([]);
  const [submitting, setSubmitting] = useState(false); 
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting || success) return;
    setSubmitting(true); 

    try {
      const response = await fetch(`${baseUrl}/records`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      // Refresh that message in case the form is submitted correctly
      setMessages([]);

      if (!response.ok) {
        const data = await response.json();
        if (data.errors) {
          const messages = data.errors.map((error) => {
            return { message: error.msg };
          });
          setMessages(messages);
        } else {
          setMessages([{ message: "An unexpected error occurred." }]);
        }
        setSubmitting(false); 
        return;
      }

      setSubmitting(false); 
      // Show any message from the API if there is any
      // For example, when record isn't updated because player didn't beat their own record
      const data = await response.json();
      if (data.message) {
        setMessages([data]);
      } else {
        setSuccess(true);
      }
    } catch (error) {
      setMessages([{ message: error }]);
      setSubmitting(false); 
    }
  };

  const handleChange = (event) => {
    setBody({ ...body, name: event.target.value });
  };

  return (
    <div className={`m-4 text-center`}>
      <h2 className={`text-2xl`}>New High Score! </h2>
      <form
        action={`${baseUrl}/records`}
        className={`flex flex-col items-center gap-2`}
        method="POST"
        onSubmit={handleSubmit}
      >
        <label htmlFor="name">
          Please put your name as you would like to appear on the leader board:
        </label>
        <div>
          {messages.map((message, index) => (
            <p key={index} className={`text-red-700`}>
              {message.message}
            </p>
          ))}
          {success && <p className={`text-green-700`}>Leader board updated.</p>}
          <input
            className={`border-2 text-center`}
            type="text"
            id="name"
            name="name"
            placeholder="Player"
            required
            maxLength="30"
            onChange={handleChange}
          />
        </div>
        <button
          className={`w-fit cursor-pointer border-2 p-2 text-xl text-gray-400 transition hover:not-disabled:text-white disabled:cursor-not-allowed disabled:opacity-50`}
          disabled={submitting || success}
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

NewRecordForm.propTypes = {
  durationMs: PropTypes.number,
};
