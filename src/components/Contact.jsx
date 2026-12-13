import { useState } from "react";
import { sections } from "../data/sections";
import { socials } from "../data/socials";
import Button from "./Button";
import FormField from "./FormField";
import Icon from "./Icon";

const emptyForm = { name: "", email: "", message: "" };
const MIN_MESSAGE_LENGTH = 10;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validate(values, messages) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = messages.nameRequired;

  if (!email) errors.email = messages.emailRequired;
  else if (!EMAIL_PATTERN.test(email)) errors.email = messages.emailInvalid;

  if (!message) errors.message = messages.messageRequired;
  else if (message.length < MIN_MESSAGE_LENGTH)
    errors.message = messages.messageTooShort;

  return errors;
}

function Contact() {
  const { label, title, text, successMessage, form: labels } = sections.contact;

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  const email = socials.find((social) => social.id === "email");
  const links = socials.filter((social) => social.id !== "email");

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextForm = { ...form, [name]: value };
    setForm(nextForm);
    setIsSent(false);

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validate(nextForm, labels.errors)[name],
      }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validate(form, labels.errors);
    setErrors(newErrors);

    const brokenFields = Object.keys(newErrors);
    if (brokenFields.length > 0) {
      event.currentTarget.elements.namedItem(brokenFields[0])?.focus();
      return;
    }

    const subject = `${labels.subjectPrefix} ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    window.location.href = `${email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setIsSent(true);
    setForm(emptyForm);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-6xl px-6 pb-20 md:pb-28"
    >
      <div className="grain grid gap-10 overflow-hidden rounded-[2rem] bg-primary p-6 text-on-primary sm:p-10 lg:grid-cols-[1fr_26rem] lg:items-center lg:gap-16 lg:p-16">
        <div
          className="absolute -bottom-48 -left-40 -z-10 size-[34rem] rounded-full bg-accent/25 blur-3xl"
          aria-hidden="true"
        />

        {}
        <div>
          <p className="font-mono text-xs tracking-widest uppercase opacity-80 md:text-sm">
            {label}
          </p>
          <h2
            id="contact-title"
            className="mt-6 font-display text-5xl leading-[1.05] font-semibold tracking-tight md:text-7xl"
          >
            {title.before}
            <em>{title.accent}</em>
            {title.after}
          </h2>
          <p className="mt-6 max-w-md text-lg opacity-90">{text}</p>

          <a
            href={email.href}
            className="mt-6 inline-block font-display text-xl font-semibold break-all underline decoration-current/40 underline-offset-4 hover:decoration-current md:text-2xl"
          >
            {email.handle}
          </a>

          <ul className="mt-6 flex flex-wrap gap-3">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-current/40 px-4 text-sm font-medium transition-colors hover:bg-current/10"
                >
                  {link.label}
                  <Icon name="external" className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-3xl bg-surface p-6 text-text shadow-card-hover sm:p-8"
        >
          <FormField
            id="name"
            label={labels.nameLabel}
            placeholder={labels.namePlaceholder}
            autoComplete="name"
            required
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <FormField
            id="email"
            type="email"
            label={labels.emailLabel}
            placeholder={labels.emailPlaceholder}
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <FormField
            id="message"
            multiline
            label={labels.messageLabel}
            placeholder={labels.messagePlaceholder}
            required
            value={form.message}
            onChange={handleChange}
            error={errors.message}
          />
          <Button type="submit" className="w-full">
            {labels.submitLabel}
          </Button>

          {}
          <div role="status">
            {isSent && (
              <div className="space-y-1 rounded-2xl bg-soft p-4 text-sm text-text">
                <p className="flex items-center gap-2 font-semibold text-chip-text">
                  <Icon name="mail" className="size-4 shrink-0" />
                  {successMessage}
                </p>
                <p className="text-text-muted">
                  {labels.fallbackText}{" "}
                  <a
                    href={email.href}
                    className="font-medium text-primary underline underline-offset-2"
                  >
                    {email.handle}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;
