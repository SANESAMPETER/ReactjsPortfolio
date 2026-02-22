import { useState } from 'react';

const initialState = {
  name: '',
  email: '',
  phone: '',
  message: ''
};

function ContactPage() {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone is required.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);
    setStatus({ type: '', text: '' });

    if (Object.keys(nextErrors).length) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || 'Failed to submit the form.');
      }

      setStatus({ type: 'success', text: payload.message || 'Message sent successfully!' });
      setFormData(initialState);
    } catch (error) {
      setStatus({ type: 'error', text: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <h1>Contact / Inquiry</h1>
      <p>Have a project in mind? Send us a message and our team will contact you shortly.</p>

      <form className="contact-form card" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input name="name" value={formData.name} onChange={handleChange} />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </label>

        <label>
          Email
          <input name="email" type="email" value={formData.email} onChange={handleChange} />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </label>

        <label>
          Phone
          <input name="phone" value={formData.phone} onChange={handleChange} />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </label>

        <label>
          Message
          <textarea name="message" rows="5" value={formData.message} onChange={handleChange} />
          {errors.message && <span className="error-text">{errors.message}</span>}
        </label>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
        </button>

        {status.text && (
          <p className={`status-message ${status.type === 'success' ? 'success' : 'error'}`}>
            {status.text}
          </p>
        )}
      </form>
    </section>
  );
}

export default ContactPage;
