import { useState } from 'react'
import { validateContactForm } from '../utils/formUtils';
import SectionWrapper from '../components/common/SectionWrapper';
import SectionHeader from '../components/common/SectionHeader';

const initialForm = { name: "", email: "", subject: "", message: "" };

const InputField = ({ label, error, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm text-gray-300 font-medium">{label}</label>
    {children}
    {error && <span className="text-red-400 text-xs">{error}</span>}
  </div>
);

const Contact = () => {

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = () => {
    const { valid, errors: errs } = validateContactForm(form);
    if (!valid) { setForm(errs); return }

    setSent(true);
    setForm(initialForm);
    setTimeout(() => { setSent(false) }, 4000);
  };

  return (
    <SectionWrapper id="Contact" className='py-24 px-4 mesh-bg border-t border-t-cyan-500'>
      <div className='max-w-3xl mx-auto'>
        <SectionHeader eyebrow="Get In Touch" title="Contact" highlight="Me" />
        <p className="text-gray-400 text-center -mt-8 mb-10 text-sm">
          Have a project in mind or want to hire me? Feel free to reach out!
        </p>

        <div className='card-bg rounded-3xl p-6 sm:p-10 flex flex-col gap-6'>
          <div className='grid sm:grid-cols-2 gap-5'>
            <InputField label="Full Name" error={errors.name}>
              <input type="text" name='name' value={form.name} onChange={handleChange} placeholder='Your Name' className='form-input' />
            </InputField>
            <InputField label="Email Address" error={errors.email}>
              <input type="email" name='email' value={form.email} onChange={handleChange} placeholder='your@email.com' className='form-input' />
            </InputField>
          </div>

          <InputField label="Subject" error={errors.subject}>
            <input name="subject" value={form.subject} onChange={handleChange}
              placeholder="Project Inquiry" className="form-input" />
          </InputField>

          <InputField label="Message" error={errors.message}>
            <textarea name="message" value={form.message} onChange={handleChange}
              rows={5} placeholder="Tell me about your project..."
              className="form-input resize-none" />
          </InputField>

          <div className="flex flex-col items-center gap-3">
            <button onClick={handleSubmit}
              className="bg-linear-to-r from-cyan-500 to-blue-600 text-white font-semibold py-3.5 px-12 rounded-full glow-btn w-full sm:w-auto cursor-pointer">
              Send Message
            </button>
            {sent && (
              <p className="text-cyan-400 text-sm animate-pulse">
                ✅ Message sent! I'll get back to you soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Contact;