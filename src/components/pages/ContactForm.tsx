'use client';

import Link from 'next/link';
import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react';
import {
  type ReactNode,
  type SubmitEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import {
  CONTACT_LIMITS,
  type ContactErrors,
  type ContactField,
  type ContactServiceId,
  validateContact,
} from '@/lib/contact/schema';
import { type CtaContent } from '@/types/content';

import styles from './ContactForm.module.css';

export interface ContactFormProps {
  action: string;
  /** Verified address offered whenever the message cannot be sent. */
  email: string;
  services: { id: ContactServiceId; label: string }[];
  submitLabel: string;
  booking: CtaContent;
  privacyHref: string;
}

type Status = 'idle' | 'sending' | 'sent' | Failure;
type Failure = 'failed' | 'busy' | 'rejected';

const FAILURE_TEXT: Record<Failure, string> = {
  failed: 'Something went wrong on our side. What you wrote is still here. You can try again, or ',
  busy: 'We’ve had a lot of messages in a short time. Please wait ten minutes, or ',
  rejected: 'Our spam filter stopped it. What you wrote is still here. You can try again, or ',
};

const isFailure = (status: Status): status is Failure => status in FAILURE_TEXT;

const noSubscription = () => () => {};

const FIELD_ORDER: ContactField[] = ['name', 'business', 'email', 'website', 'service', 'message'];

function mailto(email: string, form: HTMLFormElement): string {
  const data = new FormData(form);
  const value = (name: string) => String(data.get(name) ?? '').trim();
  const lines = [value('message'), '', value('name'), value('business'), value('website')].filter(
    (line, index) => line || index === 1,
  );
  // Mail apps cut off very long links. Array.from keeps emoji whole, which encoding requires.
  const body = Array.from(lines.join('\n').toWellFormed()).slice(0, 1500).join('');
  return `mailto:${email}?subject=${encodeURIComponent('Website inquiry')}&body=${encodeURIComponent(body)}`;
}

/**
 * Contact form. Success appears only after the server confirms delivery. If anything goes wrong,
 * the text stays in place and the visitor gets a prefilled email and the booking link instead.
 */
export function ContactForm({
  action,
  email,
  services,
  submitLabel,
  booking,
  privacyHref,
}: ContactFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [fallback, setFallback] = useState(`mailto:${email}`);
  // The button waits for the script: a plain browser submit would lose the message.
  const ready = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
  const startedAt = useRef(0);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = performance.now();
  }, []);

  useEffect(() => {
    if (status === 'sent' || isFailure(status)) resultRef.current?.focus();
  }, [status]);

  function showErrors(form: HTMLFormElement, found: ContactErrors) {
    setErrors(found);
    setStatus('idle');
    const first = FIELD_ORDER.find((field) => found[field]);
    const control = first && form.elements.namedItem(first);
    if (control instanceof RadioNodeList) (control[0] as HTMLElement).focus();
    else if (control instanceof HTMLElement) control.focus();
  }

  async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    const result = validateContact(fields);
    if (!result.ok) return showErrors(form, result.errors);

    setErrors({});
    setFallback(mailto(email, form));
    setStatus('sending');
    try {
      const response = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, elapsed: performance.now() - startedAt.current }),
        signal: AbortSignal.timeout(20_000),
      });
      const body: unknown = await response.json();
      if (response.ok && (body as { ok?: boolean }).ok === true) return setStatus('sent');
      if (response.status === 422) {
        return showErrors(form, (body as { fields?: ContactErrors }).fields ?? {});
      }
      const { error } = body as { error?: string };
      setStatus(response.status === 429 ? 'busy' : error === 'rejected' ? 'rejected' : 'failed');
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className={styles.success}>
        <CircleCheck aria-hidden="true" width={28} height={28} />
        <div>
          <h3 className={styles.resultTitle}>Your message was sent</h3>
          <p>
            Thank you. We’ll reply to the email address you gave us. If you’d rather pick a time
            now, you can{' '}
            <a href={booking.href} data-booking="" target="_blank" rel="noopener noreferrer">
              book a free strategy call
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  const sending = status === 'sending';
  const field = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <form className={styles.form} method="post" onSubmit={onSubmit} noValidate aria-busy={sending}>
      <noscript>
        <p className={styles.noscript}>
          This form needs JavaScript. Please email us at <a href={`mailto:${email}`}>{email}</a>{' '}
          instead.
        </p>
      </noscript>

      <Field name="name" label="Full name" error={errors.name}>
        <input
          {...field('name')}
          type="text"
          autoComplete="name"
          maxLength={CONTACT_LIMITS.name}
          required
        />
      </Field>
      <Field name="business" label="Business name" error={errors.business}>
        <input
          {...field('business')}
          type="text"
          autoComplete="organization"
          maxLength={CONTACT_LIMITS.business}
          required
        />
      </Field>
      <Field name="email" label="Business email" error={errors.email}>
        <input
          {...field('email')}
          type="email"
          autoComplete="email"
          maxLength={CONTACT_LIMITS.email}
          required
        />
      </Field>
      <Field name="website" label="Website" optional error={errors.website}>
        <input
          {...field('website')}
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={CONTACT_LIMITS.website}
        />
      </Field>

      <fieldset
        className={styles.wide}
        aria-describedby={errors.service ? 'contact-service-error' : undefined}
      >
        <legend className={styles.label}>What can we help with?</legend>
        <div className={styles.options}>
          {services.map((service) => (
            <label key={service.id} className={styles.option}>
              <input
                type="radio"
                name="service"
                value={service.id}
                aria-describedby={errors.service ? 'contact-service-error' : undefined}
                required
              />
              {service.label}
            </label>
          ))}
        </div>
        <FieldError name="service" error={errors.service} />
      </fieldset>

      <Field name="message" label="Message" error={errors.message} wide>
        <textarea {...field('message')} rows={6} maxLength={CONTACT_LIMITS.message} required />
      </Field>

      {/* Hidden from people and assistive technology; only scripts fill it in. */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          Company fax
          <input type="text" name="companyFax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {isFailure(status) && (
        <div ref={resultRef} tabIndex={-1} role="alert" className={styles.failure}>
          <CircleAlert aria-hidden="true" width={24} height={24} />
          <div>
            <h3 className={styles.resultTitle}>Your message was not sent</h3>
            <p>
              {FAILURE_TEXT[status]}
              <a href={fallback}>send it by email</a> to {email}.
            </p>
          </div>
        </div>
      )}

      <div className={styles.footer}>
        <button type="submit" className={styles.submit} disabled={!ready || sending}>
          {sending && (
            <LoaderCircle aria-hidden="true" width={20} height={20} className={styles.spinner} />
          )}
          {sending ? 'Sending…' : submitLabel}
        </button>
        <p className={styles.privacy}>
          We only use your details to reply to you. See our{' '}
          <Link href={privacyHref}>privacy policy</Link>.
        </p>
      </div>
    </form>
  );
}

function FieldError({ name, error }: { name: ContactField; error?: string }) {
  if (!error) return null;
  return (
    <p id={`contact-${name}-error`} className={styles.error}>
      <CircleAlert aria-hidden="true" width={16} height={16} />
      {error}
    </p>
  );
}

function Field({
  name,
  label,
  optional,
  error,
  wide,
  children,
}: {
  name: ContactField;
  label: string;
  optional?: boolean;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? styles.wide : undefined}>
      <label htmlFor={`contact-${name}`} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {children}
      <FieldError name={name} error={error} />
    </div>
  );
}
