const highlights = [
  {
    number: "01",
    title: "Learn with purpose",
    text: "A thoughtful curriculum that builds strong foundations and a lifelong love of learning.",
  },
  {
    number: "02",
    title: "Grow with confidence",
    text: "A supportive environment where every student is encouraged to find their voice.",
  },
  {
    number: "03",
    title: "Go further, together",
    text: "Sports, creativity, and community help students discover what they can achieve.",
  },
];

export default function Home() {
  return (
    <>
      <div className="topline">
        <div className="page-width topline-inner">
          <span>Learning today. Leading tomorrow.</span>
          <a href="#contact">Admissions open · Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <header className="site-header">
        <div className="page-width header-inner">
          <a className="brand" href="#home" aria-label="Sawan Senior Secondary School home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path d="M24 4 43 14.5v19L24 44 5 33.5v-19L24 4Z" fill="currentColor" />
                <path d="m14 29 10-16 10 16M18 24h12M18 32h12" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="brand-name">
              <strong>Sawan</strong>
              <span>Senior Secondary School</span>
            </span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a className="nav-active" href="#home">Home</a>
            <a href="#about">About us</a>
            <a href="#learning">Learning</a>
            <a href="#campus">Campus life</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-cta" href="#contact">Enquire now <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main>
        <section className="hero" id="home" aria-label="Welcome to Sawan Senior Secondary School">
          <div className="hero-slides" aria-hidden="true">
            <div className="hero-slide hero-slide-one" />
            <div className="hero-slide hero-slide-two" />
            <div className="hero-slide hero-slide-three" />
          </div>
          <div className="hero-shade" />
          <div className="page-width hero-content">
            <p className="eyebrow eyebrow-light"><span /> SAWAN SR. SEC. SCHOOL · HARYAL</p>
            <h1>Big dreams<br />start <em>right here.</em></h1>
            <p className="hero-copy">
              A place to discover your strengths, find your people, and build a bright future — one day at a time.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#about">Discover our school <span aria-hidden="true">→</span></a>
              <a className="hero-link" href="#learning"><span className="play-icon" aria-hidden="true">▶</span> Explore learning</a>
            </div>
          </div>
          <div className="hero-caption"><span className="caption-line" /> A community where every student belongs</div>
          <div className="hero-index"><strong>01</strong><span /> 03</div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="welcome-section" id="about">
          <div className="page-width welcome-grid">
            <div className="welcome-intro">
              <p className="eyebrow"><span /> WELCOME TO SAWAN</p>
              <h2>More than a school.<br />A place to <em>belong.</em></h2>
            </div>
            <div className="welcome-copy">
              <p>
                At Sawan Senior Secondary School, Haryal, we believe every young mind deserves the chance to shine. We bring caring teachers, meaningful learning, and a close-knit community together so students can grow into their fullest selves.
              </p>
              <a className="text-link" href="#learning">Get to know us <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="page-width highlight-grid" id="learning">
            {highlights.map((item) => (
              <article className="highlight-card" key={item.number}>
                <span className="highlight-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="campus-section" id="campus">
          <div className="page-width campus-grid">
            <div className="campus-image" role="img" aria-label="Students learning and sharing ideas together">
              <span className="image-note"><span className="note-dot" /> LIFE AT SAWAN</span>
            </div>
            <div className="campus-copy">
              <p className="eyebrow"><span /> LEARN. PLAY. THRIVE.</p>
              <h2>Room to explore.<br />Support to <em>soar.</em></h2>
              <p className="campus-description">
                The best learning happens when students feel curious, supported, and ready to try. From the classroom to the playground, there&apos;s always something new to discover at Sawan.
              </p>
              <a className="text-link" href="#contact">Come see for yourself <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="page-width gallery">
            <div className="gallery-heading">
              <div>
                <p className="eyebrow"><span /> AROUND OUR CAMPUS</p>
                <h3>Take a look <em>around.</em></h3>
                <nav className="facility-links" aria-label="School facilities">
                  <a href="#computer-lab">Computer Lab <span aria-hidden="true">↗</span></a>
                  <a href="#science-lab">Science Lab <span aria-hidden="true">↗</span></a>
                  <a href="#library">Library <span aria-hidden="true">↗</span></a>
                </nav>
              </div>
              <p>Scroll to explore <span aria-hidden="true">→</span></p>
            </div>
            <div className="gallery-track" role="region" aria-label="School places photo gallery" tabIndex={0}>
              <article className="gallery-card" id="computer-lab">
                <div className="gallery-photo gallery-computer" role="img" aria-label="Students working together with computers" />
                <h4>Computer Lab</h4>
                <p>Building digital confidence</p>
              </article>
              <article className="gallery-card" id="science-lab">
                <div className="gallery-photo gallery-science" role="img" aria-label="Students exploring a science activity" />
                <h4>Science Lab</h4>
                <p>Questions lead to discovery</p>
              </article>
              <article className="gallery-card" id="library">
                <div className="gallery-photo gallery-library" role="img" aria-label="A welcoming school library with books" />
                <h4>Library</h4>
                <p>Stories open new worlds</p>
              </article>
              <article className="gallery-card">
                <div className="gallery-photo gallery-classroom" role="img" aria-label="Students learning together in a classroom" />
                <h4>Our classrooms</h4>
                <p>Curiosity begins here</p>
              </article>
              <article className="gallery-card">
                <div className="gallery-photo gallery-playground" role="img" aria-label="Children playing outdoors at school" />
                <h4>Playground</h4>
                <p>Room to move and play</p>
              </article>
              <article className="gallery-card">
                <div className="gallery-photo gallery-campus" role="img" aria-label="A bright school building and campus" />
                <h4>Our campus</h4>
                <p>A place to grow together</p>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-band" id="contact">
          <div className="page-width contact-inner">
            <div>
              <p className="eyebrow eyebrow-light"><span /> YOUR NEXT CHAPTER STARTS HERE</p>
              <h2>Let&apos;s make great things <em>happen.</em></h2>
            </div>
            <a className="button button-light" href="mailto:hello@sawanschool.edu.in">Talk to our school <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <a className="brand footer-brand" href="#home" aria-label="Sawan Senior Secondary School home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path d="M24 4 43 14.5v19L24 44 5 33.5v-19L24 4Z" fill="currentColor" />
                <path d="m14 29 10-16 10 16M18 24h12M18 32h12" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="brand-name">
              <strong>Sawan</strong>
              <span>Senior Secondary School</span>
            </span>
          </a>
          <p className="footer-note">Curious minds. Kind hearts.<br />A brighter tomorrow.</p>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#learning">Learning</a>
            <a href="#campus">Campus life</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="back-top" href="#home">Back to top ↑</a>
        </div>
        <div className="page-width footer-bottom">
          <span>© {new Date().getFullYear()} Sawan Senior Secondary School, Haryal.</span>
          <span>Made for bright futures.</span>
        </div>
      </footer>
    </>
  );
}
