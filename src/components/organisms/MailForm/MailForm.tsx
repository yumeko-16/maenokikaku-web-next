'use client';

import { SubmitEvent, useEffect, useRef, useState } from 'react';
import { Spacer } from '@/components/atoms/Spacer/Spacer';
import { Divider } from '@/components/atoms/Divider/Divider';
import { Toast } from '@/components/atoms/Toast/Toast';
import { FormField } from '@/components/molecules/FormField/FormField';
import styles from './MailForm.module.scss';

type FieldName = 'name' | 'email' | 'message';

export function MailForm() {
  const [sendStatus, setSendStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    tel: '',
    message: '',
  });

  const [fieldErrors, setFieldErrors] = useState({
    name: false,
    email: false,
    message: false,
  });

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const fieldRefs = { name: nameRef, email: emailRef, message: messageRef };

  const { name, email, tel, message } = formData;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name: fieldName, value } = e.target;
    setFormData((prev) => ({ ...prev, [fieldName]: value }));

    if (fieldName in fieldErrors && fieldErrors[fieldName as FieldName]) {
      setFieldErrors((prev) => ({
        ...prev,
        [fieldName]: validateField(fieldName as FieldName, value),
      }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name: fieldName, value } = e.target;
    if (!(fieldName in fieldErrors)) return;
    setFieldErrors((prev) => ({
      ...prev,
      [fieldName]: validateField(fieldName as FieldName, value),
    }));
  };

  const isDisabled =
    !name.trim() ||
    !email.trim() ||
    !message.trim() ||
    sendStatus === 'sending';

  useEffect(() => {
    if (sendStatus !== 'success') return;
    const timer = setTimeout(() => setSendStatus('idle'), 5000);
    return () => clearTimeout(timer);
  }, [sendStatus]);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', message),
    };
    setFieldErrors(errors);

    const firstErrorField = (Object.keys(errors) as FieldName[]).find(
      (fieldName) => errors[fieldName],
    );
    if (firstErrorField) {
      fieldRefs[firstErrorField].current?.focus();
      return;
    }

    setSendStatus('sending');

    try {
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        setSendStatus('error');
        return;
      }

      setSendStatus('success');
      setFormData({ name: '', email: '', tel: '', message: '' });
      setFieldErrors({ name: false, email: false, message: false });
    } catch {
      setSendStatus('error');
    }
  };

  return (
    <>
      {sendStatus !== 'idle' && sendStatus !== 'sending' && (
        <Toast status={sendStatus} />
      )}

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          htmlFor="name"
          label="会社名／寺院名"
          required
          error={fieldErrors.name}
          errorMessage={ERROR_MESSAGES.name}
        >
          <input
            ref={nameRef}
            id="name"
            className={styles.input}
            data-error={fieldErrors.name || undefined}
            type="text"
            name="name"
            value={name}
            placeholder="例）普蔵院"
            autoComplete="organization"
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
        </FormField>

        <Divider color="subLight" />

        <FormField
          htmlFor="email"
          label="メールアドレス"
          required
          error={fieldErrors.email}
          errorMessage={ERROR_MESSAGES.email}
        >
          <input
            ref={emailRef}
            id="email"
            className={styles.input}
            data-error={fieldErrors.email || undefined}
            type="email"
            name="email"
            value={email}
            placeholder="例）abc@mail.co.jp"
            autoComplete="email"
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
        </FormField>

        <Divider color="subLight" />

        <FormField htmlFor="tel" label="電話番号">
          <input
            id="tel"
            className={styles.input}
            type="tel"
            name="tel"
            value={tel}
            placeholder="例）012-345-6789"
            autoComplete="tel"
            onChange={handleChange}
          />
        </FormField>

        <Divider color="subLight" />

        <FormField
          htmlFor="message"
          label="お問い合わせ内容"
          required
          error={fieldErrors.message}
          errorMessage={ERROR_MESSAGES.message}
        >
          <textarea
            ref={messageRef}
            id="message"
            className={styles.textarea}
            data-error={fieldErrors.message || undefined}
            name="message"
            value={message}
            placeholder="お問い合わせ内容をご入力ください。"
            onChange={handleChange}
            onBlur={handleBlur}
            required
          ></textarea>
        </FormField>

        <Divider color="subLight" />

        <Spacer size="sm" />

        <p className={styles.notice}>※ 営業メールはお断りしております。</p>

        <Spacer size="md" />

        <div className={styles.flexContainer}>
          <button className={styles.button} type="submit" disabled={isDisabled}>
            {sendStatus === 'sending' ? '送信中…' : '送信する'}
          </button>
        </div>
      </form>
    </>
  );
}

function validateField(fieldName: FieldName, value: string) {
  const trimmed = value.trim();
  if (trimmed === '') return true;
  if (fieldName === 'email') return !EMAIL_PATTERN.test(trimmed);
  return false;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ERROR_MESSAGES = {
  name: '会社名／寺院名を入力してください。',
  email: 'メールアドレスを正しく入力してください。',
  message: 'お問い合わせ内容を入力してください。',
};
