import React from "react";

function ContactPage({ displayName, setDisplayName }) {
  const [name, setName] = React.useState("");
  const [method, setMethod] = React.useState("message");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [workshopType, setWorkshopType] = React.useState("none");
  const [otherWorkshop, setOtherWorkshop] = React.useState("");
  const [errors, setErrors] = React.useState({});
  const [submittedNote, setSubmittedNote] = React.useState("");

  const validate = () => {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Please add your name.";
    }

    if (method === "email" && !email.trim()) {
      nextErrors.email = "Please add an email we can reply to.";
    }

    if (message.trim().length < 10) {
      nextErrors.message = "Tell us a little more than one short sentence.";
    }

    if (workshopType === "other" && !otherWorkshop.trim()) {
      nextErrors.otherWorkshop = "Describe the workshop you have in mind.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmittedNote(
        "Thank you. We will review your note within two business days."
      );
      if (displayName === "friend" && name.trim()) {
        setDisplayName(name.trim());
      }
    } else {
      setSubmittedNote("");
    }
  };

  const handleReset = () => {
    setName("");
    setMethod("message");
    setEmail("");
    setMessage("");
    setWorkshopType("none");
    setOtherWorkshop("");
    setErrors({});
    setSubmittedNote("");
  };

  return (
    <section className="page" aria-labelledby="contact-title">
      <h1 id="contact-title" className="page__title">
        Contact and workshop interest
      </h1>
      <p className="page__intro">
        Use this form to ask questions about classes, studio visits, or small
        group workshops. We keep messages short and clear so they are easy to
        read on a phone.
      </p>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            {errors.name && <p className="field__error">{errors.name}</p>}
          </div>

          <div className="field">
            <label htmlFor="contact-method">Preferred way to hear back</label>
            <select
              id="contact-method"
              value={method}
              onChange={(event) => setMethod(event.target.value)}
            >
              <option value="message">Short message only</option>
              <option value="email">Email</option>
            </select>
            <p className="field__hint">
              If you choose email, we will only use it for this conversation.
            </p>
          </div>

          {method === "email" && (
            <div className="field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                type="text"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              {errors.email && <p className="field__error">{errors.email}</p>}
            </div>
          )}

          <div className="field">
            <label htmlFor="contact-workshop">
              Are you interested in a workshop?
            </label>
            <select
              id="contact-workshop"
              value={workshopType}
              onChange={(event) => setWorkshopType(event.target.value)}
            >
              <option value="none">Just a question for now</option>
              <option value="beginner">Beginner wheel session</option>
              <option value="handbuilt">Hand-built family session</option>
              <option value="other">Other idea</option>
            </select>
          </div>

          {workshopType === "other" && (
            <div className="field">
              <label htmlFor="contact-other-workshop">Describe your idea</label>
              <textarea
                id="contact-other-workshop"
                value={otherWorkshop}
                onChange={(event) => setOtherWorkshop(event.target.value)}
              />
              {errors.otherWorkshop && (
                <p className="field__error">{errors.otherWorkshop}</p>
              )}
            </div>
          )}

          <div className="field">
            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <p className="field__hint">
              Share details such as your schedule, experience level, or size of
              your group.
            </p>
            {errors.message && (
              <p className="field__error">{errors.message}</p>
            )}
          </div>

          <div className="contact-actions">
            <button type="submit" className="button-primary">
              Send message
            </button>
            <button
              type="button"
              className="button-secondary"
              onClick={handleReset}
            >
              Clear form
            </button>
          </div>

          {submittedNote && <p className="contact-note">{submittedNote}</p>}
        </form>

        <aside aria-label="Studio notes" className="home-highlight">
          <p className="home-highlight__label">Response time</p>
          <h2 className="home-highlight__title">
            Usually within two business days
          </h2>
          <p className="home-highlight__line">
            Messages are answered between classes and school work, so thank you
            for your patience.
          </p>
          <p className="home-highlight__line">
            If your question is urgent, mention that in your message and we will
            do our best to reply sooner.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default ContactPage;
