import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  EyeOff,
  Heart,
  Mail,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { getEmailHref, siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

type ConnectionValue = 'living-with-lupus' | 'caregiver' | 'supporter';
type ConsentValue = '' | 'yes' | 'no';
type FormStep = 1 | 2;

interface SubmittedStory {
  anonymous: boolean;
  displayName: string;
  email: string;
  connection: ConnectionValue;
  connectionLabel: string;
  story: string;
  publicConsent: 'yes' | 'no';
  deliveryMode: 'endpoint' | 'preview';
}

const CONNECTION_OPTIONS: Array<{
  id: string;
  value: ConnectionValue;
  label: string;
}> = [
  {
    id: 'connection-living',
    value: 'living-with-lupus',
    label: 'Living with lupus',
  },
  {
    id: 'connection-caregiver',
    value: 'caregiver',
    label: 'Caregiver or loved one',
  },
  {
    id: 'connection-supporter',
    value: 'supporter',
    label: 'Supporter or healthcare ally',
  },
];

const TRUST_ITEMS = [
  {
    icon: EyeOff,
    title: 'Anonymous by choice',
    description: 'Skip your name completely whenever you prefer to share quietly.',
  },
  {
    icon: ShieldCheck,
    title: 'You control visibility',
    description:
      'Decide whether your story may be shared publicly or kept private for Enekole.',
  },
  {
    icon: Heart,
    title: 'Held with care',
    description:
      'Every submission is read with empathy, dignity, and respect for your pace.',
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_STORY_LENGTH = 20;
const MAX_STORY_LENGTH = 3000;

function getConnectionLabel(value: ConnectionValue): string {
  return (
    CONNECTION_OPTIONS.find((option) => option.value === value)?.label ??
    'Living with lupus'
  );
}

function buildFormattedStory(entry: SubmittedStory): string {
  const lines = [
    `Story Submission — ${siteConfig.brandDisplayName}`,
    `Identity: ${entry.anonymous ? 'Anonymous' : entry.displayName}`,
    `Connection: ${entry.connectionLabel}`,
    `Visibility: ${
      entry.publicConsent === 'yes'
        ? 'Public sharing approved'
        : 'Kept private (do not publish)'
    }`,
  ];
  if (entry.email) {
    lines.push(`Reply Email: ${entry.email}`);
  }
  lines.push('', entry.story);
  return lines.join('\n');
}

export function ShareStorySection() {
  const [step, setStep] = useState<FormStep>(1);
  const [anonymous, setAnonymous] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [connection, setConnection] =
    useState<ConnectionValue>('living-with-lupus');
  const [story, setStory] = useState('');
  const [publicConsent, setPublicConsent] = useState<ConsentValue>('');
  const [honeypot, setHoneypot] = useState('');

  const [emailError, setEmailError] = useState<string | null>(null);
  const [storyError, setStoryError] = useState<string | null>(null);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [storyTouched, setStoryTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedStory | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const step1HeadingRef = useRef<HTMLHeadingElement>(null);
  const step2HeadingRef = useRef<HTMLHeadingElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const storyRef = useRef<HTMLTextAreaElement>(null);
  const consentYesRef = useRef<HTMLButtonElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const announceTimerRef = useRef<number | null>(null);
  const shouldFocusStepRef = useRef(false);
  const shouldFocusFormRef = useRef(false);

  useEffect(() => {
    if (submitted) {
      confirmationRef.current?.focus();
    } else if (shouldFocusFormRef.current) {
      shouldFocusFormRef.current = false;
      storyRef.current?.focus();
    }
  }, [submitted]);

  useEffect(() => {
    if (!shouldFocusStepRef.current) return;
    shouldFocusStepRef.current = false;
    if (step === 1) {
      step1HeadingRef.current?.focus();
    } else {
      step2HeadingRef.current?.focus();
    }
  }, [step]);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current !== null) {
        window.clearTimeout(announceTimerRef.current);
      }
    };
  }, []);

  const announceLater = (message: string) => {
    if (announceTimerRef.current !== null) {
      window.clearTimeout(announceTimerRef.current);
    }
    setLiveAnnouncement('');
    announceTimerRef.current = window.setTimeout(() => {
      setLiveAnnouncement(message);
    }, 450);
  };

  const validateEmail = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) return null;
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Enter an email address in the format you@example.com.';
    }
    return null;
  };

  const validateStory = (value: string): string | null => {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      return 'Please write a short story or experience before continuing.';
    }
    if (trimmed.length < MIN_STORY_LENGTH) {
      return `Please share at least ${MIN_STORY_LENGTH} characters (${MIN_STORY_LENGTH - trimmed.length} more to go).`;
    }
    return null;
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (emailError && validateEmail(value) === null) {
      setEmailError(null);
      setLiveAnnouncement('');
    }
  };

  const handleEmailBlur = () => {
    if (!email.trim()) {
      setEmailError(null);
      return;
    }
    const err = validateEmail(email);
    setEmailError(err);
    if (err) {
      announceLater(`Email Address: Error: ${err}`);
    }
  };

  const handleStoryChange = (value: string) => {
    setStory(value);
    if (!storyTouched) {
      setStoryTouched(true);
    }
    if (storyError && validateStory(value) === null) {
      setStoryError(null);
      setLiveAnnouncement('');
    }
  };

  const handleStoryBlur = () => {
    if (!storyTouched && !story.trim()) return;
    const err = validateStory(story);
    setStoryError(err);
    if (err) {
      announceLater(`Your Story or Experience: Error: ${err}`);
    }
  };

  const handleConsentChange = (value: string) => {
    if (value === 'yes' || value === 'no') {
      setPublicConsent(value);
      if (consentError) {
        setConsentError(null);
        setLiveAnnouncement('');
      }
    }
  };

  const handleAnonymousChange = (checked: boolean) => {
    setAnonymous(checked);
    if (checked) {
      setName('');
    }
  };

  const goToStep2 = () => {
    const nextStoryError = validateStory(story);
    setStoryTouched(true);
    setStoryError(nextStoryError);
    if (nextStoryError) {
      setLiveAnnouncement('');
      storyRef.current?.focus();
      return;
    }
    setLiveAnnouncement('');
    shouldFocusStepRef.current = true;
    setStep(2);
  };

  const goToStep1 = () => {
    setSubmitError(null);
    setLiveAnnouncement('');
    shouldFocusStepRef.current = true;
    setStep(1);
  };

  const handleFormKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (
      step === 1 &&
      event.key === 'Enter' &&
      event.target instanceof HTMLInputElement
    ) {
      event.preventDefault();
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 1) {
      goToStep2();
      return;
    }

    setSubmitError(null);

    if (honeypot.trim().length > 0) {
      setSubmitted({
        anonymous: true,
        displayName: 'Anonymous',
        email: '',
        connection,
        connectionLabel: getConnectionLabel(connection),
        story: story.trim(),
        publicConsent: 'no',
        deliveryMode: 'preview',
      });
      return;
    }

    const nextStoryError = validateStory(story);
    if (nextStoryError) {
      setStoryError(nextStoryError);
      setStoryTouched(true);
      setStep(1);
      requestAnimationFrame(() => storyRef.current?.focus());
      return;
    }

    const nextEmailError = validateEmail(email);
    const nextConsentError =
      publicConsent === ''
        ? 'Please choose whether your story may be shared publicly or kept private.'
        : null;

    setEmailError(nextEmailError);
    setConsentError(nextConsentError);

    if (nextEmailError) {
      setLiveAnnouncement('');
      emailRef.current?.focus();
      return;
    }
    if (nextConsentError) {
      setLiveAnnouncement('');
      consentYesRef.current?.focus();
      return;
    }

    const consentChoice = publicConsent as 'yes' | 'no';
    const trimmedName = name.trim();
    const displayName = anonymous
      ? 'Anonymous'
      : trimmedName.length > 0
        ? trimmedName
        : 'Anonymous';
    const trimmedEmail = email.trim();
    const trimmedStory = story.trim();
    const connectionLabel = getConnectionLabel(connection);
    const endpoint = siteConfig.storyFormEndpoint.trim();

    if (endpoint) {
      setSubmitting(true);
      try {
        const formData = new FormData();
        formData.set('anonymous', String(anonymous));
        formData.set('name', displayName);
        if (trimmedEmail) {
          formData.set('email', trimmedEmail);
        }
        formData.set('connection', connectionLabel);
        formData.set('story', trimmedStory);
        formData.set('publicConsent', consentChoice);
        formData.set('submittedAt', new Date().toISOString());

        const response = await fetch(endpoint, {
          method: 'POST',
          body: formData,
          headers: {
            Accept: 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`Submission failed with status ${response.status}`);
        }

        setSubmitted({
          anonymous: anonymous || displayName === 'Anonymous',
          displayName,
          email: trimmedEmail,
          connection,
          connectionLabel,
          story: trimmedStory,
          publicConsent: consentChoice,
          deliveryMode: 'endpoint',
        });
      } catch {
        setSubmitError(
          'Your story could not be delivered right now. Nothing was lost — please try again in a moment, or copy your text to keep it safe.'
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmitted({
      anonymous: anonymous || displayName === 'Anonymous',
      displayName,
      email: trimmedEmail,
      connection,
      connectionLabel,
      story: trimmedStory,
      publicConsent: consentChoice,
      deliveryMode: 'preview',
    });
  };

  const handleCopyStory = async () => {
    if (!submitted) return;
    const text = buildFormattedStory(submitted);

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast.success('Your story text was copied.');
        return;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.insetBlockStart = '-9999px';
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(helper);
      if (copied) {
        toast.success('Your story text was copied.');
      } else {
        throw new Error('Copy command returned false');
      }
    } catch {
      toast.error(
        'Could not copy automatically. Please select and copy your story text.'
      );
    }
  };

  const handleReset = () => {
    shouldFocusFormRef.current = true;
    setStep(1);
    setAnonymous(false);
    setName('');
    setEmail('');
    setConnection('living-with-lupus');
    setStory('');
    setPublicConsent('');
    setHoneypot('');
    setEmailError(null);
    setStoryError(null);
    setConsentError(null);
    setStoryTouched(false);
    setSubmitError(null);
    setLiveAnnouncement('');
    setSubmitted(null);
  };

  const emailHref = submitted
    ? getEmailHref(
        `Story Submission — ${siteConfig.brandDisplayName}`,
        buildFormattedStory(submitted)
      )
    : null;

  const step1Done = step === 2 && validateStory(story) === null;

  return (
    <section
      id="share-story"
      className="bg-white/62 py-16 md:py-24"
      aria-labelledby="share-story-heading"
    >
      <div className="mx-auto grid w-full max-w-6xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:px-10">
        {/* Left Supportive Editorial Column */}
        <div className="grid gap-5">
          <Badge
            variant="secondary"
            className="w-fit border border-[#E3D6F5] bg-[#F3ECFC] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#44206B]"
          >
            Your Voice Matters
          </Badge>
          <h2
            id="share-story-heading"
            className="font-display text-3xl font-medium tracking-[-0.02em] text-[#1E102F] sm:text-4xl md:text-[2.75rem] leading-[1.16]"
          >
            Share Your Story
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-[#4E425F] sm:text-[1.0625rem]">
            Whether it is two honest sentences or your full journey since
            diagnosis, sharing what lupus looks like in real life helps others
            feel less alone — and teaches the world to listen with empathy.
          </p>

          <Separator className="my-1 bg-[#E3D6F5]" />

          <ul className="grid gap-3.5">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#E3D6F5] bg-[#FAF7FE] text-[#44206B]">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#1E102F]">
                      {item.title}
                    </p>
                    <p className="text-sm leading-relaxed text-[#4E425F]">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Free-Flowing Compact 2-Step Story Composer */}
        <Card
          id="story-form"
          className="gap-6 rounded-[22px] border border-[#DDD2EC] bg-[#FAF7FE]/85 p-5 shadow-[var(--shadow-plum-md)] sm:p-7 md:p-8"
        >
          {submitted ? (
            <div
              ref={confirmationRef}
              tabIndex={-1}
              role="status"
              className="grid gap-6 outline-none"
            >
              <div className="flex size-14 items-center justify-center rounded-full bg-[#EFF9F4] text-[#1E6B4B] ring-1 ring-[#1E6B4B]/20">
                <Check aria-hidden="true" className="size-7" />
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-2xl font-medium tracking-tight text-[#1E102F] sm:text-3xl">
                  Thank you for sharing your voice.
                </h3>
                <p className="text-base leading-relaxed text-[#4E425F]">
                  {submitted.deliveryMode === 'endpoint'
                    ? `Your story has been received by ${siteConfig.brandDisplayName}. ${siteConfig.founderName} reads every message with care.`
                    : `Your story is ready in this browser preview session. Because a direct form endpoint is not connected yet, use the options below to email or copy your formatted story safely.`}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="secondary"
                  className="border border-[#E3D6F5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2D1647]"
                >
                  Identity:{' '}
                  {submitted.anonymous ? 'Anonymous' : submitted.displayName}
                </Badge>
                <Badge
                  variant="secondary"
                  className="border border-[#E3D6F5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2D1647]"
                >
                  Visibility:{' '}
                  {submitted.publicConsent === 'yes'
                    ? 'Public sharing approved'
                    : 'Kept private'}
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {emailHref ? (
                  <Button
                    asChild
                    className="h-auto min-h-12 rounded-full bg-[#44206B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5B2C8E]"
                  >
                    <a href={emailHref}>
                      <Mail aria-hidden="true" className="size-4" />
                      Send via Email
                    </a>
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={() =>
                      toast.info(
                        `Email isn’t connected yet. Click "Copy Formatted Story" to save and send it once ${siteConfig.founderName}’s email is added.`
                      )
                    }
                    className="h-auto min-h-12 rounded-full bg-[#44206B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5B2C8E]"
                  >
                    <Mail aria-hidden="true" className="size-4" />
                    Send via Email
                  </Button>
                )}

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCopyStory}
                  className="h-auto min-h-12 rounded-full border-[#C7B1E6] bg-white px-5 py-3 text-sm font-semibold text-[#2D1647] hover:bg-[#F3ECFC] hover:text-[#2D1647]"
                >
                  <Copy aria-hidden="true" className="size-4" />
                  Copy Formatted Story
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleReset}
                  className="h-auto min-h-12 rounded-full px-5 py-3 text-sm font-semibold text-[#44206B] hover:bg-[#E3D6F5]/70 hover:text-[#2D1647]"
                >
                  <RotateCcw aria-hidden="true" className="size-4" />
                  Share Another Story
                </Button>
              </div>
            </div>
          ) : (
            <form
              method="POST"
              aria-labelledby="share-story-heading"
              noValidate
              onSubmit={handleSubmit}
              onKeyDown={handleFormKeyDown}
              className="grid gap-5"
            >
              {/* Compact 2-Step Progress Navigation */}
              <nav aria-label="Story submission steps">
                <ol className="flex items-center gap-2 sm:gap-3">
                  <li>
                    <button
                      type="button"
                      onClick={goToStep1}
                      aria-current={step === 1 ? 'step' : undefined}
                      className={cn(
                        'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors',
                        step === 1
                          ? 'bg-[#44206B] text-white'
                          : 'bg-[#E3D6F5]/80 text-[#2D1647] hover:bg-[#E3D6F5]'
                      )}
                    >
                      <span
                        className={cn(
                          'inline-flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                          step === 1
                            ? 'bg-white/20 text-white'
                            : 'bg-[#44206B] text-white'
                        )}
                        aria-hidden="true"
                      >
                        {step1Done ? <Check className="size-3.5" /> : '1'}
                      </span>
                      <span>Your Story</span>
                    </button>
                  </li>

                  <li
                    aria-hidden="true"
                    className="h-px flex-1 bg-[#DDD2EC]"
                  />

                  <li>
                    <button
                      type="button"
                      onClick={goToStep2}
                      aria-current={step === 2 ? 'step' : undefined}
                      className={cn(
                        'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors',
                        step === 2
                          ? 'bg-[#44206B] text-white'
                          : 'bg-white text-[#4E425F] ring-1 ring-[#DDD2EC] hover:bg-[#F3ECFC] hover:text-[#2D1647]'
                      )}
                    >
                      <span
                        className={cn(
                          'inline-flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                          step === 2
                            ? 'bg-white/20 text-white'
                            : 'bg-[#F3ECFC] text-[#44206B]'
                        )}
                        aria-hidden="true"
                      >
                        2
                      </span>
                      <span>Privacy &amp; Consent</span>
                    </button>
                  </li>
                </ol>
              </nav>

              <Separator className="bg-[#E3D6F5]" />

              {step === 1 ? (
                <div className="grid gap-5">
                  <div className="space-y-1">
                    <h3
                      ref={step1HeadingRef}
                      tabIndex={-1}
                      className="font-display text-xl font-medium tracking-[-0.01em] text-[#1E102F] outline-none sm:text-[1.35rem]"
                    >
                      Tell your story
                    </h3>
                    <p className="text-sm text-[#4E425F]">
                      Start with what feels comfortable — anonymity and sharing
                      choices come next.
                    </p>
                  </div>

                  {/* Compact Connection Pills */}
                  <fieldset className="grid gap-2.5">
                    <legend className="text-sm font-semibold text-[#1E102F]">
                      Connection to Lupus
                    </legend>
                    <RadioGroup
                      value={connection}
                      onValueChange={(value) =>
                        setConnection(value as ConnectionValue)
                      }
                      className="flex flex-wrap gap-2"
                    >
                      {CONNECTION_OPTIONS.map((option) => {
                        const isSelected = connection === option.value;
                        return (
                          <div
                            key={option.value}
                            className={cn(
                              'relative flex min-h-11 items-center gap-2 rounded-full border px-3.5 py-2 transition-colors',
                              isSelected
                                ? 'border-[#5B2C8E] bg-[#F3ECFC] text-[#2D1647]'
                                : 'border-[#DDD2EC] bg-white text-[#4E425F] hover:border-[#A480CF]'
                            )}
                          >
                            <RadioGroupItem
                              id={option.id}
                              value={option.value}
                              className="border-[#7D6D94] text-[#44206B] data-[state=checked]:border-[#44206B]"
                            />
                            <Label
                              htmlFor={option.id}
                              className="cursor-pointer text-sm font-semibold text-inherit after:absolute after:inset-0 after:rounded-full"
                            >
                              {option.label}
                            </Label>
                          </div>
                        );
                      })}
                    </RadioGroup>
                  </fieldset>

                  {/* Story Textarea */}
                  <div className="grid gap-1.5">
                    <Label
                      htmlFor="story-message"
                      className="text-sm font-semibold text-[#1E102F]"
                    >
                      Your Story or Experience{' '}
                      <span aria-hidden="true" className="text-[#B42348]">
                        *
                      </span>
                      <span className="sr-only">(required)</span>
                    </Label>
                    <p
                      id="story-message-hint"
                      className="text-xs text-[#685B7B]"
                    >
                      At least {MIN_STORY_LENGTH} characters. Grows as you write.
                    </p>
                    <Textarea
                      ref={storyRef}
                      id="story-message"
                      name="story"
                      required
                      minLength={MIN_STORY_LENGTH}
                      maxLength={MAX_STORY_LENGTH}
                      value={story}
                      onChange={(e) => handleStoryChange(e.target.value)}
                      onBlur={handleStoryBlur}
                      placeholder="I was diagnosed with... / What I wish more people understood about lupus is..."
                      aria-invalid={storyError ? true : undefined}
                      aria-describedby={
                        storyError
                          ? 'story-message-hint story-message-error'
                          : 'story-message-hint'
                      }
                      className={cn(
                        'auto-grow min-h-[7rem] max-h-[22rem] bg-white px-4 py-3 text-base leading-relaxed text-[#1E102F] md:text-base',
                        storyError &&
                          'border-[#B42348] bg-[#FDF2F5] focus-visible:border-[#B42348] focus-visible:ring-[#B42348]/25'
                      )}
                    />
                    <div className="flex flex-wrap items-start justify-between gap-2 pt-0.5">
                      <div className="min-w-0 flex-1">
                        {storyError && (
                          <p
                            id="story-message-error"
                            className="flex items-start gap-1.5 text-sm font-medium text-[#B42348]"
                          >
                            <AlertCircle
                              aria-hidden="true"
                              className="mt-0.5 size-4 shrink-0"
                            />
                            <span>
                              <span className="sr-only">Error: </span>
                              {storyError}
                            </span>
                          </p>
                        )}
                      </div>
                      <p className="ml-auto text-right text-xs tabular-nums text-[#685B7B]">
                        {story.length.toLocaleString()} /{' '}
                        {MAX_STORY_LENGTH.toLocaleString()} characters
                      </p>
                    </div>
                  </div>

                  {/* Step 1 Footer */}
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#685B7B]">
                      Next: choose anonymity &amp; public sharing consent
                    </p>
                    <Button
                      type="button"
                      size="lg"
                      onClick={goToStep2}
                      enterKeyHint="next"
                      className="h-auto min-h-12 w-full rounded-full bg-[#44206B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5B2C8E] sm:w-auto"
                    >
                      <span>Continue to Privacy &amp; Consent</span>
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid gap-5">
                  <div className="space-y-1">
                    <h3
                      ref={step2HeadingRef}
                      tabIndex={-1}
                      className="font-display text-xl font-medium tracking-[-0.01em] text-[#1E102F] outline-none sm:text-[1.35rem]"
                    >
                      Privacy &amp; sharing preferences
                    </h3>
                    <p className="text-sm text-[#4E425F]">
                      Your story ({story.trim().length.toLocaleString()}{' '}
                      characters) is safely held as you choose your privacy
                      settings.
                    </p>
                  </div>

                  {submitError && (
                    <Alert
                      variant="destructive"
                      className="border-[#B42348]/40 bg-[#FDF2F5] text-[#B42348]"
                    >
                      <AlertCircle aria-hidden="true" className="size-4" />
                      <AlertTitle className="font-semibold">
                        Could not send just now
                      </AlertTitle>
                      <AlertDescription className="text-[#8E1B39]">
                        {submitError}
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Anonymous Switch */}
                  <div className="flex flex-col gap-3 rounded-2xl border border-[#E3D6F5] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <Switch
                        id="story-anonymous"
                        checked={anonymous}
                        onCheckedChange={handleAnonymousChange}
                        className="mt-0.5 data-[state=checked]:bg-[#44206B] data-[state=unchecked]:bg-[#7D6D94]"
                      />
                      <div className="grid gap-0.5">
                        <Label
                          htmlFor="story-anonymous"
                          className="cursor-pointer text-sm font-semibold text-[#1E102F]"
                        >
                          Submit anonymously
                        </Label>
                        <p className="text-xs leading-relaxed text-[#4E425F]">
                          Your name won&apos;t be asked or displayed anywhere.
                        </p>
                      </div>
                    </div>
                    {anonymous && (
                      <Badge
                        variant="secondary"
                        className="w-fit bg-[#E3D6F5] px-3 py-1 text-xs font-semibold text-[#2D1647]"
                      >
                        Submitting anonymously
                      </Badge>
                    )}
                  </div>

                  {/* Optional Name & Email Row */}
                  <div
                    className={cn(
                      'grid gap-4',
                      !anonymous && 'sm:grid-cols-2'
                    )}
                  >
                    {!anonymous && (
                      <div className="grid gap-1.5">
                        <Label
                          htmlFor="story-name"
                          className="text-sm font-semibold text-[#1E102F]"
                        >
                          Name or Alias{' '}
                          <span className="font-normal text-[#685B7B]">
                            (optional)
                          </span>
                        </Label>
                        <p
                          id="story-name-hint"
                          className="text-xs text-[#685B7B]"
                        >
                          First name, nickname, or alias.
                        </p>
                        <Input
                          id="story-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={80}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          aria-describedby="story-name-hint"
                          className="h-auto min-h-12 bg-white px-4 py-3 text-base text-[#1E102F] md:text-base"
                        />
                      </div>
                    )}

                    <div className="grid gap-1.5">
                      <Label
                        htmlFor="story-email"
                        className="text-sm font-semibold text-[#1E102F]"
                      >
                        Email Address{' '}
                        <span className="font-normal text-[#685B7B]">
                          (optional)
                        </span>
                      </Label>
                      <p
                        id="story-email-hint"
                        className="text-xs text-[#685B7B]"
                      >
                        Private reply only — never shared.
                      </p>
                      <Input
                        ref={emailRef}
                        id="story-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={email}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        onBlur={handleEmailBlur}
                        aria-invalid={emailError ? true : undefined}
                        aria-describedby={
                          emailError
                            ? 'story-email-hint story-email-error'
                            : 'story-email-hint'
                        }
                        className={cn(
                          'h-auto min-h-12 bg-white px-4 py-3 text-base text-[#1E102F] md:text-base',
                          emailError &&
                            'border-[#B42348] bg-[#FDF2F5] focus-visible:border-[#B42348] focus-visible:ring-[#B42348]/25'
                        )}
                      />
                      {emailError && (
                        <p
                          id="story-email-error"
                          className="flex items-start gap-1.5 pt-0.5 text-sm font-medium text-[#B42348]"
                        >
                          <AlertCircle
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0"
                          />
                          <span>
                            <span className="sr-only">Error: </span>
                            {emailError}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Public Sharing Consent (2-Column Side-by-Side) */}
                  <fieldset className="grid gap-2.5">
                    <legend className="text-sm font-semibold text-[#1E102F]">
                      Public Sharing Consent{' '}
                      <span aria-hidden="true" className="text-[#B42348]">
                        *
                      </span>
                      <span className="sr-only">(required)</span>
                    </legend>
                    <p
                      id="story-consent-hint"
                      className="text-xs text-[#685B7B]"
                    >
                      Choose whichever option feels safest for you.
                    </p>
                    <RadioGroup
                      value={publicConsent}
                      onValueChange={handleConsentChange}
                      aria-invalid={consentError ? true : undefined}
                      aria-describedby={
                        consentError
                          ? 'story-consent-hint story-consent-error'
                          : 'story-consent-hint'
                      }
                      className="grid gap-3 sm:grid-cols-2"
                    >
                      <div
                        className={cn(
                          'relative flex min-h-12 items-start gap-3 rounded-2xl border p-4 transition-colors',
                          publicConsent === 'yes'
                            ? 'border-[#5B2C8E] bg-[#F3ECFC] shadow-[var(--shadow-plum-sm)]'
                            : consentError
                              ? 'border-[#B42348] bg-[#FDF2F5]/60'
                              : 'border-[#DDD2EC] bg-white hover:border-[#A480CF]'
                        )}
                      >
                        <RadioGroupItem
                          ref={consentYesRef}
                          id="consent-yes"
                          value="yes"
                          aria-describedby={
                            consentError
                              ? 'consent-yes-desc story-consent-error'
                              : 'consent-yes-desc'
                          }
                          className="mt-0.5 border-[#7D6D94] text-[#44206B] data-[state=checked]:border-[#44206B]"
                        />
                        <div className="grid gap-1">
                          <Label
                            htmlFor="consent-yes"
                            className="cursor-pointer text-sm font-semibold leading-snug text-[#1E102F] after:absolute after:inset-0 after:rounded-2xl"
                          >
                            Yes — Share publicly
                          </Label>
                          <p
                            id="consent-yes-desc"
                            className="text-xs leading-relaxed text-[#4E425F]"
                          >
                            May be shared on {siteConfig.brandDisplayName} or
                            social channels (named or anonymously).
                          </p>
                        </div>
                      </div>

                      <div
                        className={cn(
                          'relative flex min-h-12 items-start gap-3 rounded-2xl border p-4 transition-colors',
                          publicConsent === 'no'
                            ? 'border-[#5B2C8E] bg-[#F3ECFC] shadow-[var(--shadow-plum-sm)]'
                            : consentError
                              ? 'border-[#B42348] bg-[#FDF2F5]/60'
                              : 'border-[#DDD2EC] bg-white hover:border-[#A480CF]'
                        )}
                      >
                        <RadioGroupItem
                          id="consent-no"
                          value="no"
                          aria-describedby="consent-no-desc"
                          className="mt-0.5 border-[#7D6D94] text-[#44206B] data-[state=checked]:border-[#44206B]"
                        />
                        <div className="grid gap-1">
                          <Label
                            htmlFor="consent-no"
                            className="cursor-pointer text-sm font-semibold leading-snug text-[#1E102F] after:absolute after:inset-0 after:rounded-2xl"
                          >
                            No — Keep private
                          </Label>
                          <p
                            id="consent-no-desc"
                            className="text-xs leading-relaxed text-[#4E425F]"
                          >
                            Shared privately with {siteConfig.founderName} only.
                            Never published.
                          </p>
                        </div>
                      </div>
                    </RadioGroup>
                    {consentError && (
                      <p
                        id="story-consent-error"
                        className="flex items-start gap-1.5 text-sm font-medium text-[#B42348]"
                      >
                        <AlertCircle
                          aria-hidden="true"
                          className="mt-0.5 size-4 shrink-0"
                        />
                        <span>
                          <span className="sr-only">Error: </span>
                          {consentError}
                        </span>
                      </p>
                    )}
                  </fieldset>

                  {/* Anti-spam honeypot */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="story-website">
                      Leave this field empty
                    </label>
                    <input
                      id="story-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {/* Step 2 Footer */}
                  <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <Button
                      type="button"
                      variant="ghost"
                      size="lg"
                      onClick={goToStep1}
                      enterKeyHint="previous"
                      className="h-auto min-h-12 w-full rounded-full px-5 py-3 text-sm font-semibold text-[#44206B] hover:bg-[#E3D6F5]/70 hover:text-[#1E102F] sm:w-auto"
                    >
                      <ArrowLeft aria-hidden="true" className="size-4" />
                      <span>Back</span>
                    </Button>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting}
                      className="h-auto min-h-12 w-full rounded-full bg-[#44206B] px-8 py-3 text-base font-semibold text-white hover:bg-[#5B2C8E] sm:w-auto"
                    >
                      {submitting ? 'Sending...' : 'Share My Story'}
                    </Button>
                  </div>
                </div>
              )}

              {/* Single polite live region for blur validation announcements */}
              <div
                className="sr-only"
                aria-live="polite"
                aria-atomic="true"
              >
                {liveAnnouncement}
              </div>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
}
