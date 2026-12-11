// import "./marketing.css";
// const features = [
//   {
//     number: "01",
//     icon: "◈",
//     title: "Academic Resources",
//     description:
//       "Discover handwritten notes, previous-year papers, lab manuals and study material shared by students.",
//     tag: "LEARN TOGETHER",
//   },
//   {
//     number: "02",
//     icon: "◎",
//     title: "Campus Communities",
//     description:
//       "Connect with your department, join tech guilds and participate in meaningful campus discussions.",
//     tag: "FIND YOUR PEOPLE",
//   },
//   {
//     number: "03",
//     icon: "✳",
//     title: "Hackathons & Opportunities",
//     description:
//       "Explore competitions, discover opportunities and find teammates who share your ambition.",
//     tag: "BUILD SOMETHING",
//   },
//   {
//     number: "04",
//     icon: "▧",
//     title: "Student Marketplace",
//     description:
//       "Buy, sell, exchange and discover useful products and services within your student community.",
//     tag: "TRADE SMARTER",
//   },
//   {
//     number: "05",
//     icon: "⌘",
//     title: "Campus HelpDesk",
//     description:
//       "Ask questions, share solutions and learn from the experience of fellow students.",
//     tag: "HELP EACH OTHER",
//   },
//   {
//     number: "06",
//     icon: "◷",
//     title: "Deadline Manager",
//     description:
//       "Keep track of assignments, registrations, hackathons and important academic dates.",
//     tag: "STAY ON TRACK",
//   },
// ];

// const steps = [
//   {
//     number: "01",
//     title: "Discover",
//     description: "Explore resources, communities and opportunities around your campus.",
//   },
//   {
//     number: "02",
//     title: "Connect",
//     description: "Meet students, find people with similar interests and build your network.",
//   },
//   {
//     number: "03",
//     title: "Collaborate",
//     description: "Share knowledge, join teams and work together on new ideas.",
//   },
//   {
//     number: "04",
//     title: "Grow",
//     description: "Learn, contribute and make the most of your college journey.",
//   },
// ];

// function NetworkGlobe() {
//   return (
//     <div className="globe-wrap" aria-label="Illustration of a connected digital campus">
//       <div className="globe-glow" />
//       <div className="globe-orbit orbit-one" />
//       <div className="globe-orbit orbit-two" />

//       <svg
//         className="network-globe"
//         viewBox="0 0 600 600"
//         role="img"
//         aria-hidden="true"
//       >
//         <defs>
//           <radialGradient id="globeFill" cx="42%" cy="35%">
//             <stop offset="0%" stopColor="#312E81" stopOpacity=".38" />
//             <stop offset="75%" stopColor="#17152B" stopOpacity=".12" />
//             <stop offset="100%" stopColor="#17152B" stopOpacity=".04" />
//           </radialGradient>
//           <clipPath id="globeClip">
//             <circle cx="300" cy="300" r="224" />
//           </clipPath>
//           <filter id="nodeGlow">
//             <feGaussianBlur stdDeviation="3" result="blur" />
//             <feMerge>
//               <feMergeNode in="blur" />
//               <feMergeNode in="SourceGraphic" />
//             </feMerge>
//           </filter>
//         </defs>

//         <circle
//           cx="300"
//           cy="300"
//           r="224"
//           fill="url(#globeFill)"
//           stroke="#8B7CFF"
//           strokeOpacity=".38"
//           strokeWidth="1.2"
//         />

//         <g clipPath="url(#globeClip)" fill="none">
//           <ellipse cx="300" cy="300" rx="224" ry="78" stroke="#8B7CFF" strokeOpacity=".25" />
//           <ellipse cx="300" cy="300" rx="224" ry="145" stroke="#8B7CFF" strokeOpacity=".2" />
//           <ellipse cx="300" cy="300" rx="90" ry="224" stroke="#8B7CFF" strokeOpacity=".22" />
//           <ellipse cx="300" cy="300" rx="155" ry="224" stroke="#8B7CFF" strokeOpacity=".18" />
//           <path d="M76 300 H524 M300 76 V524" stroke="#8B7CFF" strokeOpacity=".15" />

//           <g className="globe-lines" stroke="#38BDF8" strokeOpacity=".42" strokeWidth="1">
//             <path d="M112 205 L190 150 L270 205 L370 145 L470 220" />
//             <path d="M95 330 L190 270 L285 345 L390 270 L500 335" />
//             <path d="M145 440 L220 365 L315 430 L415 370 L480 445" />
//             <path d="M190 150 L190 270 L220 365" />
//             <path d="M270 205 L285 345 L315 430" />
//             <path d="M370 145 L390 270 L415 370" />
//             <path d="M112 205 L95 330 L145 440" />
//             <path d="M470 220 L500 335 L480 445" />
//             <path d="M190 150 L285 345 L470 220" />
//             <path d="M112 205 L315 430 L500 335" />
//           </g>

//           <g fill="#67E8F9" filter="url(#nodeGlow)">
//             <circle cx="112" cy="205" r="4" />
//             <circle cx="190" cy="150" r="5" />
//             <circle cx="270" cy="205" r="4" />
//             <circle cx="370" cy="145" r="5" />
//             <circle cx="470" cy="220" r="4" />
//             <circle cx="95" cy="330" r="4" />
//             <circle cx="190" cy="270" r="5" />
//             <circle cx="285" cy="345" r="5" />
//             <circle cx="390" cy="270" r="4" />
//             <circle cx="500" cy="335" r="5" />
//             <circle cx="145" cy="440" r="4" />
//             <circle cx="220" cy="365" r="4" />
//             <circle cx="315" cy="430" r="5" />
//             <circle cx="415" cy="370" r="4" />
//             <circle cx="480" cy="445" r="4" />
//           </g>
//         </g>

//         <circle
//           cx="300"
//           cy="300"
//           r="224"
//           fill="none"
//           stroke="#A78BFA"
//           strokeOpacity=".5"
//           strokeDasharray="2 12"
//           className="globe-dash"
//         />
//       </svg>

//       <div className="globe-center">
//         <span className="center-star">✦</span>
//         <span>NESTORA</span>
//         <small>CONNECTED BY POSSIBILITY</small>
//       </div>

//       <div className="float-card float-card-one">
//         <span className="float-icon">✦</span>
//         <div>
//           <strong>Academic Resources</strong>
//           <small>Learn. Share. Grow.</small>
//         </div>
//         <span className="live-dot" />
//       </div>

//       <div className="float-card float-card-two">
//         <span className="float-icon">◎</span>
//         <div>
//           <strong>Campus Communities</strong>
//           <small>Your people, your space.</small>
//         </div>
//       </div>

//       <div className="float-card float-card-three">
//         <span className="float-icon">↗</span>
//         <div>
//           <strong>New Opportunities</strong>
//           <small>Discover what's next.</small>
//         </div>
//       </div>

//       <div className="float-card float-card-four">
//         <span className="float-icon">⌘</span>
//         <div>
//           <strong>Student Network</strong>
//           <small>One connected ecosystem.</small>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function MarketingPage() {
//   return (
//     <main className="nestora-page">


//       {/* <header className="n-container n-nav">
//         <a href="/" className="n-brand">
//           <span className="n-brand-mark">✦</span>
//           NESTORA
//         </a>

//         <nav className="n-links" aria-label="Main navigation">
//           <a href="#home">Home</a>
//           <a href="#features">Features</a>
//           <a href="#how-it-works">How it works</a>
//           <a href="#about">About</a>
//         </nav>

//         <div className="n-actions">
//           <a href="/login" className="n-login">Log in</a>
//           <a href="/signup" className="n-join">Join NESTORA ↗</a>
//         </div>
//       </header> */}

//       <section className="n-container n-hero" id="home">
//         <div className="n-copy">
//           <div className="n-eyebrow">
//             <span className="n-eyebrow-dot" />
//             THE STUDENT ECOSYSTEM
//           </div>

//           <h1 className="n-heading">
//             One Campus.
//             <br />
//             Endless
//             <span>Possibilities.</span>
//           </h1>

//           <p className="n-description">
//             Your student world, connected. Discover academic resources,
//             build communities, explore opportunities and make your
//             college journey more meaningful — all in one place.
//           </p>

//           <div className="n-hero-buttons">
//             <a href="/signup" className="n-primary">Explore NESTORA ↗</a>
//             <a href="#features" className="n-secondary">Discover Features ↓</a>
//           </div>

//           <div className="n-trust">
//             <span className="n-trust-icon">✧</span>
//             <span><strong>Learn.</strong> Connect. Collaborate. Grow.</span>
//           </div>
//         </div>

//         <NetworkGlobe />
//       </section>

//       <section className="n-section" id="features">
//         <div className="n-container">
//           <div className="n-section-heading">
//             <span className="n-section-label">THE NESTORA EXPERIENCE</span>
//             <h2>Everything you need for your campus journey.</h2>
//             <p>
//               More than a platform. A connected space where students
//               find resources, people and possibilities.
//             </p>
//           </div>

//           <div className="n-feature-grid">
//             {features.map((feature) => (
//               <article className="n-feature" key={feature.number}>
//                 <div className="n-feature-top">
//                   <span className="n-feature-icon">{feature.icon}</span>
//                   <span className="n-feature-number">{feature.number}</span>
//                 </div>
//                 <h3>{feature.title}</h3>
//                 <p>{feature.description}</p>
//                 <span className="n-feature-tag">{feature.tag}</span>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="n-section n-how" id="how-it-works">
//         <div className="n-container">
//           <div className="n-section-heading">
//             <span className="n-section-label">SIMPLE BY DESIGN</span>
//             <h2>Your campus journey, reimagined.</h2>
//             <p>Four simple steps to make more of your student life.</p>
//           </div>

//           <div className="n-steps">
//             {steps.map((step) => (
//               <article className="n-step" key={step.number}>
//                 <span className="n-step-number">{step.number} / 04</span>
//                 <h3>{step.title}</h3>
//                 <p>{step.description}</p>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="n-container n-section" id="about">
//         <div className="n-cta">
//           <span className="n-section-label">YOUR CAMPUS. YOUR COMMUNITY.</span>
//           <h2>Make your student world bigger.</h2>
//           <p>
//             Discover a better way to learn, connect and grow with
//             the people around you.
//           </p>
//           <a href="/signup" className="n-primary">Become a part of NESTORA ↗</a>
//         </div>
//       </section>

//       <footer className="n-footer">
//         <div className="n-container n-footer-inner">
//           <a href="/" className="n-brand">
//             <span className="n-brand-mark">✦</span>
//             NESTORA
//           </a>

//           <span>Your Student World, Connected. © {new Date().getFullYear()} NESTORA</span>

//           <div className="n-footer-links">
//             <a href="#home">Home</a>
//             <a href="#features">Features</a>
//             <a href="#about">About</a>
//           </div>
//         </div>
//       </footer>
//     </main>
//   );
// }


import "./marketing.css";

const features = [
  {
    number: "01",
    icon: "◈",
    title: "Academic Resources",
    description:
      "Discover handwritten notes, previous-year papers, lab manuals and study material shared by verified students.",
    tag: "LEARN TOGETHER",
  },
  {
    number: "02",
    icon: "◎",
    title: "Campus Communities",
    description:
      "Connect with your department, join tech guilds and participate in moderated campus discussions.",
    tag: "FIND YOUR PEOPLE",
  },
  {
    number: "03",
    icon: "✳",
    title: "Hackathons & Opportunities",
    description:
      "Explore competitions, discover opportunities and find teammates who share your ambition.",
    tag: "BUILD SOMETHING",
  },
  {
    number: "04",
    icon: "▧",
    title: "Student Marketplace",
    description:
      "Buy, sell, exchange and discover useful products and services within your student community.",
    tag: "PHASE 6 • PLANNED",
  },
  {
    number: "05",
    icon: "⌘",
    title: "Campus HelpDesk",
    description:
      "Ask questions, share solutions and learn from the experience of fellow students.",
    tag: "HELP EACH OTHER",
  },
  {
    number: "06",
    icon: "◷",
    title: "Deadline Manager",
    description:
      "Keep track of assignments, registrations, hackathons and important academic dates.",
    tag: "STAY ON TRACK",
  },
];

const steps = [
  {
    number: "01",
    title: "Verify",
    description:
      "Register with your institutional college email to unlock your campus workspace.",
  },
  {
    number: "02",
    title: "Connect",
    description:
      "Meet students, join department hubs and build your verified academic network.",
  },
  {
    number: "03",
    title: "Collaborate",
    description:
      "Share knowledge, join hackathon teams and work together on new ideas.",
  },
  {
    number: "04",
    title: "Grow",
    description:
      "Track deadlines, contribute resources and make the most of your college journey.",
  },
];

function NetworkGlobe() {
  return (
    <div
      className="globe-wrap"
      aria-label="Illustration of a connected digital campus"
    >
      <div className="globe-glow" />
      <div className="globe-orbit orbit-one" />
      <div className="globe-orbit orbit-two" />

      <svg
        className="network-globe"
        viewBox="0 0 600 600"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="globeFill" cx="42%" cy="35%">
            <stop offset="0%" stopColor="#312E81" stopOpacity=".38" />
            <stop offset="75%" stopColor="#17152B" stopOpacity=".12" />
            <stop offset="100%" stopColor="#17152B" stopOpacity=".04" />
          </radialGradient>
          <clipPath id="globeClip">
            <circle cx="300" cy="300" r="224" />
          </clipPath>
          <filter id="nodeGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx="300"
          cy="300"
          r="224"
          fill="url(#globeFill)"
          stroke="#8B7CFF"
          strokeOpacity=".38"
          strokeWidth="1.2"
        />

        <g clipPath="url(#globeClip)" fill="none">
          <ellipse
            cx="300"
            cy="300"
            rx="224"
            ry="78"
            stroke="#8B7CFF"
            strokeOpacity=".25"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="224"
            ry="145"
            stroke="#8B7CFF"
            strokeOpacity=".2"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="90"
            ry="224"
            stroke="#8B7CFF"
            strokeOpacity=".22"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="155"
            ry="224"
            stroke="#8B7CFF"
            strokeOpacity=".18"
          />
          <path
            d="M76 300 H524 M300 76 V524"
            stroke="#8B7CFF"
            strokeOpacity=".15"
          />

          <g
            className="globe-lines"
            stroke="#38BDF8"
            strokeOpacity=".42"
            strokeWidth="1"
          >
            <path d="M112 205 L190 150 L270 205 L370 145 L470 220" />
            <path d="M95 330 L190 270 L285 345 L390 270 L500 335" />
            <path d="M145 440 L220 365 L315 430 L415 370 L480 445" />
            <path d="M190 150 L190 270 L220 365" />
            <path d="M270 205 L285 345 L315 430" />
            <path d="M370 145 L390 270 L415 370" />
            <path d="M112 205 L95 330 L145 440" />
            <path d="M470 220 L500 335 L480 445" />
            <path d="M190 150 L285 345 L470 220" />
            <path d="M112 205 L315 430 L500 335" />
          </g>

          <g fill="#67E8F9" filter="url(#nodeGlow)">
            <circle cx="112" cy="205" r="4" />
            <circle cx="190" cy="150" r="5" />
            <circle cx="270" cy="205" r="4" />
            <circle cx="370" cy="145" r="5" />
            <circle cx="470" cy="220" r="4" />
            <circle cx="95" cy="330" r="4" />
            <circle cx="190" cy="270" r="5" />
            <circle cx="285" cy="345" r="5" />
            <circle cx="390" cy="270" r="4" />
            <circle cx="500" cy="335" r="5" />
            <circle cx="145" cy="440" r="4" />
            <circle cx="220" cy="365" r="4" />
            <circle cx="315" cy="430" r="5" />
            <circle cx="415" cy="370" r="4" />
            <circle cx="480" cy="445" r="4" />
          </g>
        </g>

        <circle
          cx="300"
          cy="300"
          r="224"
          fill="none"
          stroke="#A78BFA"
          strokeOpacity=".5"
          strokeDasharray="2 12"
          className="globe-dash"
        />
      </svg>

      <div className="globe-center">
        <span className="center-star">✦</span>
        <span>NESTORA</span>
        <small>VERIFIED CAMPUS NETWORK</small>
      </div>

      <div className="float-card float-card-one">
        <span className="float-icon">✦</span>
        <div>
          <strong>Academic Resources</strong>
          <small>Verified Notes &amp; PYQs</small>
        </div>
        <span className="live-dot" />
      </div>

      <div className="float-card float-card-two">
        <span className="float-icon">◎</span>
        <div>
          <strong>Campus Communities</strong>
          <small>Department &amp; Tech Guilds</small>
        </div>
      </div>

      <div className="float-card float-card-three">
        <span className="float-icon">↗</span>
        <div>
          <strong>New Opportunities</strong>
          <small>Hackathons &amp; Teams</small>
        </div>
      </div>

      <div className="float-card float-card-four">
        <span className="float-icon">⌘</span>
        <div>
          <strong>Institutional Access</strong>
          <small>College-Email Verified</small>
        </div>
      </div>
    </div>
  );
}

export default function MarketingPage() {
  return (
    <main className="nestora-page">
      <section className="n-container n-hero" id="home">
        <div className="n-copy">
          <div className="n-eyebrow">
            <span className="n-eyebrow-dot" />
            COLLEGE-VERIFIED STUDENT WORKSPACE
          </div>

          <h1 className="n-heading">
            One Campus.
            <br />
            Endless
            <span>Possibilities.</span>
          </h1>

          <p className="n-description">
            Your student world, connected. Access verified academic resources,
            ask questions on Campus HelpDesk, track hackathons and deadlines,
            and collaborate inside your college network — all in one
            authenticated platform.
          </p>

          <div className="n-hero-buttons">
            <a href="/signup" className="n-primary">
              Verify College Email ↗
            </a>
            <a href="/login" className="n-secondary">
              Sign In
            </a>
          </div>

          <div className="n-trust">
            <span className="n-trust-icon">✧</span>
            <span>
              <strong>Institutional Domains:</strong> bbditm.ac.in · iitd.ac.in ·
              demo.nestora.dev
            </span>
          </div>
        </div>

        <NetworkGlobe />
      </section>

      <section className="n-section" id="features">
        <div className="n-container">
          <div className="n-section-heading">
            <span className="n-section-label">THE NESTORA EXPERIENCE</span>
            <h2>Everything you need for your campus journey.</h2>
            <p>
              More than a platform. A connected, verified space where students
              find resources, people and possibilities.
            </p>
          </div>

          <div className="n-feature-grid">
            {features.map((feature) => (
              <article className="n-feature" key={feature.number}>
                <div className="n-feature-top">
                  <span className="n-feature-icon">{feature.icon}</span>
                  <span className="n-feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="n-feature-tag">{feature.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="n-section n-how" id="how-it-works">
        <div className="n-container">
          <div className="n-section-heading">
            <span className="n-section-label">SIMPLE BY DESIGN</span>
            <h2>Your campus journey, reimagined.</h2>
            <p>Four simple steps to make more of your student life.</p>
          </div>

          <div className="n-steps">
            {steps.map((step) => (
              <article className="n-step" key={step.number}>
                <span className="n-step-number">{step.number} / 04</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="n-container n-section" id="about">
        <div className="n-cta">
          <span className="n-section-label">YOUR CAMPUS. YOUR COMMUNITY.</span>
          <h2>Make your student world bigger.</h2>
          <p>
            Verify your institutional email to join your campus hub, share
            resources, and collaborate with peers.
          </p>
          <a href="/signup" className="n-primary">
            Verify &amp; Join NESTORA ↗
          </a>
        </div>
      </section>

      <footer className="n-footer">
        <div className="n-container n-footer-inner">
          <a href="/" className="n-brand">
            <span className="n-brand-mark">✦</span>
            NESTORA
          </a>

          <span>
            Your Student World, Connected. © {new Date().getFullYear()} NESTORA
          </span>

          <div className="n-footer-links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </div>
        </div>
      </footer>
    </main>
  );
}