import {
  type CSSProperties,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from 'react';

const PASSWORD = '07230201';

type Photo = {
  src: string;
  alt: string;
  label: string;
  layout: string;
};

type Letter = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  body: string[];
};

const photos: Photo[] = [
  {
    src: '/pics/f63f2b9e-97d6-4fb8-b7eb-59415a31024d.jpg',
    alt: 'A favorite candid memory',
    label: 'the little things',
    layout: 'photo-grid__item--tall',
  },
  {
    src: '/pics/c5d103c5-ab19-478e-b394-09820ebbeaed.jpg',
    alt: 'A favorite memory with a playful smile',
    label: 'your happy place',
    layout: 'photo-grid__item--wide',
  },
  {
    src: '/pics/c519ec85-fdbc-4086-917e-fbeb0361c768.jpg',
    alt: 'A favorite memory surrounded by flowers',
    label: 'soft moments',
    layout: 'photo-grid__item--wide',
  },
  {
    src: '/pics/b41f2db4-7ca7-4ea9-a21f-a4901d962164.jpg',
    alt: 'A favorite candid moment',
    label: 'just being you',
    layout: 'photo-grid__item--tall',
  },
  {
    src: '/pics/ae15c00f-13e4-47b0-8d39-5110a916ede9.jpg',
    alt: 'A favorite memory with a warm smile',
    label: 'my favorite view',
    layout: 'photo-grid__item--portrait',
  },
  {
    src: '/pics/64cb43c0-cee6-4b69-9698-425e91e4a69b.jpg',
    alt: 'A close-up favorite memory',
    label: 'close to my heart',
    layout: 'photo-grid__item--portrait',
  },
];

const letters: Letter[] = [
  {
    id: 'one',
    number: '01',
    title: 'Open when you need a smile',
    subtitle: 'a tiny reminder',
    body: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet justo id nibh posuere consequat. Curabitur vitae sem eu neque malesuada posuere a vel erat.',
      'Praesent quis mi eget eros tincidunt volutpat. Sed non sem id risus posuere bibendum. Suspendisse potenti. Aenean a nisl sed justo commodo luctus.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. You make ordinary moments feel like the kind I want to keep forever.',
    ],
  },
  {
    id: 'two',
    number: '02',
    title: 'Open when the day feels long',
    subtitle: 'a soft place to land',
    body: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam porttitor, nibh sit amet efficitur aliquam, justo augue faucibus ex, vitae suscipit ipsum sem eu nunc.',
      'Morbi bibendum, est sed porta pellentesque, mi enim commodo sem, a posuere nisl mauris vel augue. Take a deep breath. You are doing better than you think.',
      'Sed at lectus a erat malesuada pretium. Lorem ipsum dolor sit amet, consectetur adipiscing elit. There is always a little light waiting for you.',
    ],
  },
  {
    id: 'three',
    number: '03',
    title: 'Open when you wonder',
    subtitle: 'the important question',
    body: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae nunc ac justo euismod feugiat. In hac habitasse platea dictumst.',
      'Aliquam erat volutpat. Cras consequat, ipsum sed dignissim pharetra, lacus nulla bibendum lacus, sed tincidunt justo justo vel purus.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. And if you are wondering what I am trying to say, the answer is waiting at the end of this little story.',
    ],
  },
];

const navItems = [
  { id: 'top', label: 'Start' },
  { id: 'memories', label: 'Memories' },
  { id: 'letters', label: 'Letters' },
  { id: 'film', label: 'Our film' },
  { id: 'question', label: 'The question' },
];

function HeartIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="heart-icon"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M20.8 8.9c0 5.1-8.8 10.2-8.8 10.2S3.2 14 3.2 8.9A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8.8 1.9Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function PasswordGate({
  password,
  setPassword,
  onSubmit,
  error,
  unlocking,
  showPassword,
  setShowPassword,
}: {
  password: string;
  setPassword: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  error: boolean;
  unlocking: boolean;
  showPassword: boolean;
  setShowPassword: (value: boolean) => void;
}) {
  const tickerWords = Array.from({ length: 9 }, (_, index) => (
    <span key={index}>ROSE</span>
  ));

  return (
    <main className={`password-gate ${unlocking ? 'password-gate--unlocking' : ''}`}>
      <div className="password-gate__background" aria-hidden="true">
        <img src="/pics/rose.jpg" alt="" />
      </div>
      <div className="password-gate__wash" aria-hidden="true" />
      <div className="password-gate__ticker password-gate__ticker--top" aria-hidden="true">
        {tickerWords}
      </div>
      <div className="password-gate__ticker password-gate__ticker--bottom" aria-hidden="true">
        {tickerWords}
      </div>

      <div className="gate-petal gate-petal--one" aria-hidden="true">
        ♡
      </div>
      <div className="gate-petal gate-petal--two" aria-hidden="true">
        ✦
      </div>
      <div className="gate-petal gate-petal--three" aria-hidden="true">
        ♡
      </div>

      <section className="password-card" aria-labelledby="gate-title">
        <div className="password-card__seal">
          <HeartIcon filled />
          <span>for you</span>
        </div>
        <p className="eyebrow eyebrow--light">a little secret</p>
        <h1 id="gate-title">Something special<br />is waiting.</h1>
        <p className="password-card__intro">
          Enter the little code that only you should know.
        </p>

        <form className="password-form" onSubmit={onSubmit}>
          <label htmlFor="secret-password">The secret code</label>
          <div className={`password-input-wrap ${error ? 'password-input-wrap--error' : ''}`}>
            <input
              id="secret-password"
              autoFocus
              inputMode="numeric"
              maxLength={8}
              onChange={(event) => setPassword(event.target.value.replace(/\D/g, ''))}
              placeholder="• • • • • • • •"
              type={showPassword ? 'text' : 'password'}
              value={password}
              aria-describedby="password-message"
              aria-invalid={error}
            />
            <button
              className="password-visibility"
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'hide' : 'show'}
            </button>
          </div>
          <p className="password-message" id="password-message" aria-live="polite">
            {error ? 'Almost — try the code one more time.' : 'Eight numbers. One little surprise.'}
          </p>
          <button className="unlock-button" type="submit" disabled={unlocking}>
            <span>{unlocking ? 'Opening...' : 'Unlock my heart'}</span>
            <HeartIcon filled />
          </button>
        </form>
      </section>

      <p className="password-gate__footer">made with a little bit of courage · 20.12.26</p>
      <div className="unlock-bloom" aria-hidden="true">
        <div className="unlock-bloom__ring" />
        <HeartIcon filled />
      </div>
    </main>
  );
}

function SiteNavigation({ activeSection }: { activeSection: string }) {
  return (
    <header className="site-navigation">
      <a className="site-logo" href="#top" aria-label="Back to the beginning">
        <span className="site-logo__mark">♡</span>
        <span>for my favorite person</span>
      </a>
      <nav aria-label="Story sections">
        {navItems.map((item) => (
          <a
            className={activeSection === item.id ? 'is-active' : ''}
            href={`#${item.id}`}
            key={item.id}
            aria-current={activeSection === item.id ? 'page' : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <span className="site-date">20 · 12 · 26</span>
    </header>
  );
}

function HeroSection() {
  const tickerWords = Array.from({ length: 8 }, (_, index) => (
    <span key={index}>ROSE</span>
  ));

  return (
    <section className="hero-section story-section" id="top">
      <div className="hero-section__image">
        <img src="/pics/rose.jpg" alt="A beautiful favorite portrait" />
      </div>
      <div className="hero-section__veil" aria-hidden="true" />
      <div className="hero-section__grain" aria-hidden="true" />
      <div className="hero-ticker hero-ticker--top" aria-hidden="true">
        {tickerWords}
      </div>
      <div className="hero-ticker hero-ticker--side" aria-hidden="true">
        <span>ROSE</span>
        <span>ROSE</span>
        <span>ROSE</span>
      </div>

      <div className="hero-section__content page-shell">
        <p className="eyebrow eyebrow--light hero-eyebrow">
          an invitation in five chapters
        </p>
        <div className="hero-title">
          <p className="hero-title__script">for the one</p>
          <h1>who makes<br /><em>everything</em><br />feel like spring.</h1>
        </div>
        <div className="hero-section__bottom">
          <div>
            <span className="date-stamp">DECEMBER 20, 2026</span>
            <p className="hero-section__note">
              There is something I have been wanting to ask you.
            </p>
          </div>
          <a className="scroll-cue" href="#memories">
            <span className="scroll-cue__line" />
            <span>scroll to begin</span>
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

function MemoriesSection({
  onPhotoOpen,
}: {
  onPhotoOpen: (photo: Photo) => void;
}) {
  return (
    <section className="memories-section story-section" id="memories">
      <div className="section-orbit section-orbit--pink" aria-hidden="true" />
      <div className="page-shell">
        <div className="section-intro section-intro--memories">
          <div>
            <p className="eyebrow">chapter one · the reason</p>
            <h2>Somehow, you make<br /><em>ordinary</em> look beautiful.</h2>
          </div>
          <div className="section-intro__aside">
            <span className="handwritten">a few of my<br />favorite frames</span>
            <span className="scribble-arrow">↘</span>
          </div>
        </div>

        <div className="memories-copy">
          <span className="section-number">01</span>
          <p>
            I could fill a whole gallery with every reason I like you. For now,
            here are a few little pieces of proof.
          </p>
          <span className="photo-hint">tap a photo to make it bigger <span>↗</span></span>
        </div>

        <div className="photo-grid">
          {photos.map((photo, index) => (
            <button
              className={`photo-grid__item ${photo.layout}`}
              key={photo.src}
              type="button"
              onClick={() => onPhotoOpen(photo)}
              aria-label={`View ${photo.label}`}
            >
              <span className="photo-grid__frame">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
                <span className="photo-grid__shine" aria-hidden="true" />
              </span>
              <span className="photo-grid__label">{photo.label}</span>
            </button>
          ))}
        </div>

        <div className="section-bottom-note">
          <HeartIcon />
          <span>and this is only the beginning</span>
          <span className="section-bottom-note__line" />
        </div>
      </div>
    </section>
  );
}

function LettersSection({ onLetterOpen }: { onLetterOpen: (letter: Letter) => void }) {
  return (
    <section className="letters-section story-section" id="letters">
      <div className="letters-section__glow" aria-hidden="true" />
      <div className="page-shell">
        <div className="section-intro section-intro--letters">
          <div>
            <p className="eyebrow eyebrow--light">chapter two · the things unsaid</p>
            <h2>Three little letters,<br /><em>just in case.</em></h2>
          </div>
          <p className="section-intro__description">
            Pick one. Take your time. The words inside are placeholders for now,
            waiting for the ones I really want you to read.
          </p>
        </div>

        <div className="letter-grid">
          {letters.map((letter, index) => (
            <button
              className={`envelope envelope--${index + 1}`}
              key={letter.id}
              type="button"
              onClick={() => onLetterOpen(letter)}
              aria-label={`Open ${letter.title}`}
            >
              <span className="envelope__paper" aria-hidden="true" />
              <span className="envelope__body" aria-hidden="true" />
              <span className="envelope__flap" aria-hidden="true" />
              <span className="envelope__seal" aria-hidden="true">
                <HeartIcon filled />
              </span>
              <span className="envelope__label">
                <span className="envelope__number">{letter.number}</span>
                <strong>{letter.title}</strong>
                <small>{letter.subtitle} <span>↗</span></small>
              </span>
            </button>
          ))}
        </div>

        <div className="letters-footer">
          <span>open slowly</span>
          <div className="letters-footer__line" />
          <span>read with your whole heart</span>
        </div>
      </div>
    </section>
  );
}

function ScrollVideoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const syncVideoToScroll = () => {
      const currentSection = sectionRef.current;
      const currentVideo = videoRef.current;
      if (!currentSection || !currentVideo) return;

      const rect = currentSection.getBoundingClientRect();
      const scrollDistance = Math.max(1, currentSection.offsetHeight - window.innerHeight);
      const nextProgress = Math.min(1, Math.max(0, -rect.top / scrollDistance));

      setProgress(nextProgress);

      if (
        !reducedMotion &&
        Number.isFinite(currentVideo.duration) &&
        currentVideo.duration > 0 &&
        currentVideo.readyState >= 1
      ) {
        const nextTime = nextProgress * currentVideo.duration;
        if (Math.abs(currentVideo.currentTime - nextTime) > 0.03) {
          currentVideo.currentTime = nextTime;
        }
      }
    };

    const requestSync = () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        syncVideoToScroll();
      });
    };

    syncVideoToScroll();
    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', requestSync);

    return () => {
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', requestSync);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <section className="video-chapter story-section" id="film" ref={sectionRef}>
      <div className="video-sticky">
        <video
          ref={videoRef}
          className="video-sticky__media"
          muted
          playsInline
          preload="metadata"
          src="/pics/8ca705c6-9e7b-4385-a806-7d85bcab89ca.mp4"
          onLoadedMetadata={() => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && videoRef.current) {
              videoRef.current.currentTime = 0;
            }
          }}
        />
        <div className="video-sticky__veil" aria-hidden="true" />
        <div className="video-sticky__grain" aria-hidden="true" />
        <div className="page-shell video-sticky__content">
          <div className="video-copy">
            <p className="eyebrow eyebrow--light">chapter three · press play with your eyes</p>
            <h2>A little<br /><em>moment</em><br />in motion.</h2>
            <p>
              Scroll gently. Let this one move at its own pace.
            </p>
          </div>
          <div className="video-copy__side">
            <span className="video-copy__number">03</span>
            <span className="video-copy__caption">forward / backward<br />with you</span>
          </div>
          <div className="video-progress" aria-hidden="true">
            <span className="video-progress__label">memory reel</span>
            <span className="video-progress__track">
              <span style={{ transform: `scaleX(${progress})` }} />
            </span>
            <span className="video-progress__value">{Math.round(progress * 100)}%</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function InvitationSection() {
  const [accepted, setAccepted] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [noMoving, setNoMoving] = useState(false);
  const [noGone, setNoGone] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 72, y: 50 });

  const moveNoButton = () => {
    const nextClickCount = noClickCount + 1;
    setNoMoving(true);

    window.setTimeout(() => {
      setNoClickCount(nextClickCount);
      if (nextClickCount >= 5) {
        setNoGone(true);
      } else {
        setNoPosition({
          x: 18 + Math.random() * 64,
          y: 25 + Math.random() * 50,
        });
      }
      setNoMoving(false);
    }, 360);
  };

  const noScale = Math.max(0.48, 1 - noClickCount * 0.12);
  const noButtonStyle =
    noClickCount > 0
      ? ({
          left: `${noPosition.x}%`,
          top: `${noPosition.y}%`,
          '--button-scale': noScale,
        } as CSSProperties)
      : undefined;

  return (
    <section className={`invitation-section story-section ${accepted ? 'is-accepted' : ''}`} id="question">
      <div className="invitation-section__glow invitation-section__glow--one" aria-hidden="true" />
      <div className="invitation-section__glow invitation-section__glow--two" aria-hidden="true" />
      <div className="invitation-hearts" aria-hidden="true">
        <span>♡</span>
        <span>✦</span>
        <span>♡</span>
        <span>✦</span>
        <span>♡</span>
      </div>

      <div className="page-shell invitation-section__inner">
        <div className="invitation-section__topline">
          <span>chapter four · the question</span>
          <span>20 / 12 / 2026</span>
        </div>

        {!accepted ? (
          <div className="question-card">
            <div className="question-card__ornament" aria-hidden="true">
              <span>♡</span>
              <span>♡</span>
              <span>♡</span>
            </div>
            <p className="eyebrow">the part where I ask</p>
            <h2>Will you be<br /><em>my date?</em></h2>
            <p className="question-card__date">Sunday · December 20, 2026</p>
            <p className="question-card__copy">
              I promise good conversation, something sweet, and a day worth
              remembering. So… what do you say?
            </p>

            <div className="decision-stage">
              <button className="yes-button" type="button" onClick={() => setAccepted(true)}>
                <span>Yes, absolutely</span>
                <HeartIcon filled />
              </button>
              {!noGone && (
                <button
                  className={`no-button ${noClickCount > 0 ? 'no-button--fleeing' : ''} ${noMoving ? 'is-moving' : ''}`}
                  style={noButtonStyle}
                  type="button"
                  onClick={moveNoButton}
                >
                  <span>No, not yet</span>
                </button>
              )}
            </div>
            <p className="decision-hint" aria-live="polite">
              {noGone
                ? 'That option has gone shy. ♡'
                : noClickCount > 0
                  ? `That button is getting smaller… (${5 - noClickCount} tries left)`
                  : 'There is really only one right answer.'}
            </p>
          </div>
        ) : (
          <div className="answer-card">
            <div className="answer-card__sparkle" aria-hidden="true">✦</div>
            <div className="answer-card__heart">
              <HeartIcon filled />
            </div>
            <p className="eyebrow">chapter five · our yes</p>
            <h2>It&apos;s a<br /><em>date.</em></h2>
            <p className="answer-card__copy">
              December 20 is officially ours. I cannot wait to spend it with you.
            </p>
            <div className="answer-card__date">
              <span>save the date</span>
              <strong>20.12.26</strong>
            </div>
            <div className="answer-card__confetti" aria-hidden="true">
              {Array.from({ length: 18 }, (_, index) => (
                <span
                  key={index}
                  style={
                    {
                      '--angle': `${index * 25}deg`,
                      '--x': `${(index - 9) * 27}px`,
                      '--y': `${((index % 5) - 2) * 43}px`,
                    } as CSSProperties
                  }
                >
                  {index % 3 === 0 ? '♡' : index % 3 === 1 ? '✦' : '·'}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="invitation-section__footer">
          <HeartIcon />
          <span>made for you, with all my heart</span>
          <HeartIcon />
        </div>
      </div>
    </section>
  );
}

function PhotoLightbox({
  photo,
  onClose,
}: {
  photo: Photo | null;
  onClose: () => void;
}) {
  if (!photo) return null;

  return (
    <div className="lightbox" role="presentation" onClick={onClose}>
      <div
        className="lightbox__dialog"
        role="dialog"
        aria-modal="true"
        aria-label={photo.label}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close photo">
          <span>close</span>
          <span>×</span>
        </button>
        <img src={photo.src} alt={photo.alt} />
        <p>{photo.label}</p>
      </div>
    </div>
  );
}

function LetterDialog({
  letter,
  onClose,
}: {
  letter: Letter | null;
  onClose: () => void;
}) {
  if (!letter) return null;

  return (
    <div className="letter-modal" role="presentation" onClick={onClose}>
      <article
        className="letter-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="letter-dialog-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="letter-dialog__top">
          <span>private correspondence · {letter.number}</span>
          <button className="modal-close modal-close--dark" type="button" onClick={onClose}>
            <span>close</span>
            <span>×</span>
          </button>
        </div>
        <div className="letter-dialog__seal">
          <HeartIcon filled />
        </div>
        <p className="eyebrow" id="letter-dialog-title">{letter.subtitle}</p>
        <h2>{letter.title}</h2>
        <div className="letter-dialog__rule" />
        <div className="letter-dialog__body">
          {letter.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <footer className="letter-dialog__footer">
          <span>placeholder for your words</span>
          <span>♡</span>
        </footer>
      </article>
    </div>
  );
}

function App() {
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);

  useEffect(() => {
    if (!unlocked) return undefined;

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry?.target.id) setActiveSection(visibleEntry.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0.1, 0.25, 0.5, 0.75] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [unlocked]);

  useEffect(() => {
    const hasModal = selectedPhoto !== null || selectedLetter !== null;
    if (!hasModal) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPhoto(null);
        setSelectedLetter(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhoto, selectedLetter]);

  const handlePasswordSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== PASSWORD) {
      setPasswordError(true);
      setPassword('');
      return;
    }

    setPasswordError(false);
    setUnlocking(true);
    window.setTimeout(() => {
      setUnlocked(true);
      setUnlocking(false);
      window.scrollTo(0, 0);
    }, 1250);
  };

  if (!unlocked) {
    return (
      <PasswordGate
        error={passwordError}
        onSubmit={handlePasswordSubmit}
        password={password}
        setPassword={(value) => {
          setPassword(value);
          setPasswordError(false);
        }}
        setShowPassword={setShowPassword}
        showPassword={showPassword}
        unlocking={unlocking}
      />
    );
  }

  return (
    <div className="app-shell">
      <SiteNavigation activeSection={activeSection} />
      <main>
        <HeroSection />
        <MemoriesSection onPhotoOpen={setSelectedPhoto} />
        <LettersSection onLetterOpen={setSelectedLetter} />
        <ScrollVideoSection />
        <InvitationSection />
      </main>
      <PhotoLightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      <LetterDialog letter={selectedLetter} onClose={() => setSelectedLetter(null)} />
    </div>
  );
}

export default App;
