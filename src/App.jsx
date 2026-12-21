
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

import "./App.css";
import photo01 from "./assets/memories/mini-photo-01-outdoor.png";
import photo02 from "./assets/memories/mini-photo-02-teddy-bear.png";
import photo03 from "./assets/memories/mini-photo-03-pink-portrait.png";
import photo04 from "./assets/memories/mini-photo-04-peach-dress.png";
import photo05 from "./assets/memories/mini-photo-05-cute-pose.png";
import photo06 from "./assets/memories/mini-photo-06-pink-selfie.png";
import photo07 from "./assets/memories/mini-photo-07-pink-teddy.png";
import photo08 from "./assets/memories/mini-photo-08-burgundy-bike.png";
import photo09 from "./assets/memories/mini-photo-09-doll-cuddle.png";
import photo10 from "./assets/memories/mini-photo-10-peach-gown.png";
import photo11 from "./assets/memories/mini-photo-11-peach-floral-closeup.png";
import photo12 from "./assets/memories/mini-photo-12-traditional-red.png";
import photo13 from "./assets/memories/mini-photo-13-burgundy-candid.png";
import photo14 from "./assets/memories/mini-photo-14-white-hoodie.png";
import photo15 from "./assets/memories/mini-photo-15-white-pink-portrait.png";
import photo16 from "./assets/memories/mini-photo-16-burgundy-white-selfie.png";
import couple01 from "./assets/memories/our-dream-ai-couple.jpeg";
import couple02 from "./assets/memories/our-dream-ai-couple-02.jpeg";
import couple03 from "./assets/memories/our-dream-ai-couple-selfie-03.png";
import specialGift from "./assets/memories/A_Special_Gift_From_Sayan.png";

const MUSIC = {
  opening: "/music/01-opening-cinematic-romance.mp3",
  welcome: "/music/02-nazm-nazm.mp3",
  birthday: "/music/03-aaj-jonmodin-tomar.mp3",
  book: "/music/04-dibaratri-kabyo-alaap.mp3",
  jealousy: "/music/05-yakety-sax-jealousy.mp3",
  love: "/music/06-apna-bana-le.mp3",
  promise: "/music/07-sokhi-eso-promise-2027.mp3",
  celebration: "/music/17-abhi-toh-party-shuru-hui-hai.mp3",
  finalLetter: "/music/18-humko-humise-chura-lo-violin.mp3",
};



const bookPages = [
  {
    chapter: "CHAPTER 01",
    title: "A Little World of You",
    subtitle: "Some people make life more beautiful just by being themselves.",
    message:
  "Dear Mini, I may not always find the perfect words, but I notice the little things about you. Your smile, your random talks, your cute expressions and the way you make ordinary moments feel special. Sometimes I wonder how one person can bring so much happiness without even trying. I hope you never forget how wonderful you are. And whenever you look at this page, I hope it reminds you that someone genuinely loves seeing you smile.",
ending: "You make my little world a happier place. — Sayan ♡",
    photoLabel: "THE BEAUTY IN YOUR LITTLE MOMENTS",
    photoNumber: "01",
    photo: photo01,
    photoSecond: photo02,
  },
  {
    chapter: "CHAPTER 02",
    title: "The Little Things I Adore",
    subtitle: "It has always been the little things that make you, you.",
    message:
  "You know what makes you special? All those little things that make you, YOU. Your cute anger, your shy smiles, your teasing and those unexpected reactions. Sometimes I pretend to be annoyed, but honestly, I end up smiling about them later. I don't want you to change a single thing just to be perfect. I like the person you are, including all your little imperfections.",
ending: "Never stop being my favourite kind of wonderful. — Sayan ♡",
    photoLabel: "EVERY LITTLE DETAIL IS LOVABLE",
    photoNumber: "02",
    photo: photo02,
    photoSecond: photo03,
  },
  {
    chapter: "CHAPTER 03",
    title: "My Favourite Person",
    subtitle: "Not a perfect story, just one I want to keep writing.",
    message:
  "I know no story is perfect. There will be silly arguments, misunderstandings, laughter and days when we don't know what to say. But I would rather have something real than something perfect. I want us to listen, understand, laugh at our silly moments and keep making memories. There are still so many little things I hope we get to experience together.",
ending: "If I write another page, I hope you're in it. — Sayan ♡",
    photoLabel: "MY FAVOURITE KIND OF BEAUTIFUL",
    photoNumber: "03",
    photo: photo03,
    photoSecond: photo04,
  },
];


const specialReasons = [
  {
    number: "01",
    title: "Your Beautiful Smile",
    message: "Your smile has this magical way of making even an ordinary day feel special."
  },
  {
    number: "02",
    title: "Your Cute Little Anger",
    message: "Even when you get angry with me, there's something adorably Mini about it. 😂"
  },
  {
    number: "03",
    title: "The Way You Get Shy",
    message: "Those little shy moments of yours? They are honestly some of my favourites."
  },
  {
    number: "04",
    title: "Your Little Talks",
    message: "I love listening to your stories, random thoughts and all the little things you share."
  },
  {
    number: "05",
    title: "Your Jealous Side",
    message: "Sometimes your little jealous reactions make me smile. Don't worry, you're my favourite. ❤️"
  },
  {
    number: "06",
    title: "Your Teasing Nature",
    message: "You know exactly how to tease me and make me laugh, even when I pretend to be annoyed."
  },
  {
    number: "07",
    title: "Our Silly Arguments",
    message: "From silly disagreements to random laughter, even our little moments become memories."
  },
  {
    number: "08",
    title: "Your Unique Personality",
    message: "You don't have to be like anyone else. The way you are is what makes you special."
  },
  {
    number: "09",
    title: "The Memories We Make",
    message: "Every little conversation, every laugh and every shared moment means something to me."
  },
  {
    number: "10",
    title: "Simply Because You're You",
    message: "I don't need a thousand reasons. Being yourself is already more than enough."
  }
];
const miniGallery = [
  { photo: photo01, caption: "That Beautiful Smile ♡" },
  { photo: photo02, caption: "A Little Teddy Moment" },
  { photo: photo03, caption: "Pretty in Pink" },
  { photo: photo04, caption: "My Pretty Girl" },
  { photo: photo05, caption: "Cutest Little Pose" },
  { photo: photo06, caption: "A Smile to Remember" },
  { photo: photo07, caption: "Teddy Bear Cuddles" },
  { photo: photo08, caption: "A Beautiful Moment" },
  { photo: photo09, caption: "Little Doll Energy" },
  { photo: photo10, caption: "Elegance in Every Frame" },
  { photo: photo11, caption: "Simply Gorgeous" },
  { photo: photo12, caption: "Traditional Beauty" },
  { photo: photo13, caption: "My Favourite Candid" },
  { photo: photo14, caption: "Cute and Comfy" },
  { photo: photo15, caption: "Pretty Little Memories" },
  { photo: photo16, caption: "One More Favourite ♡" },
];

const coupleMemories = [
  {
    photo: couple01,
    date: "A DREAM WE IMAGINED",
    title: "A Little World of Us",
    message:
      "Sometimes I imagine all the beautiful little moments we could create together. Simple conversations, silly laughter and a thousand memories."
  },
  {
    photo: couple02,
    date: "A BEAUTIFUL LITTLE DREAM",
    title: "Side by Side",
    message:
      "I don't need every moment to be extraordinary. Even an ordinary day feels special when we share it."
  },
  {
    photo: couple03,
    date: "ONE MORE MEMORY",
    title: "Our Favourite Kind of Chaos",
    message:
      "A little teasing, a little laughter, some silly arguments and lots of smiles. That's the kind of story I would love to keep writing."
  }
];

function App() {
  const audioRef = useRef(null);
const currentTrackRef = useRef("");
const musicTracks = {
  intro: "/music/01-opening-cinematic-romance.mp3",
  opening: "/music/02-nazm-nazm.mp3",
  birthday: "/music/03-aaj-jonmodin-tomar.mp3",
  book: "/music/04-dibaratrir-kabyo-alaap.mp3",
  "jealousy-test": "/music/05-yakety-sax-jealousy.mp3",
  "love-game": "/music/06-apna-bana-le.mp3",
  reasons: "/music/06-apna-bana-le.mp3",
  promise: "/music/07-sokhi-eso-promise-2027.mp3",
  "birthday-final": "/music/17-abhi-toh-party-shuru-hui-hai.mp3",
  "final-letter": "/music/18-humko-humise-chura-lo-violin.mp3",
};

const playMusic = async (track) => {
  const audio = audioRef.current;

  if (!audio || !track) return;

  // Same song হলে restart করবে না
  if (currentTrackRef.current === track) {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.log("Music playback blocked:", error);
      }
    }
    return;
  }

  currentTrackRef.current = track;

  audio.pause();
  audio.src = track;
  audio.currentTime = 0;
  audio.volume = 0.65;

  try {
    await audio.play();
  } catch (error) {
    console.log("Music playback blocked:", error);
  }
};



  const [showCinematicIntro, setShowCinematicIntro] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("opening");

  useEffect(() => {
  if (showCinematicIntro) return;

  const track =
    currentPage === "opening"
      ? (isOpen ? musicTracks.opening : musicTracks.intro)
      : musicTracks[currentPage];

  if (track) playMusic(track);
}, [currentPage, showCinematicIntro, isOpen]);

  const [candlesBlown, setCandlesBlown] = useState(false);
  const [bookIndex, setBookIndex] = useState(0);
  const [loveAccepted, setLoveAccepted] = useState(false);
  const [jealousyAnswer, setJealousyAnswer] = useState("");
  const [jealousyQuestionIndex, setJealousyQuestionIndex] = useState(0);
const [jealousyRevealed, setJealousyRevealed] = useState(false);
const [noAttempts, setNoAttempts] = useState(0);
const [yesAttempts, setYesAttempts] = useState(0);
const [showFinalYes, setShowFinalYes] = useState(false);
const [revealedReasons, setRevealedReasons] = useState(0);
const [selectedPhoto, setSelectedPhoto] = useState(null);
const [promiseAccepted, setPromiseAccepted] = useState(false);
const [finalCandlesBlown, setFinalCandlesBlown] = useState(false);
const [giftRevealed, setGiftRevealed] = useState(false);
const [letterOpened, setLetterOpened] = useState(false);
useEffect(() => {
  if (currentPage !== "love-game" || loveAccepted) {
    setShowFinalYes(false);
    return;
  }

  const timer = setTimeout(() => {
    setShowFinalYes(true);
  }, 20000);

  return () => clearTimeout(timer);
}, [currentPage, loveAccepted]);

  const startBirthday = () => {
    setCurrentPage("birthday");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToBook = () => {
    setCurrentPage("book");
    setBookIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToLoveGame = () => {
  setCurrentPage("love-game");
  window.scrollTo({ top: 0, behavior: "smooth" });
};


const goToJealousy = () => {
  setCurrentPage("jealousy-test");
  setJealousyAnswer("");
  setJealousyRevealed(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const goToReasons = () => {
  setCurrentPage("reasons");
  setRevealedReasons(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const goToGallery = () => {
  setCurrentPage("gallery");
  setSelectedPhoto(null);
  window.scrollTo({ top: 0, behavior: "smooth" });
};


const goToMemories = () => {
  setCurrentPage("memories");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const goToPromise = () => {
  setCurrentPage("promise");
  setPromiseAccepted(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

  const changeBookPage = (direction) => {
    setBookIndex((old) =>
      Math.max(0, Math.min(bookPages.length - 1, old + direction))
    );
  };

  const activeBook = bookPages[bookIndex];

  const jealousyQuestions = [
  {
    question: "If Sayan says another girl is pretty, what will you do?",
    options: [
      "I don't care 😌",
      "WHO IS SHE? 👀",
      "Say that again... 😤",
      "Look at him silently 😏",
    ],
    reactions: [
      "So cool, Mini! But are you really that unbothered? 🤭",
      "Detective Mini is officially ON DUTY! 😂",
      "Okay okay! You're the prettiest, happy now? ❤️",
      "That silent look is more dangerous than words! 🙈",
    ],
  },
  {
    question: "What if Sayan intentionally tries to make you jealous?",
    options: [
      "I'll ignore him 😎",
      "I'll become jealous too 😤",
      "I'll ask 100 questions 😂",
      "I'll give him the silent treatment 🙃",
    ],
    reactions: [
      "Ignoring him? Let's see how long that lasts! 😂",
      "Double jealousy unlocked! What a dangerous combo! 🤣",
      "Poor Sayan, the interrogation has begun! 👀",
      "Silence speaks louder than words, Mini! 🤭",
    ],
  },
  {
    question: "Sayan hasn't replied for hours. What's your reaction?",
    options: [
      "Maybe he's busy ❤️",
      "Where are youuu? 👀",
      "I'll send another 10 messages 😂",
      "Fine, I won't text either 😏",
    ],
    reactions: [
      "Aww, such a caring answer! ❤️",
      "Location investigation starts now! 😂",
      "10 messages? His phone is about to explode! 🤣",
      "The silent competition begins! 😭",
    ],
  },
  {
    question: "What if Sayan talks a little too much with someone else?",
    options: [
      "I'm totally fine 😌",
      "I'll keep an eye on him 👀",
      "I'll interrupt their conversation 😂",
      "I'll ask him about it later 😤",
    ],
    reactions: [
      "Very confident, Mini! We believe you... maybe! 🤭",
      "Mini CCTV has been activated! 😂",
      "Conversation cancelled by Mini! 🤣",
      "A serious discussion is waiting for Sayan! 😅",
    ],
  },
  {
    question: "When Sayan teases you and makes you blush, what do you do?",
    options: [
      "I'll smile secretly 🙈",
      "Stop teasing me! 😤",
      "I'll tease him back 😏",
      "I'll pretend I heard nothing 😂",
    ],
    reactions: [
      "That little smile gives everything away! ❤️",
      "Cute anger detected! 😂",
      "Oh! Now Sayan is in trouble! 🤣",
      "Nice try, Mini. We know you heard everything! 🤭",
    ],
  },
  {
    question: 'Sayan suddenly says, "Today someone looked very beautiful!"',
    options: [
      "Who? Tell me everything! 👀",
      "Oh really? 😏",
      "Don't test my patience! 😤",
      "I'm the most beautiful, obviously! 💅",
    ],
    reactions: [
      "The investigation must continue! 😂",
      "That suspicious smile says it all! 🤭",
      "Sayan, consider yourself warned! 🤣",
      "CONFIDENCE LEVEL: QUEEN! 👑❤️",
    ],
  },
];

  return (
    <main className={`opening-page ${showCinematicIntro ? "cinematic-locked" : ""} ${currentPage === "opening" ? "opening-landing-active" : ""}`}>
      <audio ref={audioRef} loop preload="auto" />
      {showCinematicIntro && (
        <motion.div
          className="cinematic-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="cinematic-letterbox cinematic-letterbox-top" />
          <div className="cinematic-letterbox cinematic-letterbox-bottom" />
          
<div className="cinematic-grain" />
<div className="cinematic-orb cinematic-orb-one" />
<div className="cinematic-orb cinematic-orb-two" />

{/* Romantic cinematic decorations */}
<div className="cinematic-blossom" aria-hidden="true" />
<div className="cinematic-fairy-lights" aria-hidden="true" />

<div className="cinematic-polaroids" aria-hidden="true">
  <div className="polaroid-back">
    <img src={photo03} alt="" />
  </div>

  <div className="polaroid-front">
    <img src={photo01} alt="" />
  </div>
</div>

<div className="cinematic-love-book" aria-hidden="true">
  <span className="cinematic-book-flower">✿</span>
  <span className="cinematic-book-pen">✒</span>
</div>
<div className="cinematic-petals" aria-hidden="true" />

<div className="cinematic-content">

            <span className="cinematic-overline">A PERSONAL CINEMATIC EXPERIENCE</span>
            <div className="cinematic-heart">♡</div>
            <p className="cinematic-presents">A STORY MADE WITH LOVE</p>
            <h1>Our <em>Forever</em> Story</h1>
            <div className="cinematic-rule"><span>✦</span></div>
            <p className="cinematic-starring">STARRING</p>
            <h2>Debomita Sanyal <span>“Mini”</span></h2>
            <p className="cinematic-credit">CREATED WITH LOVE BY SAYAN</p>
            <button
  className="cinematic-play-button"
  onClick={() => {
    playMusic(musicTracks.intro);
    setShowCinematicIntro(false);
  }}
>
              <span className="cinematic-play-icon">▶</span> BEGIN OUR STORY
            </button>
            <p className="cinematic-date">25 · 12 · 2026</p>
          </div>
          <div className="cinematic-bottom-note">PLEASE ENJOY THIS LITTLE FILM WITH YOUR HEART</div>
        </motion.div>
      )}

      
{currentPage === "opening" && (
  <section className="opening-content luxury-opening">

    {/* Luxury vintage frame */}
<div className="vintage-frame" aria-hidden="true">
  <span className="frame-corner top-left">❧</span>
  <span className="frame-corner top-right">❧</span>
  <span className="frame-corner bottom-left">❧</span>
  <span className="frame-corner bottom-right">❧</span>
</div>

{/* Decorative postal stamp */}
<div className="love-postage" aria-hidden="true">
  <div className="postage-waves">〰 〰 〰</div>
  <div className="postage-stamp">♥</div>
</div>

{/* Satin ribbon decorations */}
<div className="satin-ribbon ribbon-left" aria-hidden="true" />
<div className="satin-ribbon ribbon-right" aria-hidden="true" />

    {/* Decorative corner flowers */}
    <div className="opening-flower flower-top-left">✿</div>
    <div className="opening-flower flower-bottom-right">✿</div>

    {/* Floating decorations */}
    <div className="opening-petal petal-one">❀</div>
    <div className="opening-petal petal-two">♡</div>
    <div className="opening-petal petal-three">❀</div>
    <div className="opening-petal petal-four">♡</div>
    <div className="opening-petal petal-five">✧</div>

    {/* Heading */}
    <div className="opening-heading">
      <div className="opening-mini-divider">
        <span>⟶</span>
        <span>♥</span>
        <span>⟵</span>
      </div>

      <span className="top-label">
        A LITTLE SOMETHING FOR YOU
      </span>

      <h1>
        Our Forever Story
        <span className="title-heart">♡</span>
      </h1>

      {!isOpen && (
        <p className="subtitle">
          A little book, a thousand feelings,
          and one very special girl.
        </p>
      )}

      <div className="opening-heart-divider">
        <span />
        ♥
        <span />
      </div>
    </div>

    {/* Main envelope */}
    <div
      className={`envelope luxury-envelope ${isOpen ? "opened" : ""}`}
      onClick={() => setIsOpen(true)}
      role="button"
      tabIndex={0}
      aria-label="Open your gift"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsOpen(true);
        }
      }}
    >
      <div className="envelope-back" />

      <div className="letter">
        <span className="letter-heart">♥</span>
        <p>To my favourite person</p>
        <h2>My Mini</h2>
        <span className="letter-line">
          With all my love ♡
        </span>
      </div>

      <div className="envelope-front" />
      <div className="envelope-flap" />

      {!isOpen && (
        <>
          <div className="envelope-string" />
          <div className="wax-seal">♡</div>
          <div className="envelope-tag">For You ♡</div>
          <div className="envelope-flower">✿</div>
        </>
      )}
    </div>

  

    {/* CTA */}
    {!isOpen ? (
      <button
        className="open-button luxury-open-button"
        onClick={() => setIsOpen(true)}
      >
        OPEN YOUR GIFT <span>♡</span>
      </button>
    ) : (
      <div className="welcome-message">
        <span className="welcome-small">
          HELLO, BEAUTIFUL!
        </span>

        <h2>Hey Mini... ❤️</h2>

        <p>
          I made a little something for you.
          It's not just a birthday gift,
          it's a little collection of feelings,
          memories, silly moments and dreams.
        </p>

        <p className="welcome-ending">
          So, are you ready to turn the pages
          of our little story?
        </p>

        <button
          className="open-button luxury-open-button"
          onClick={startBirthday}
        >
          LET'S BEGIN <span>→</span>
        </button>
      </div>
    )}

    {/* Footer */}
    <div className="opening-footer">
      <div className="footer-divider">
        <span />
        <p>MADE WITH LOVE, JUST FOR YOU · 25.12.2026</p>
        <span />
      </div>

      <div className="footer-hearts">
        ♡ <span>♥</span> ♡
      </div>
    </div>

  </section>
)}


 
{currentPage === "birthday" && (
  <section className={`birthday-page ${candlesBlown ? "celebration-started" : ""}`}>
    <div className="birthday-split">

      {/* LEFT: Birthday message */}
      <div className="birthday-copy">
        <span className="birthday-eyebrow">
          BEFORE WE BEGIN OUR STORY...
        </span>

        <h1 className="birthday-heading">
          Wait, Mini!
        </h1>

        <p className="birthday-intro">
          Before our story begins, there's one little
          celebration that deserves all the love
          in the world — yours.
        </p>

        <div className="birthday-decor">
          <span>✦</span>
          <span>♡</span>
          <span>✦</span>
        </div>

        <h2 className="birthday-name">
          Happy Birthday,
          <br />
          My Mini! <span>♥</span>
        </h2>

        <p className="birthday-message">
          Today is all about you. Keep smiling,
          keep shining, and never stop being
          your wonderful self.
        </p>

        {!candlesBlown ? (
          <button
            className="open-button birthday-button"
            onClick={() => setCandlesBlown(true)}
          >
            BLOW THE CANDLES ✨
          </button>
        ) : (
          <div className="birthday-reveal">
            <h3>YAYYY! HAPPY BIRTHDAY! 🎉</h3>
            <p>
              One more wish, Mini...
              May your every little dream come true!
            </p>
            <button
              className="open-button"
              onClick={goToBook}
            >
              LET'S CELEBRATE <span>♡</span>
            </button>
          </div>
        )}

        <p className="footer-note">
          A SPECIAL DAY FOR A SPECIAL PERSON · 25.12.2026
        </p>
      </div>

      {/* RIGHT: CSS 3D Birthday Cake */}
      <div className="birthday-visual">

        <div className="cake-sparkle cake-sparkle-one">✦</div>
        <div className="cake-sparkle cake-sparkle-two">✧</div>
        <div className="cake-sparkle cake-sparkle-three">♡</div>

        <div className={`cake-area ${candlesBlown ? "cake-celebrating" : ""}`}>

          {/* Candles */}
          <div className={`cake-candles ${candlesBlown ? "candles-blown" : ""}`}>
            {[1, 2, 3].map((candle) => (
              <div className="candle" key={candle}>
                {!candlesBlown && <span className="flame" />}
                <span className="candle-wick" />
              </div>
            ))}
          </div>

          {/* Cake top tier */}
          <div className="cake-tier cake-tier-top">
            <div className="cake-top-surface">
              <span className="cake-message-top">
                Happy Birthday
              </span>
              <span className="cake-top-heart">♥</span>
            </div>
            <span className="cake-heart cake-heart-one">♥</span>
            <span className="cake-heart cake-heart-two">♥</span>
            <span className="cake-heart cake-heart-three">♥</span>
          </div>

          {/* Cake bottom tier */}
          <div className="cake-tier cake-tier-bottom">
            <span className="cake-heart cake-bottom-heart-one">♥</span>
            <span className="cake-heart cake-bottom-heart-two">♥</span>
            <span className="cake-heart cake-bottom-heart-three">♥</span>
            <span className="cake-heart cake-bottom-heart-four">♥</span>
          </div>

          <div className="cake-plate" />
        </div>

        <p className="cake-caption">
          A little cake, made with lots of love ♡
        </p>

        {/* Celebration animation */}
        {candlesBlown && (
          <div className="birthday-celebration" aria-hidden="true">
            <div className="firework-burst burst-one" />
            <div className="firework-burst burst-two" />
            <div className="firework-burst burst-three" />

            {Array.from({ length: 48 }, (_, i) => (
              <span
                className="celebration-confetti"
                key={i}
                style={{
                  "--x": `${(i * 37) % 100}%`,
                  "--delay": `${(i % 12) * 0.07}s`,
                  "--rotation": `${i * 47}deg`
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  </section>
)}


      {currentPage === "book" && (
        <section className="book-section">

          <div className="book-heading">
            <span className="birthday-eyebrow">
              A BOOK WRITTEN WITH LOVE
            </span>

            <h1>Our Little Memories</h1>

            <p>
              Every page has a little piece of my heart.
            </p>
          </div>

          <div className="book-stage" key={bookIndex}>
            
<div className="book-spread">

  {/* LEFT PAGE: TWO PHOTOS */}
  <div className="book-page left-page">
    <span className="page-number">
      {activeBook.photoNumber}
    </span>

    <div className="book-photo-pair">
      <div className="photo-frame">
        <img
          src={activeBook.photo}
          alt={`${activeBook.photoLabel} - Photo 1`}
          className="memory-photo"
        />
      </div>

      <div className="photo-frame second-photo-frame">
        <img
          src={activeBook.photoSecond}
          alt={`${activeBook.photoLabel} - Photo 2`}
          className="memory-photo"
        />
      </div>
    </div>

    <p className="photo-caption">
      {activeBook.photoLabel}
    </p>
  </div>

  {/* RIGHT PAGE: LOVE LETTER */}
  <div className="book-page right-page">
    <span className="chapter-label">
      {activeBook.chapter}
    </span>

    <h2>{activeBook.title}</h2>

    <p className="book-subtitle">
      {activeBook.subtitle}
    </p>

    <div className="book-divider">
      <span>♡</span>
    </div>

    <p className="book-message">
      {activeBook.message}
    </p>

    <p className="book-ending">
      {activeBook.ending}
    </p>

    <span className="page-number right-number">
      {String(bookIndex + 1).padStart(2, "0")}
    </span>
  </div>

</div>

          </div>

          <div className="book-navigation">

            <button
              className="book-nav-button"
              onClick={() => changeBookPage(-1)}
              disabled={bookIndex === 0}
            >
              ← PREVIOUS
            </button>

            <span className="book-counter">
              {bookIndex + 1} / {bookPages.length}
            </span>

            <button
  className="book-nav-button"
  onClick={() => {
    if (bookIndex === bookPages.length - 1) {
      goToLoveGame();
    } else {
      changeBookPage(1);
    }
  }}
>
  {bookIndex === bookPages.length - 1
    ? "NEXT CHAPTER →"
    : "NEXT PAGE →"}
</button>

          </div>

          {bookIndex === bookPages.length - 1 && (
            <p className="book-finish">
              More beautiful chapters are waiting for you, Mini. ♡
            </p>
          )}

          <p className="footer-note">
            EVERY PAGE IS A LITTLE PIECE OF MY HEART · SAYAN ❤️
          </p>

        </section>
      )}

            
{currentPage === "love-game" && (
  <motion.section
    className="love-game-page"
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.65 }}
  >
    <span className="birthday-eyebrow">
      A VERY IMPORTANT QUESTION
    </span>

    {!loveAccepted ? (
      <>
        <motion.div
          className="love-game-heart"
          animate={{ scale: [1, 1.13, 1], rotate: [0, 7, -7, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ♡
        </motion.div>

        <span className="love-game-kicker">
          OFFICIAL MINI LOVE TEST · QUESTION 01
        </span>

        <h1>Mini, Tell Me...</h1>

        <p className="love-game-question">
          Do you really love me? 🥺
        </p>

        <p className="love-game-subtitle">
          Choose wisely, madam. Your boyfriend is waiting
          for the most important answer of his life! 😂
        </p>

        
<div className="love-game-buttons">

  <button
    className="love-yes-button"
    style={{
      transform: `translate(
        ${[0, 85, -90, 65, -65, 110, -110][yesAttempts % 7]}px,
        ${[0, -55, 55, 70, -65, 25, -30][yesAttempts % 7]}px
      ) rotate(${[0, 9, -9, 12, -8, 10, -12][yesAttempts % 7]}deg)`
    }}
    onMouseEnter={() => setYesAttempts(v => v + 1)}
    onTouchStart={() => setYesAttempts(v => v + 1)}
    onClick={() => setYesAttempts(v => v + 1)}
  >
    YES, OBVIOUSLY! ❤️
  </button>

  <button
    className="love-no-button"
    style={{
      transform: `translate(
        ${[0, 90, -85, 65, -55, 105, -100, 20][noAttempts % 8]}px,
        ${[0, -45, 45, 65, -70, 25, -20, 75][noAttempts % 8]}px
      ) rotate(${[0, 8, -9, 12, -6, 10, -12, 5][noAttempts % 8]}deg)`
    }}
    onMouseEnter={() => setNoAttempts(v => v + 1)}
    onTouchStart={() => setNoAttempts(v => v + 1)}
  >
    {[
      "NO 🙈", "CATCH ME! 😜", "TOO SLOW! 😂",
      "NOPE! 🏃‍♀️", "NICE TRY! 🤭",
      "NOT TODAY! 💨", "ALMOST! 🙈", "BYE BYE! 😂"
    ][noAttempts % 8]}
  </button>

  {showFinalYes && (
    <motion.div
      className="final-yes-guide"
      initial={{ opacity: 0, x: 80, scale: 0.7 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="final-yes-arrow">
        MINI, CLICK HERE! ➜
      </div>

      <button
        className="final-yes-button"
        onClick={() => setLoveAccepted(true)}
      >
        YES! NOW GIVE ME A HUG! 🤗❤️
      </button>
    </motion.div>
  )}

</div>


        <motion.p
          className="love-game-hint"
          key={noAttempts}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {[
            "Psst... the NO button is feeling shy! 🙈",
            "Mini, even the button knows the answer! 😂",
            "Your NO button needs a running coach! 🏃",
            "Sayan is watching that button suspiciously! 👀",
            "Madam, please stop chasing the poor button! 🤣",
            "This button has officially resigned! 😭",
            "One YES would make someone's day! ❤️",
            "The NO button says: I cannot do this! 😂",
          ][noAttempts % 8]}
        </motion.p>

        <div className="love-game-progress">
          <span>LOVE LEVEL</span>
          <div>
            <span />
          </div>
          <span>100% WAITING FOR YES ❤️</span>
        </div>
      </>
    ) : (
      <motion.div
        className="love-success"
        initial={{ opacity: 0, scale: 0.75, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 150, damping: 12 }}
      >
        <div className="love-celebration-hearts" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i}>❤️</span>
          ))}
        </div>

        <div className="love-game-heart">♥</div>

        <span className="love-game-kicker">
          ANSWER ACCEPTED · FOREVER APPROVED
        </span>

        <h1>HA! I KNEW IT! ❤️</h1>

        <p>
          Hehehe! Mini finally admitted it! 🤭
        </p>

        <p>
          Screenshot this moment. It's official:
          Sayan is your favourite headache! 😂
        </p>

        <h2>You're my favourite notification. ♡</h2>

        <p className="love-success-ending">
          And you're my favourite person, Mini.
          Now let's continue our little adventure...
        </p>

        <button
          className="open-button"
          onClick={goToJealousy}
        >
          LET'S TEST YOUR JEALOUSY →
        </button>
      </motion.div>
    )}

    <p className="footer-note">
      ONE QUESTION, A THOUSAND SMILES · SAYAN ❤️
    </p>
  </motion.section>
)}


{currentPage === "jealousy-test" && (
  <motion.section
    className="jealousy-test-page"
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
  >
    <div className="jealousy-card">
      <span className="jealousy-kicker">MINI'S SECRET QUIZ</span>

      <h1>A Tiny Jealousy Test</h1>

      <p className="jealousy-subtitle">
        Let's discover how jealous our Mini really is!
      </p>

      {!jealousyRevealed ? (
        <>
          <p className="jealousy-kicker">
            QUESTION {jealousyQuestionIndex + 1} OF 6
          </p>

          <div className="jealousy-progress">
            <div
              className="jealousy-progress-fill"
              style={{
                width: `${((jealousyQuestionIndex + 1) / 6) * 100}%`,
              }}
            />
          </div>

          <h2>{jealousyQuestions[jealousyQuestionIndex].question}</h2>

          <div className="jealousy-options">
            {jealousyQuestions[jealousyQuestionIndex].options.map(
              (answer, index) => (
                <button
                  key={answer}
                  className={`jealousy-option ${
                    jealousyAnswer === answer ? "selected" : ""
                  }`}
                  onClick={() => setJealousyAnswer(answer)}
                >
                  {answer}
                </button>
              )
            )}
          </div>

          <button
            className="jealousy-reveal-button"
            disabled={!jealousyAnswer}
            onClick={() => setJealousyRevealed(true)}
          >
            REVEAL MY REACTION
          </button>
        </>
      ) : (
        <div className="jealousy-reveal">
          {jealousyQuestionIndex < 5 ? (
            <>
              <span className="jealousy-kicker">
                MINI'S REACTION
              </span>

              <h3>
                {
                  jealousyQuestions[jealousyQuestionIndex].reactions[
                    jealousyQuestions[jealousyQuestionIndex].options.indexOf(
                      jealousyAnswer
                    )
                  ]
                }
              </h3>

              <button
                className="jealousy-reveal-button"
                onClick={() => {
                  setJealousyQuestionIndex((prev) => prev + 1);
                  setJealousyAnswer("");
                  setJealousyRevealed(false);
                }}
              >
                NEXT QUESTION →
              </button>
            </>
          ) : (
            <>
              <h3>QUIZ COMPLETED, MINI! ❤️</h3>

              <p>
                Six questions, unlimited cuteness!
                Sayan already knows you're one of a kind.
                No quiz can change that! 🥰
              </p>

              <button
                className="jealousy-reveal-button"
                onClick={goToReasons}
              >
                SHOW ME MY SPECIAL REASONS →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  </motion.section>
)}




      {currentPage === "reasons" && (
  <section className="reasons-page">
    <span className="birthday-eyebrow">
      A LITTLE COLLECTION OF LOVE
    </span>

    <h1>10 Little Reasons</h1>

    <p className="reasons-intro">
      Why you're so special to me, Mini...
    </p>

    <div className="reasons-counter">
      {revealedReasons} / 10 REASONS REVEALED
    </div>

    <div className="reasons-grid">
      {specialReasons.slice(0, revealedReasons).map((reason) => (
        <article className="reason-card" key={reason.number}>
          <span className="reason-number">{reason.number}</span>

          <div className="reason-heart">♡</div>

          <h2>{reason.title}</h2>

          <p>{reason.message}</p>
        </article>
      ))}
    </div>

    {revealedReasons < 10 ? (
      <button
        className="open-button reveal-reason-button"
        onClick={() =>
          setRevealedReasons((old) => old + 1)
        }
      >
        REVEAL REASON {String(revealedReasons + 1).padStart(2, "0")} ♡
      </button>
    ) : (
      <div className="reasons-final">
        <div className="reason-heart">♥</div>

        <h2>And My Dearest Mini...</h2>

        <p>
          I don't need 10 reasons to love you.
          Being you is already enough.
        </p>

        <p>
          Never change just to become someone else's
          favourite. Keep being my wonderful Mini. ❤️
        </p>

        <button
          className="open-button"
          onClick={goToGallery}
        >
          EXPLORE MY FAVOURITE PHOTOS ♡
        </button>
      </div>
    )}

    <p className="footer-note">
      TEN REASONS, ONE SPECIAL GIRL · MADE WITH LOVE BY SAYAN ❤️
    </p>
  </section>
)}

{currentPage === "gallery" && (
  <section className="gallery-page">
    <span className="birthday-eyebrow">
      A COLLECTION OF BEAUTIFUL MOMENTS
    </span>

    <h1>Mini's Beautiful Moments</h1>

    <p className="gallery-intro">
      Sixteen little frames, countless reasons to smile. ♡
    </p>

    <div className="gallery-grid">
      {miniGallery.map((item, index) => (
        <button
          className="polaroid-card"
          key={index}
          onClick={() => setSelectedPhoto(item)}
          aria-label={`View ${item.caption}`}
        >
          <div className="polaroid-image-wrap">
            <img
              src={item.photo}
              alt={item.caption}
              className="gallery-photo"
            />
          </div>

          <p>{item.caption}</p>

          <span className="polaroid-number">
            MEMORY {String(index + 1).padStart(2, "0")}
          </span>
        </button>
      ))}
    </div>

    <p className="gallery-ending">
      Every picture tells a story, and every story reminds me of you. ❤️
    </p>

    <button
  className="open-button"
  onClick={goToMemories}
>
  OUR LITTLE MEMORIES →
</button>

    {selectedPhoto && (
      <div
        className="photo-lightbox"
        onClick={() => setSelectedPhoto(null)}
      >
        <button
          className="lightbox-close"
          onClick={() => setSelectedPhoto(null)}
          aria-label="Close image"
        >
          ×
        </button>

        <div
          className="lightbox-content"
          onClick={(event) => event.stopPropagation()}
        >
          <img
            src={selectedPhoto.photo}
            alt={selectedPhoto.caption}
          />
          <p>{selectedPhoto.caption}</p>
        </div>
      </div>
    )}

    <p className="footer-note">
      EVERY PICTURE IS A LITTLE MEMORY · MADE WITH LOVE BY SAYAN ❤️
    </p>
  </section>
)}

{currentPage === "memories" && (
  <section className="memories-page">
    <span className="birthday-eyebrow">
      TWO HEARTS, ONE LITTLE STORY
    </span>

    <h1>Our Little Memories</h1>

    <p className="memories-intro">
      A few dreams, a thousand feelings and a story
      still waiting to be written. ♡
    </p>

    <div className="memories-timeline">
      {coupleMemories.map((memory, index) => (
        <article className="memory-timeline-card" key={index}>
          <div className="memory-timeline-image">
            <img src={memory.photo} alt={memory.title} />
          </div>

          <div className="memory-timeline-content">
            <span>{memory.date}</span>
            <h2>{memory.title}</h2>
            <p>{memory.message}</p>
            <div className="memory-timeline-heart">♡</div>
          </div>
        </article>
      ))}
    </div>

    <div className="memories-ending">
      <span>♡</span>
      <h2>Our Story Is Still Being Written...</h2>
      <p>
        These are only little imagined moments.
        The most beautiful memories are still ahead of us.
      </p>

     <button
  className="open-button"
  onClick={goToPromise}
>
  A PROMISE FOR 2027 →
</button>
    </div>

    <p className="footer-note">
      OUR LITTLE DREAMS · SAYAN & MINI ❤️
    </p>
  </section>
)}
{currentPage === "promise" && (
  <section className="promise-page">
    <span className="birthday-eyebrow">
      A NEW CHAPTER, A BEAUTIFUL BEGINNING
    </span>

    <div className="promise-decoration">♡</div>

    <p className="promise-date">01 · 01 · 2027</p>

    <h1>A Promise for 2027</h1>

    <p className="promise-intro">
      Dear Mini, some beginnings don't need a perfect plan.
      They just need two people willing to understand,
      respect and choose each other.
    </p>

    <div className="promise-letter">
      <span className="promise-letter-label">
        A LITTLE PROMISE FROM SAYAN
      </span>

      <h2>My Promises to You</h2>

      <div className="promise-item">
        <span>01</span>
        <p>
          I promise to be your friend first — someone
          you can talk to, laugh with and trust.
        </p>
      </div>

      <div className="promise-item">
        <span>02</span>
        <p>
          I promise to listen, understand your feelings
          and respect your thoughts, even when we disagree.
        </p>
      </div>

      <div className="promise-item">
        <span>03</span>
        <p>
          I promise to celebrate your happiness,
          support your dreams and stand beside you
          through life's ups and downs.
        </p>
      </div>

      <div className="promise-item">
        <span>04</span>
        <p>
          I promise that we will keep growing together,
          one day, one smile and one memory at a time.
        </p>
      </div>

      <div className="promise-signature">
        With love, always...
        <strong>Sayan ♡</strong>
      </div>
    </div>

    {!promiseAccepted ? (
      <div className="promise-question">
        <div className="promise-heart">♡</div>

        <h2>Mini, Shall We Start Our New Chapter?</h2>

        <p>
          From best friends to something even more beautiful,
          if that's what we both choose.
        </p>

        <button
          className="open-button promise-yes-button"
          onClick={() => setPromiseAccepted(true)}
        >
          YES, LET'S BEGIN OUR NEW CHAPTER ♡
        </button>
      </div>
    ) : (
      <div className="promise-success">
        <div className="promise-success-heart">♥</div>

        <h2>Here's to Our New Beginning!</h2>

        <p>
          1st January 2027 — a date to remember,
          a new chapter to write, and countless
          little moments waiting ahead.
        </p>

        <p>
          No matter how the story unfolds,
          let's make it beautiful together. ❤️
        </p>

        <button
          className="open-button"
          onClick={() => {
            setCurrentPage("birthday-final");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          ONE MORE SURPRISE →
        </button>
      </div>
    )}

    <p className="footer-note">
      ONE PROMISE · TWO HEARTS · A NEW BEGINNING · SAYAN ❤️
    </p>
  </section>
)}

{currentPage === "birthday-final" && (
  <section className="final-birthday-page">
    <span className="birthday-eyebrow">
      TODAY IS ALL ABOUT YOU
    </span>

    <h1>Happy Birthday, Mini!</h1>

    <p className="final-birthday-intro">
      A whole new year of smiles, dreams and beautiful moments
      is waiting for you. Keep shining, my favourite girl. ❤️
    </p>

    {!finalCandlesBlown ? (
      <>
       
<div className="final-cake">
  {/* Candle arrangement */}
  <div className="final-candles">
    {[1, 2, 3, 4, 5].map((candle) => (
      <span className="final-candle" key={candle}>
        <i className="final-flame" />
        <i className="final-wick" />
      </span>
    ))}
  </div>

  {/* Top tier */}
  <div className="final-tier final-tier-top">
    <div className="final-tier-top-surface">
      <span className="final-cake-name">Mini</span>
      <span className="final-cake-flower">🌹</span>
    </div>
    <div className="final-frosting-drips" />
    <div className="final-pearl-row" />
  </div>

  {/* Middle tier */}
  <div className="final-tier final-tier-middle">
    <div className="final-tier-decoration">
      <span>🌸</span>
      <span>♡</span>
      <span>🌸</span>
    </div>
    <div className="final-frosting-drips" />
    <div className="final-pearl-row" />
  </div>

  {/* Bottom tier */}
  <div className="final-tier final-tier-bottom">
    <div className="final-tier-decoration">
      <span>🌹</span>
      <span>♡</span>
      <span>🌹</span>
    </div>
    <div className="final-frosting-drips" />
    <div className="final-pearl-row" />
  </div>

  {/* Cake stand */}
  <div className="final-cake-plate">
    <div className="final-plate-top" />
    <div className="final-plate-stem" />
    <div className="final-plate-base" />
  </div>

  {/* Decorative sparkles */}
  <span className="cake-glitter glitter-one">✦</span>
  <span className="cake-glitter glitter-two">✧</span>
  <span className="cake-glitter glitter-three">✦</span>
  <span className="cake-glitter glitter-four">✧</span>
</div>


        <h2>Make a Wish!</h2>

        <p className="final-cake-message">
          Close your eyes, make a beautiful wish
          and let the magic begin.
        </p>

        <button
          className="open-button"
          onClick={() => setFinalCandlesBlown(true)}
        >
          I MADE MY WISH! ♡
        </button>
      </>
    ) : (
      <div className="final-celebration-reveal">
        <div className="celebration-hearts">♡ ♥ ♡</div>

        <h2>YAY! Your Wish Is on Its Way!</h2>

        <p>
          May your days be filled with happiness,
          confidence, laughter and everything
          your heart wishes for.
        </p>

        {!giftRevealed ? (
          <button
            className="open-button"
            onClick={() => setGiftRevealed(true)}
          >
            A SPECIAL GIFT FOR YOU →
          </button>
        ) : (
          <div className="special-gift-reveal">
            <h2>A Little Something From Me...</h2>

            <img
              src={specialGift}
              alt="A special birthday gift from Sayan"
              className="special-gift-image"
            />

            <p>
              This little surprise comes with lots of love.
              I hope it brings an extra smile to your face.
            </p>

            <p className="gift-signature">
              Made with love, just for you.
              <strong>— Sayan ❤️</strong>
            </p>

            <button
              className="open-button"
              onClick={() => {
                setCurrentPage("final-letter");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              READ MY FINAL LETTER →
            </button>
          </div>
        )}
      </div>
    )}

    <p className="footer-note">
      HAPPY BIRTHDAY, MINI · WITH LOVE FROM SAYAN ❤️
    </p>
  </section>
)}

{currentPage === "final-letter" && (
  <section className="final-letter-page">
    <span className="birthday-eyebrow">
      ONE LAST THING, MY MINI...
    </span>

    <h1>My Final Letter to You</h1>

    {!letterOpened ? (
      <div className="final-envelope-container">
        <div className="final-letter-envelope">
          <div className="final-envelope-back"></div>
          <div className="final-envelope-paper">
            <span>For My Mini</span>
            <strong>With Love ♡</strong>
          </div>
          <div className="final-envelope-front"></div>
          <div className="final-envelope-flap"></div>
          <div className="final-envelope-seal">♥</div>
        </div>

        <p className="final-letter-hint">
          A little letter, holding a few feelings from my heart.
        </p>

        <button
          className="open-button"
          onClick={() => setLetterOpened(true)}
        >
          OPEN MY FINAL LETTER ♡
        </button>
      </div>
    ) : (
      <div className="final-letter-paper">
        <span className="final-letter-top">
          TO MY DEAREST MINI
        </span>

        <h2>Dear Mini,</h2>

        <p>
          If you've reached this final page, it means
          you've travelled through every little part
          of the story I created for you.
        </p>

        <p>
          I may not always find the perfect words to
          express everything I feel, but I hope this
          little website has shown you how special
          you are to me.
        </p>

        <p>
          I love your smile, your silly talks,
          your little moods, your laughter and all
          those tiny things that make you who you are.
        </p>

        <p>
          I don't know exactly what the future holds.
          But I hope we keep learning, understanding
          and supporting each other. I hope we make
          memories that one day we'll look back on
          and smile about.
        </p>

        <p>
          Never stop chasing your dreams, never stop
          smiling and never forget how wonderfully
          unique you are.
        </p>

        <p className="final-letter-last-line">
          Happy Birthday once again, my favourite girl.
          Thank you for being you. ❤️
        </p>

        <div className="final-letter-signature">
          With all my love,
          <strong>Your Sayan ♡</strong>
        </div>

        <div className="final-letter-closing">
          <span>♡</span>
          <h2>Our Story Continues...</h2>
          <p>This isn't the end. It's just another beginning.</p>
          <span>25 · 12 · 2026</span>
        </div>

        <button
          className="open-button"
          onClick={() => {
            setCurrentPage("opening");
            setIsOpen(false);
            setLetterOpened(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          EXPERIENCE OUR STORY AGAIN ♡
        </button>
      </div>
    )}

    <p className="footer-note">
      THE END OF THIS LITTLE WEBSITE · NOT THE END OF OUR STORY ❤️
    </p>
  </section>
)}

    </main>
  );
}

export default App;
