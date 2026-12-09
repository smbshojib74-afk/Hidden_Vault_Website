import React, { useEffect, useState } from 'react';
import { APP_IDENTITY } from '../data/appData';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ContactPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const cp = t.contactPage;

  const [copied, setCopied] = useState(false);
  const [topicIndex, setTopicIndex] = useState(0);
  const [androidVersion, setAndroidVersion] = useState('Android 14 / 15');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState('');

  useEffect(() => {
    setError('');
  }, [lang]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(APP_IDENTITY.supportEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (senderEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError(cp.errEmail);
      return;
    }

    if (message.trim().length < 10) {
      setError(cp.errMsg);
      return;
    }

    const chosenTopic = cp.topics[topicIndex] ?? cp.topics[0];
    const subject = encodeURIComponent(`[Hidden Vault Support] ${chosenTopic}`);
    const bodyLines = [
      `App: ${APP_IDENTITY.name} (${APP_IDENTITY.packageId})`,
      `Topic: ${chosenTopic}`,
      `Device OS: ${androidVersion}`,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : '',
      '',
      message.trim(),
    ].filter(Boolean);
    const body = encodeURIComponent(bodyLines.join('\n'));
    const mailtoHref = `mailto:${APP_IDENTITY.supportEmail}?subject=${subject}&body=${body}`;

    setSubmittedMailto(mailtoHref);
    window.location.href = mailtoHref;
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
            {cp.kicker}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white text-balance">
            {cp.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {cp.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-[#222222] dark:bg-[#0E0E0E]">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-950 dark:text-white">
                <Mail className="h-4 w-4 text-violet-500" />
                <span>{cp.emailCardTitle}</span>
              </div>

              <div className="mt-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 font-mono text-sm text-zinc-900 dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-100">
                {APP_IDENTITY.supportEmail}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-100 dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-200 dark:hover:bg-[#222222] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{cp.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{cp.copyBtn}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${APP_IDENTITY.supportEmail}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{cp.openMailBtn}</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 text-xs leading-relaxed text-zinc-600 dark:border-[#222222] dark:bg-[#0E0E0E] dark:text-zinc-400">
              <div className="font-semibold text-zinc-950 dark:text-white">
                {cp.tipsTitle}
              </div>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4">
                {cp.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-[#222222] dark:bg-[#0E0E0E]">
            <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
              {cp.formTitle}
            </h2>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {cp.formSubtitle}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="support-topic"
                  className="block text-xs font-medium text-zinc-800 dark:text-zinc-200"
                >
                  {cp.topicLabel}
                </label>
                <select
                  id="support-topic"
                  value={topicIndex}
                  onChange={(e) => setTopicIndex(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 focus:border-violet-500 focus:outline-none dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-100"
                >
                  {cp.topics.map((tLabel, idx) => (
                    <option key={tLabel} value={idx}>
                      {tLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="android-version"
                    className="block text-xs font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    {cp.osLabel}
                  </label>
                  <select
                    id="android-version"
                    value={androidVersion}
                    onChange={(e) => setAndroidVersion(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 focus:border-violet-500 focus:outline-none dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-100"
                  >
                    <option value="Android 16 (API 36)">Android 16 (API 36)</option>
                    <option value="Android 15 (API 35)">Android 15 (API 35)</option>
                    <option value="Android 14 / 15">Android 14 (API 34)</option>
                    <option value="Android 13 (API 33)">Android 13 (API 33)</option>
                    <option value="Android 11 / 12">Android 11 / 12</option>
                    <option value="Android 10 (API 29)">Android 10 (API 29)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reply-email"
                    className="block text-xs font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    {cp.emailLabel}
                  </label>
                  <input
                    id="reply-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={cp.emailPlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-message"
                  className="block text-xs font-medium text-zinc-800 dark:text-zinc-200"
                >
                  {cp.detailsLabel}
                </label>
                <textarea
                  id="support-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={cp.detailsPlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none dark:border-[#222222] dark:bg-[#161616] dark:text-zinc-100"
                />
              </div>

              {error && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              {submittedMailto && (
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300">
                  {cp.successPre}{' '}
                  <a href={submittedMailto} className="font-semibold underline">
                    {cp.successLink}
                  </a>.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{cp.submitBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
