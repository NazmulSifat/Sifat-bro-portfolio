import { useState } from 'react';
import { profile } from '../data/profile';
import { useToast } from '../context/ToastContext';
import Btn from '../components/Btn';
import Pager from '../components/Pager';

export default function Contact() {
  const toast = useToast();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); toast('Email copied ✓'); }
    catch { toast(profile.email); }
  };

  // Opens the visitor's email app with the message prefilled
  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return toast('Please add your name and message');
    toast('Opening your email app…');
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message from ' + name.trim())}` +
      `&body=${encodeURIComponent(message.trim() + '\n\n— ' + name.trim())}`;
  };

  return (
    <div className="page on" id="p-contact">
      <div className="inner">
        <h2>Contact</h2>
        <p className="sub">Let’s work together</p>
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div>
          <Btn as="button" variant="g" onClick={copyEmail}>Copy email</Btn>{' '}
          <Btn variant="p" href={`tel:${profile.phone}`}>{profile.phoneLabel}</Btn>
          <Btn variant="g" href={profile.social[0].url} target="_blank" rel="noopener">LinkedIn</Btn>{' '}
          <Btn variant="g" href={profile.social[1].url} target="_blank" rel="noopener">GitHub</Btn>
        </div>
        <form className="cf" onSubmit={submit}>
          <h3 style={{ margin: '40px 0 14px' }}>Or send a quick message</h3>
          <input placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          <textarea rows={4} placeholder="How can I help?" value={message} onChange={(e) => setMessage(e.target.value)} />
          <Btn as="button" variant="p" type="submit">Send message</Btn>
        </form>
        <Pager page="contact" />
      </div>
    </div>
  );
}
