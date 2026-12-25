import React, { useState } from 'react';

// TODO: replace with your real support address
const SUPPORT_EMAIL = 'support@example.com';

const emptyForm = { name: '', email: '', subject: '', message: '' };

const inputClass =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200';

const fields = [
  { name: 'name', label: 'Your name', type: 'text' },
  { name: 'email', label: 'Your email', type: 'email' },
  { name: 'subject', label: 'Subject', type: 'text' },
];

const Contact = () => {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Opens the visitor's email app with the message filled in
  const handleSubmit = (event) => {
    event.preventDefault();
    const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`;
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="h-[calc(100vh-80px)] overflow-y-auto bg-slate-50">
      <header className="bg-slate-900 px-6 py-12 md:px-8">
        <h1 className="text-3xl font-bold text-white md:text-4xl">Contact us</h1>
        <p className="mt-3 max-w-xl text-slate-300">
          Have a question about a course or your account? Send us a message.
        </p>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          {fields.map((field) => (
            <label key={field.name} className="block font-medium text-slate-700">
              {field.label}
              <input
                {...field}
                value={form[field.name]}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </label>
          ))}

          <label className="block font-medium text-slate-700">
            Message
            <textarea
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </label>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Open email to send
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-500">
          You can also write to us at {SUPPORT_EMAIL}.
        </p>
      </main>
    </div>
  );
};

export default Contact;
