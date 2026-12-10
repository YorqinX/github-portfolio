import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EMPTY = { name: '', email: '', message: '' };

function Contact() {
  const [form, setForm] = useState(EMPTY);
  const navigate = useNavigate();

  const field = (name) => ({
    name,
    value: form[name],
    required: true,
    onChange: (e) => setForm((prev) => ({ ...prev, [name]: e.target.value })),
  });

  const submit = (event) => {
    event.preventDefault();
    console.log(form);
    navigate('/');
  };

  return (
    <>
      <h1>Contact</h1>
      <form onSubmit={submit}>
        <label>Name<input {...field('name')} /></label>
        <label>Email<input type="email" {...field('email')} /></label>
        <label>Message<textarea rows="4" {...field('message')} /></label>
        <button type="submit">Send</button>
      </form>
      <p>This demo form only logs to the console. To reach me, <a href="mailto:xamraqulovyorqin7@gmail.com">email me</a>.</p>
    </>
  );
}

export default Contact;
