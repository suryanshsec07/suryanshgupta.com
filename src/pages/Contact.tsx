import { useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { usePageSeo } from '../hooks/useDocumentTitle';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import styles from './Contact.module.css';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  usePageSeo('contact');

  const [values, setValues] = useState<FormValues>(initialValues);
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSubmitted(false);

    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedSubject = values.subject.trim();
    const trimmedMessage = values.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please enter your name, email address, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const subjectLine = trimmedSubject || `Portfolio Inquiry from ${trimmedName}`;
    const bodyText = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <section className={styles.section}>
      <Container>
        <PageHeader
          eyebrow="Contact"
          title="Get in Touch"
          description="Reach out to Suryansh Gupta (suryanshsec07) for cybersecurity internships, technical discussions, or collaboration."
        />

        <div className={styles.layout}>
          <div className={styles.channels}>
            <div
              className={`${styles.channelCard} stagger-item`}
              style={{ '--stagger-index': 1 } as CSSProperties}
            >
              <div className={styles.channelTop}>
                <span className={styles.channelLabel}>Email</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`${styles.copyBtn} ${copiedEmail ? styles.copyBtnCopied : ''}`.trim()}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a href={`mailto:${profile.email}`} className={styles.channelLink}>
                <Mail size={17} aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            </div>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialCard} stagger-item`}
              style={{ '--stagger-index': 2 } as CSSProperties}
            >
              <div className={styles.socialLeft}>
                <Linkedin size={18} aria-hidden="true" />
                <div>
                  <span className={styles.socialTitle}>LinkedIn</span>
                  <span className={styles.socialHandle}>linkedin.com/in/suryanshsec07</span>
                </div>
              </div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialCard} stagger-item`}
              style={{ '--stagger-index': 3 } as CSSProperties}
            >
              <div className={styles.socialLeft}>
                <Github size={18} aria-hidden="true" />
                <div>
                  <span className={styles.socialTitle}>GitHub</span>
                  <span className={styles.socialHandle}>github.com/suryanshsec07</span>
                </div>
              </div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <div
              className={`${styles.locationCard} stagger-item`}
              style={{ '--stagger-index': 4 } as CSSProperties}
            >
              <MapPin size={17} aria-hidden="true" />
              <span>{profile.location}</span>
            </div>
          </div>

          <form
            className={`${styles.form} stagger-item`}
            style={{ '--stagger-index': 2 } as CSSProperties}
            onSubmit={handleSubmit}
            noValidate
          >
            <h2 className={styles.formTitle}>Compose a Message</h2>
            <p className={styles.formSubtitle}>
              This form does not submit through a backend server. Clicking below opens a pre-filled
              email draft to <span className={styles.monoInline}>{profile.email}</span> in your
              default mail app.
            </p>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="contact-name" className={styles.label}>
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={values.name}
                  onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Your name"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.label}>
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={values.email}
                  onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@example.com"
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-subject" className={styles.label}>
                Subject <span className={styles.optional}>(optional)</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={values.subject}
                onChange={(e) => setValues((prev) => ({ ...prev, subject: e.target.value }))}
                placeholder="Internship inquiry or project discussion"
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message" className={styles.label}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={values.message}
                onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Write your message here..."
                className={styles.textarea}
              />
            </div>

            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}

            {submitted && (
              <p className={styles.success} role="status">
                Your email client should open with the pre-filled message. If it did not open, copy{' '}
                {profile.email} using the button on the left.
              </p>
            )}

            <div className={styles.submitRow}>
              <Button type="submit" variant="primary" size="md">
                <Send size={16} aria-hidden="true" />
                <span>Open Email Draft</span>
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
