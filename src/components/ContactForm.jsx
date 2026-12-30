import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { ArrowRight, CircleCheck, LoaderCircle, TriangleAlert } from 'lucide-react';
import { contact } from '../data/contact';
import { services } from '../data/services';

const topics = [...services.map((service) => service.name), 'Something else'];

const emptyForm = {
  topic: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  reply: 'Email',
  message: '',
  website: '',
};

function validate(form) {
  const errors = {};
  if (!form.topic) errors.topic = 'Choose what you need help with.';
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!form.email.trim()) errors.email = 'Enter your email address.';
  else if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
    errors.email = 'Enter a full email address, like name@company.com.';
  const digits = form.phone.replace(/\D/g, '');
  if (form.reply === 'Phone' && !digits) errors.phone = 'Enter a phone number so we can call you.';
  else if (form.phone.trim() && (digits.length < 7 || digits.length > 15))
    errors.phone = 'Check this phone number.';
  if (!form.message.trim()) errors.message = 'Tell us briefly what you need.';
  return errors;
}

// The EmailJS template only has name, email, phone, subject and message, so
// everything else travels inside the subject and message.
function compose(form) {
  const company = form.company.trim();
  return {
    subject: `${form.topic} enquiry${company ? ` from ${company}` : ''}`,
    message: [
      form.message.trim(),
      '',
      `Company: ${company || 'Not provided'}`,
      `Prefers reply by: ${form.reply}`,
    ].join('\n'),
  };
}

function mailtoLink(form) {
  const { subject, message } = compose(form);
  const body = `${message}\nName: ${form.name.trim()}\nPhone: ${form.phone.trim() || 'Not provided'}`;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const inputClass =
  'scroll-mt-48 w-full border bg-white px-4 py-3 text-base text-slate-900 transition-colors focus:border-primary focus:outline-2 focus:outline-primary/30';

function ErrorText({ id, children }) {
  return children ? (
    <p id={id} className="mt-2 text-sm font-medium text-red-700">{children}</p>
  ) : null;
}

function Field({ id, label, optional, error, multiline, ...props }) {
  const Control = multiline ? 'textarea' : 'input';
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium text-slate-900">
        {label}
        {optional && <span className="font-normal text-slate-500"> (optional)</span>}
      </label>
      <Control
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${inputClass} ${error ? 'border-red-700' : 'border-slate-400'}`}
        {...props}
      />
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

function Choices({ name, legend, options, value, onChange, error }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-3 font-medium text-slate-900">{legend}</legend>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <label
            key={option}
            className={`cursor-pointer border px-4 py-3 text-slate-800 transition-colors hover:border-primary has-checked:border-primary has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary ${
              error ? 'border-red-700' : 'border-slate-400'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={onChange}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </fieldset>
  );
}

function ContactForm() {
  // Service pages link here with their own topic already chosen.
  const { state } = useLocation();
  const [form, setForm] = useState({ ...emptyForm, topic: state?.topic ?? '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, sending, sent, failed
  const formRef = useRef(null);
  const sentRef = useRef(null);

  useEffect(() => {
    if (status === 'sent') sentRef.current.focus();
  }, [status]);

  const handleChange = ({ target: { name, value } }) => {
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
      ...(name === 'reply' && { phone: undefined }),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    const found = validate(form);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      formRef.current.querySelector(`[name="${firstError}"]`).focus();
      return;
    }

    // Hidden field that only automated spam fills in.
    if (form.website) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const { subject, message } = compose(form);
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          to_email: contact.email,
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          phone: form.phone.trim() || 'Not provided',
          time: new Date().toLocaleString('en-NG', {
            timeZone: 'Africa/Lagos',
            dateStyle: 'medium',
            timeStyle: 'short',
          }),
          subject,
          message,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setStatus('sent');
    } catch (error) {
      console.error('Contact form could not send:', error);
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="scroll-mt-48 py-4 outline-none sm:py-8">
        <CircleCheck className="h-12 w-12 text-green-700" strokeWidth={1.5} aria-hidden="true" />
        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900">Message sent</h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-600">
          Thank you, {form.name.trim()}. We will reply by {form.reply.toLowerCase()} at{' '}
          <span className={`font-medium text-slate-900 ${form.reply === 'Phone' ? 'whitespace-nowrap' : 'break-words'}`}>
            {form.reply === 'Phone' ? form.phone.trim() : form.email.trim()}
          </span>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setStatus('idle');
          }}
          className="mt-8 cursor-pointer border border-slate-400 px-6 py-3 font-semibold text-slate-900 transition-colors hover:border-primary hover:text-primary"
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
        Send us a message
      </h2>

      <Choices
        name="topic"
        legend="What do you need help with?"
        options={topics}
        value={form.topic}
        onChange={handleChange}
        error={errors.topic}
      />

      <div className="grid gap-7 sm:grid-cols-2">
        <Field id="name" label="Your name" autoComplete="name" value={form.name} onChange={handleChange} error={errors.name} />
        <Field id="company" label="Company" optional autoComplete="organization" value={form.company} onChange={handleChange} />
        <Field id="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={handleChange} error={errors.email} />
        <Field id="phone" label="Phone" optional={form.reply !== 'Phone'} type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} error={errors.phone} />
      </div>

      <Choices
        name="reply"
        legend="How should we reply?"
        options={['Email', 'Phone']}
        value={form.reply}
        onChange={handleChange}
      />

      <Field id="message" label="What do you need?" multiline rows={5} value={form.message} onChange={handleChange} error={errors.message} />

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
      </div>

      {status === 'failed' && (
        <div role="alert" className="flex gap-4 border border-red-700 bg-red-50 p-5 text-red-900">
          <TriangleAlert className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
          <p className="leading-relaxed">
            Your message was not sent. Try again, or{' '}
            <a href={mailtoLink(form)} className="font-semibold underline">
              send it from your own email
            </a>
            . We have kept everything you typed.
          </p>
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-primary px-8 py-4 font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {sending ? 'Sending' : 'Send message'}
          {sending ? (
            <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
        <p className="mt-4 text-sm text-slate-600">
          We only use your details to answer your enquiry.
        </p>
      </div>
    </form>
  );
}

export default ContactForm;
