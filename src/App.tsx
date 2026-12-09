import {
  type CSSProperties,
  type FormEvent,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from 'react';

const PASSWORD = '07230201';

type MusicTrack = {
  src: string;
  title: string;
  artist: string;
};

const musicTracks: MusicTrack[] = [
  {
    src: '/audio/love-is-a-stillness.mp3',
    title: 'Love Is a Stillness',
    artist: 'Sam Smith',
  },
  {
    src: '/audio/pastlife.mp3',
    title: 'Pastlife',
    artist: 'for Rose',
  },
];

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
    subtitle: 'for my unkabogabol lady',
    body: [
      `Hi, my may unkabogabol lady!`,
      `First of all, I hope you're smiling right now, kahit konti lang. I just want to remind you how much I love your smile and how much I love seeing you happy. I don't know if you realize it, but your smile is one of my favorite things in this world. I love your positivity, the way you see things, and even the little things you do that make you who you are.`,
      `I want you to know that I love you exactly the way you are. Even on days when you find yourself getting annoyed at everyone, when people mistreat you, when things don't go your way, or when you're having those moments of panic, I still love you. I love how you handle things, even when I know it's not always easy. You don't have to pretend to be okay all the time just to make things look fine.`,
      `And please, don't ever think that you have to change yourself just to be loved. You don't need to be the happiest person in the room, the most understanding person, or someone who always has the right words to say. You are allowed to have bad days, to get annoyed, to feel tired, and to be imperfect. I love you beyond those things.`,
      `I also want you to remember that you don't have to carry everything by yourself. If the world becomes too heavy, you can share some of that weight with me. HAHAHA. Sa lahat ng problema mo sa buhay, hindi pwedeng ikaw lamang ang lumalaban kung pwede namang mag-share. I'm always willing to listen, even if all you need is someone who will sit beside you without saying anything.`,
      `And if today isn't a good day, I hope this letter reminds you that there is someone who genuinely wants to see you smile again. Someone who is proud of you, appreciates you, and chooses you even on your not-so-good days.`,
      `So smile for me, okay? Not because you have to, but because I hope you find even the smallest reason to be happy today.`,
      `I love you, my lady. Always remember that.`,
    ],
  },
  {
    id: 'two',
    number: '02',
    title: 'Open when the day feels long',
    subtitle: 'no pressure, no rush',
    body: [
      `Hello, Rose!`,
      `How was your day? Was it exhausting? Did something happen? Or maybe it's just one of those days when you don't feel like talking to anyone? Whatever it is, I hope you're giving yourself enough time to breathe.`,
      `I know there are times when your choice is not to talk to anyone because you simply don't have the mood or energy to entertain conversations. And that's completely okay. You don't have to force yourself to reply, explain everything, or pretend that you're in the mood when you're not. It's your life, your time, and your feelings. I respect that.`,
      `But I want you to know something: even when you don't talk to me, I'm still here. Kahit hindi mo ako kausapin, naghihintay lang ako. Not because I'm expecting you to reply immediately, but because I want you to know that you have someone who will still be around when you're ready.`,
      `I understand that everything comes with a reason, and I know that sometimes you just need your own space to figure things out. I won't force you to share everything with me. But please, don't ever feel like you have to handle everything alone. You can always come to me, whether you want to talk, cry, rant, laugh, or just have someone accompany you.`,
      `And whenever you feel like going outside, remember that you always have someone willing to go with you. Kung wala kang makakasama, I'm ready para ihain ang buo kong kamay at balikat HAHAHA. Kahit simpleng gala lang, kain sa labas, tambay, or random lakad, I'm always up for it as long as I get to spend time with you.`,
      `I know not every day will be easy. There will be days when people disappoint you, when everything feels overwhelming, and when you just want the day to end. But I hope you never forget that you don't have to face every difficult moment alone.`,
      `If the day feels too long, take a rest. If everything feels too much, pause. You don't have to figure everything out today. One step at a time, okay?`,
      `And if you ever need someone, you know where to find me.`,
      `I'm here, love, este Rose. No pressure, no rush. Just me, waiting for you whenever you're ready.`,
    ],
  },
  {
    id: 'three',
    number: '03',
    title: 'Open when you wonder',
    subtitle: 'the answer is still you',
    body: [
      `Hi, Rose!`,
      `I don't know what you're wondering about right now. Maybe you're wondering how much I love you, why I chose you, what makes you special to me, or maybe you're simply thinking about how we ended up here. So let me take this opportunity to remind you.`,
      `I love you. And I love the way you are.`,
      `I love how you trust me, especially whenever you're outside and something makes you uncomfortable. I appreciate how you choose to message me when you feel unsafe or when something doesn't feel right. It means a lot to me that you trust me enough to share those moments. I hope you know that I'll always take that seriously. Your safety and comfort matter to me.`,
      `I also love that even with our misunderstandings, we still have something worth holding on to. We may not always understand each other, and there may be times when we don't see things the same way, but those things don't change how much I appreciate having you in my life.`,
      `Sometimes I look back at how we met, and I can't help but smile. We didn't meet through some online platform or dating application. We met at school, through random encounters, random sites, and unexpected moments. Sa tindahan, sa canteen, sa hagdan, and almost everywhere. It's funny how destiny works sometimes. You don't really know when or where you'll meet someone who will eventually become this important to you.`,
      `And I'm genuinely happy that we developed something like this. Something I can be proud of, even just by myself. You somehow added confidence to me because I realized that I could actually meet someone like you. Someone who is more than I could have asked for. Someone I genuinely appreciate, admire, and want to keep knowing even more.`,
      `I want you to know that I don't just love you when things are going well. I love you when you're happy, when you're annoyed, when you're quiet, when you're overwhelmed, and even when you don't know what you're feeling. You don't have to be a perfect version of yourself for me to keep choosing you.`,
      `And if there's one thing I want you to remember, it's this:`,
      `Kung hindi man maging okay ang isang araw sa'yo, tandaan mong maraming tao ang kayang ituring kang mundo nila. At isa ako roon.`,
      `I want to be someone you can lean on whenever things don't go your way. Someone you can run to without being afraid of being judged. Someone who will listen even when your stories don't make sense, someone who will accompany you even when there's no particular destination, and someone who will remind you that you're never alone.`,
      `I don't know what the future holds for us, but I know that I'm grateful for every random encounter, every conversation, every laugh, every misunderstanding we get through, and every little memory we're creating.`,
      `Thank you for trusting me. Thank you for letting me be part of your life. And thank you for being you.`,
      `If you ever wonder whether you're loved, I hope you remember this letter.`,
      `I love you, not just for the good things you bring into my life, but for the person you are. And I hope I get to keep reminding you of that, again and again.`,
      `Labet, my unkabogabol lady. ❤️`,
    ],
  },
];

type Favorite = {
  kicker: string;
  title: string;
  note: string;
  illustration: 'sun' | 'ice-cream' | 'places' | 'rides' | 'snacks' | 'tea';
  className: string;
};

const favorites: Favorite[] = [
  {
    kicker: 'favorite color',
    title: 'sunny yellow',
    note: 'a little bit of sunshine, just like you',
    illustration: 'sun',
    className: 'favorite-card--yellow',
  },
  {
    kicker: 'favorite ice cream',
    title: 'avocado / cookies & cream',
    note: 'two perfect kinds of sweet',
    illustration: 'ice-cream',
    className: 'favorite-card--ice-cream',
  },
  {
    kicker: 'favorite places',
    title: 'picnics + buildings',
    note: 'soft blankets and tall city stories',
    illustration: 'places',
    className: 'favorite-card--places',
  },
  {
    kicker: 'favorite rides',
    title: 'pastel Jimny / Raptor',
    note: 'tiny adventure or big adventure',
    illustration: 'rides',
    className: 'favorite-card--rides',
  },
  {
    kicker: 'favorite merienda',
    title: 'shawarma / quesadilla',
    note: 'the answer is always something delicious',
    illustration: 'snacks',
    className: 'favorite-card--snacks',
  },
  {
    kicker: 'favorite milk tea',
    title: 'wintermelon',
    note: 'one sweet little sip at a time',
    illustration: 'tea',
    className: 'favorite-card--tea',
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

function FavoriteIllustration({
  type,
  title,
}: {
  type: Favorite['illustration'];
  title: string;
}) {
  return (
    <svg
      aria-label={title}
      className={`favorite-illustration favorite-illustration--${type}`}
      role="img"
      viewBox="0 0 100 100"
    >
      {type === 'sun' && (
        <>
          <circle cx="50" cy="49" r="19" fill="currentColor" opacity="0.9" />
          <path
            d="M50 12v13M50 73v13M13 49h13M74 49h13M24 23l9 9M67 66l9 9M76 23l-9 9M33 66l-9 9"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="5"
          />
          <circle cx="44" cy="44" r="2.2" fill="var(--cream)" />
          <path d="M42 55c5 4 11 4 16-1" fill="none" stroke="var(--cream)" strokeLinecap="round" strokeWidth="2.5" />
        </>
      )}
      {type === 'ice-cream' && (
        <>
          <path d="m37 57 13 31 13-31Z" fill="var(--sun-deep)" opacity="0.9" />
          <path d="M39 64h22M43 74h13" fill="none" stroke="var(--cream)" strokeWidth="2" opacity="0.7" />
          <circle cx="41" cy="48" r="15" fill="var(--avocado)" />
          <circle cx="59" cy="48" r="15" fill="var(--cookie)" />
          <circle cx="36" cy="44" r="2" fill="var(--cream)" opacity="0.75" />
          <circle cx="63" cy="44" r="2" fill="var(--sun-deep)" opacity="0.6" />
          <circle cx="56" cy="53" r="1.8" fill="var(--sun-deep)" opacity="0.6" />
        </>
      )}
      {type === 'places' && (
        <>
          <path d="M12 76h76" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" opacity="0.55" />
          <path d="M16 76V47h14v29M31 76V33h13v43M45 76V53h12v23M58 76V23h13v53M71 76V42h13v34" fill="currentColor" opacity="0.74" />
          <path d="M22 87h56L67 71H34Z" fill="var(--peach)" opacity="0.95" />
          <path d="M25 84h50M31 78l38 9M69 78 31 88" fill="none" stroke="currentColor" strokeWidth="1.8" opacity="0.6" />
          <path d="M17 34c9-9 18-9 27 0M58 15c8-7 16-7 25 0" fill="none" stroke="var(--peach)" strokeLinecap="round" strokeWidth="2.5" />
        </>
      )}
      {type === 'rides' && (
        <>
          <path d="M18 61h64l-5-17a7 7 0 0 0-7-5H35a8 8 0 0 0-7 5Z" fill="var(--peach)" />
          <path d="M32 42h34l5 12H26Z" fill="var(--cream)" opacity="0.8" />
          <path d="M14 59h72v13H14Z" fill="currentColor" opacity="0.86" />
          <circle cx="28" cy="73" r="8" fill="var(--plum)" />
          <circle cx="72" cy="73" r="8" fill="var(--plum)" />
          <circle cx="28" cy="73" r="3" fill="var(--sun)" />
          <circle cx="72" cy="73" r="3" fill="var(--sun)" />
          <path d="M18 62h9M73 62h9" stroke="var(--sun)" strokeLinecap="round" strokeWidth="3" />
          <path d="M41 47h15" stroke="var(--plum)" strokeLinecap="round" strokeWidth="2" opacity="0.45" />
        </>
      )}
      {type === 'snacks' && (
        <>
          <path d="m17 65 40-28 25 20-40 28Z" fill="var(--sun)" />
          <path d="m20 65 38-25 20 16-38 25Z" fill="var(--peach)" opacity="0.7" />
          <path d="M59 42c8 5 15 10 21 17" fill="none" stroke="var(--wine)" strokeLinecap="round" strokeWidth="3" opacity="0.55" />
          <path d="M18 35c15 2 28 8 38 18l-14 11c-8-9-16-15-28-17Z" fill="var(--cream)" />
          <path d="M20 40c12 2 20 7 29 14M26 35l-8 21M35 39l-8 21" fill="none" stroke="var(--wine)" strokeWidth="2" opacity="0.45" />
          <circle cx="68" cy="31" r="4" fill="var(--avocado)" />
        </>
      )}
      {type === 'tea' && (
        <>
          <path d="M37 17h29l-5 70H42Z" fill="var(--peach)" opacity="0.92" />
          <path d="M36 27h31v7H36Z" fill="var(--cream)" opacity="0.9" />
          <path d="m55 27 8-17" fill="none" stroke="var(--wine)" strokeLinecap="round" strokeWidth="3" />
          <path d="M32 37h39" stroke="var(--mint)" strokeWidth="3" />
          <circle cx="45" cy="75" r="3" fill="var(--wine)" opacity="0.65" />
          <circle cx="55" cy="79" r="3" fill="var(--wine)" opacity="0.65" />
          <circle cx="62" cy="70" r="3" fill="var(--wine)" opacity="0.65" />
          <path d="M42 17c4-5 14-5 20 0" fill="none" stroke="var(--cream)" strokeLinecap="round" strokeWidth="2" opacity="0.8" />
        </>
      )}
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

function MusicPlayer({
  audioRef,
  available,
  playing,
  unlocked,
  muted,
  onAvailableChange,
  onPlayingChange,
  onMutedChange,
}: {
  audioRef: RefObject<HTMLAudioElement | null>;
  available: boolean;
  playing: boolean;
  unlocked: boolean;
  muted: boolean;
  onAvailableChange: (available: boolean) => void;
  onPlayingChange: (playing: boolean) => void;
  onMutedChange: (muted: boolean) => void;
}) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [resumeAfterTrackChange, setResumeAfterTrackChange] = useState(false);
  const currentTrack = musicTracks[trackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !resumeAfterTrackChange) return undefined;

    let resumed = false;
    const resume = () => {
      if (resumed) return;
      resumed = true;
      audio.currentTime = 0;
      void audio.play().catch(() => onPlayingChange(false));
      setResumeAfterTrackChange(false);
    };

    audio.addEventListener('canplay', resume, { once: true });
    audio.load();
    if (audio.readyState >= 2) resume();
    return () => audio.removeEventListener('canplay', resume);
  }, [audioRef, onPlayingChange, resumeAfterTrackChange, trackIndex]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio || !available) return;

    if (audio.paused) {
      void audio.play().catch(() => onPlayingChange(false));
    } else {
      audio.pause();
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    onMutedChange(nextMuted);
  };

  const handleTrackEnded = () => {
    setTrackIndex((currentIndex) => (currentIndex + 1) % musicTracks.length);
    setResumeAfterTrackChange(true);
  };

  return (
    <>
      <audio
        ref={audioRef}
        preload="auto"
        src={currentTrack.src}
        onCanPlay={() => onAvailableChange(true)}
        onEnded={handleTrackEnded}
        onError={() => {
          onAvailableChange(false);
          onPlayingChange(false);
        }}
        onPause={() => onPlayingChange(false)}
        onPlay={() => onPlayingChange(true)}
      />
      {unlocked && (
        <div className={`music-player ${available ? '' : 'music-player--missing'} ${playing ? 'is-playing' : ''}`}>
          <span className="music-player__vinyl" aria-hidden="true">
            <span />
          </span>
          <div className="music-player__copy">
            <span className="music-player__eyebrow">
              {available ? 'now playing' : 'music waiting'}
            </span>
            <strong>{available ? currentTrack.title : 'add the song files'}</strong>
            <small>
              {available
                ? `${currentTrack.artist} · track ${trackIndex + 1} of ${musicTracks.length}`
                : 'public/audio/love-is-a-stillness.mp3 + pastlife.mp3'}
            </small>
          </div>
          {available ? (
            <>
              <button
                className="music-player__button"
                type="button"
                onClick={togglePlayback}
                aria-label={playing ? 'Pause music' : 'Play music'}
              >
                {playing ? 'Ⅱ' : '▶'}
              </button>
              <button
                className="music-player__mute"
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute music' : 'Mute music'}
              >
                {muted ? 'unmute' : 'mute'}
              </button>
            </>
          ) : (
            <span className="music-player__missing-mark" aria-hidden="true">♡</span>
          )}
        </div>
      )}
    </>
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
          an invitation in four chapters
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

        <FavoritesRibbon />

        <div className="section-bottom-note">
          <HeartIcon />
          <span>and this is only the beginning</span>
          <span className="section-bottom-note__line" />
        </div>
      </div>
    </section>
  );
}

function FavoritesRibbon() {
  return (
    <div className="favorites-ribbon">
      <div className="favorites-ribbon__heading">
        <p className="eyebrow">the little details</p>
        <h3>Things that feel<br /><em>like you.</em></h3>
        <p>
          A tiny scrapbook of the things I know make your world a little brighter.
        </p>
      </div>
      <div className="favorite-cards">
        {favorites.map((favorite) => (
          <article className={`favorite-card ${favorite.className}`} key={favorite.kicker}>
            <div className="favorite-card__visual">
              <FavoriteIllustration type={favorite.illustration} title={favorite.title} />
            </div>
            <p>{favorite.kicker}</p>
            <h4>{favorite.title}</h4>
            <span>{favorite.note}</span>
          </article>
        ))}
      </div>
    </div>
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
            <h2>Can we<br /><em>gala sa December 20?</em></h2>
            <p className="question-card__date">Sunday · December 20, 2026</p>
            <p className="question-card__copy">
              Everywhere you want, everywhere we eat. I promise good
              conversation, something sweet, and a day worth remembering.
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
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [musicAvailable, setMusicAvailable] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);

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
    if (audioRef.current) {
      audioRef.current.volume = 0.34;
      void audioRef.current.play().catch(() => setMusicPlaying(false));
    }
    window.setTimeout(() => {
      setUnlocked(true);
      setUnlocking(false);
      window.scrollTo(0, 0);
    }, 1250);
  };

  const story = unlocked ? (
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
  ) : (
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

  return (
    <>
      {story}
      <MusicPlayer
        audioRef={audioRef}
        available={musicAvailable}
        muted={musicMuted}
        onAvailableChange={setMusicAvailable}
        onMutedChange={setMusicMuted}
        onPlayingChange={setMusicPlaying}
        playing={musicPlaying}
        unlocked={unlocked}
      />
    </>
  );
}

export default App;
