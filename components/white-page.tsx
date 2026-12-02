// Safe / white page (shown to bots, ad reviewers and blocked traffic).
// Rendered directly as React — NOT inside an iframe — so crawlers that don't run
// JS (facebookexternalhit, Googlebot) receive the full page content in the HTML.
// Content: "The Sacred Prayer" landing (daily prayer app). Fonts (Cinzel, EB Garamond)
// are loaded by the layer-1 branch of app/layout.tsx.

const CHECKOUT = "https://SEU-CHECKOUT-AQUI";
// Logo: to self-host, drop the file at public/logos/sacred-prayer.png and change this to "/logos/sacred-prayer.png".
const LOGO = "https://cdn.blobline.com/u/cmtn21n3u0000kz04abz0pi5d/60/60057bb01d9a4cddca5a5fed7592fef0a1d1e4a0caf3f28ef55c941441da6fbb.png";

const CSS = `
  .wp{
    --gold:#C9A84C; --gold-light:#E8C97A; --gold-pale:#F5E6C0;
    --navy:#0A0F1E; --navy-mid:#111827; --navy-card:#151D2E;
    --cream:#FAF3E0; --white:#FFFFFF;
    position:relative; min-height:100svh; overflow-x:hidden;
    background:var(--navy); color:var(--cream);
    font-family:'EB Garamond', Georgia, 'Times New Roman', serif;
    font-size:18px; line-height:1.7; -webkit-font-smoothing:antialiased;
  }
  .wp *, .wp *::before, .wp *::after{box-sizing:border-box; margin:0; padding:0}
  .wp a{color:inherit}
  .wp strong{color:var(--gold-pale)}
  .wp .cz{font-family:'Cinzel', Georgia, serif}
  .wp .czd{font-family:'Cinzel Decorative', 'Cinzel', Georgia, serif}

  /* starfield */
  .wp .stars{position:fixed; inset:0; z-index:0; pointer-events:none;
    background:radial-gradient(ellipse at 20% 20%, rgba(201,168,76,.04) 0%, transparent 60%),
               radial-gradient(ellipse at 80% 80%, rgba(201,168,76,.03) 0%, transparent 60%), var(--navy)}
  .wp .stars::before, .wp .stars::after{content:''; position:absolute; inset:0;
    background-image:
      radial-gradient(1px 1px at 10% 15%, rgba(255,255,255,.6) 0%, transparent 100%),
      radial-gradient(1px 1px at 30% 40%, rgba(255,255,255,.4) 0%, transparent 100%),
      radial-gradient(1px 1px at 50% 10%, rgba(255,255,255,.5) 0%, transparent 100%),
      radial-gradient(1px 1px at 70% 60%, rgba(255,255,255,.3) 0%, transparent 100%),
      radial-gradient(1px 1px at 90% 25%, rgba(255,255,255,.5) 0%, transparent 100%),
      radial-gradient(1px 1px at 15% 70%, rgba(255,255,255,.4) 0%, transparent 100%),
      radial-gradient(1px 1px at 45% 85%, rgba(255,255,255,.3) 0%, transparent 100%),
      radial-gradient(1px 1px at 80% 5%,  rgba(255,255,255,.6) 0%, transparent 100%),
      radial-gradient(1px 1px at 60% 50%, rgba(255,255,255,.2) 0%, transparent 100%),
      radial-gradient(1px 1px at 25% 90%, rgba(255,255,255,.4) 0%, transparent 100%);
    animation:wpTwinkle 6s ease-in-out infinite alternate}
  .wp .stars::after{background-image:
      radial-gradient(1px 1px at 5%  50%, rgba(255,255,255,.3) 0%, transparent 100%),
      radial-gradient(1px 1px at 35% 20%, rgba(255,255,255,.5) 0%, transparent 100%),
      radial-gradient(1px 1px at 55% 75%, rgba(255,255,255,.4) 0%, transparent 100%),
      radial-gradient(1px 1px at 75% 35%, rgba(255,255,255,.3) 0%, transparent 100%),
      radial-gradient(1px 1px at 95% 80%, rgba(255,255,255,.5) 0%, transparent 100%);
    animation-duration:9s; animation-direction:alternate-reverse}
  @keyframes wpTwinkle{from{opacity:.6}to{opacity:1}}

  /* layout */
  .wp .page{position:relative; z-index:1}
  .wp .container{max-width:860px; margin:0 auto; padding:0 24px}
  .wp section{padding:72px 0}
  .wp .section-label{font-family:'Cinzel', Georgia, serif; font-size:12px; letter-spacing:4px; color:var(--gold);
    text-transform:uppercase; text-align:center; margin-bottom:12px}
  .wp h2{font-family:'Cinzel Decorative', 'Cinzel', Georgia, serif; font-size:clamp(1.4rem, 4vw, 2.2rem); color:var(--gold-light);
    text-align:center; margin-bottom:16px; line-height:1.3}
  .wp .lead{text-align:center; max-width:640px; margin:0 auto 48px; color:rgba(250,243,224,.85); font-size:1.1rem}

  /* hero */
  .wp .hero{text-align:center; padding:80px 24px 60px;
    background:linear-gradient(180deg, rgba(201,168,76,.07) 0%, transparent 100%);
    border-bottom:1px solid rgba(201,168,76,.15); animation:wpFadeDown .9s ease both}
  @keyframes wpFadeDown{from{opacity:0; transform:translateY(-20px)}to{opacity:1; transform:none}}
  .wp .logo{width:200px; height:200px; object-fit:cover; border-radius:50%; margin:0 auto 32px; display:block;
    box-shadow:0 0 40px rgba(201,168,76,.25)}
  .wp .hero-pre{font-family:'Cinzel', Georgia, serif; font-size:13px; letter-spacing:4px; color:var(--gold); text-transform:uppercase; margin-bottom:16px}
  .wp h1{font-family:'Cinzel Decorative', 'Cinzel', Georgia, serif; font-size:clamp(2rem, 6vw, 3.8rem); font-weight:700;
    color:var(--gold-light); text-shadow:0 0 40px rgba(201,168,76,.4); line-height:1.15; margin-bottom:24px}
  .wp .hero-subtitle{font-size:clamp(1.1rem, 2.5vw, 1.4rem); color:var(--cream); max-width:640px; margin:0 auto 40px; font-style:italic}
  .wp .verse-box{background:rgba(201,168,76,.07); border:1px solid rgba(201,168,76,.25); border-radius:12px; padding:24px 32px;
    max-width:560px; margin:0 auto 48px; font-style:italic; color:var(--cream)}
  .wp .verse-ref{display:block; margin-top:10px; font-family:'Cinzel', Georgia, serif; font-size:13px; letter-spacing:2px; color:var(--gold); font-style:normal}
  .wp .cta-btn{display:inline-block; background:linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #C9A84C 100%); color:var(--navy);
    font-family:'Cinzel', Georgia, serif; font-size:1rem; font-weight:700; letter-spacing:2px; text-transform:uppercase;
    padding:18px 48px; border-radius:4px; text-decoration:none; box-shadow:0 4px 30px rgba(201,168,76,.4);
    transition:transform .2s, box-shadow .2s; cursor:pointer; border:none}
  .wp .cta-btn:hover{transform:translateY(-2px); box-shadow:0 8px 40px rgba(201,168,76,.6)}
  .wp .price-tag{margin-top:16px; font-family:'Cinzel', Georgia, serif; font-size:1.5rem; color:var(--gold-light); font-weight:700}
  .wp .price-tag span{font-size:.9rem; color:rgba(255,255,255,.5); font-family:'EB Garamond', Georgia, serif; font-weight:400; display:block; margin-top:4px}

  /* what is */
  .wp .what-is-grid{display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:24px; margin-top:48px}
  .wp .what-card{background:var(--navy-card); border:1px solid rgba(201,168,76,.2); border-radius:12px; padding:32px 24px; text-align:center;
    transition:border-color .3s, transform .3s}
  .wp .what-card:hover{border-color:var(--gold); transform:translateY(-4px)}
  .wp .what-card .icon{font-size:2rem; margin-bottom:16px}
  .wp .what-card h3{font-family:'Cinzel', Georgia, serif; font-size:1rem; color:var(--gold-light); margin-bottom:10px; letter-spacing:1px}
  .wp .what-card p{font-size:.95rem; color:rgba(250,243,224,.8)}

  /* inside the app */
  .wp .app-section{background:rgba(201,168,76,.03); border-top:1px solid rgba(201,168,76,.1); border-bottom:1px solid rgba(201,168,76,.1)}
  .wp .course-list{list-style:none; max-width:640px; margin:0 auto}
  .wp .course-item{display:flex; align-items:flex-start; gap:20px; padding:24px 0; border-bottom:1px solid rgba(201,168,76,.12)}
  .wp .course-item:last-child{border-bottom:none}
  .wp .course-icon{width:48px; height:48px; flex-shrink:0; background:rgba(201,168,76,.12); border:1px solid rgba(201,168,76,.3);
    border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:1.3rem}
  .wp .course-info h3{font-family:'Cinzel', Georgia, serif; font-size:.95rem; color:var(--gold-light); margin-bottom:4px; letter-spacing:1px}
  .wp .course-info p{font-size:.9rem; color:rgba(250,243,224,.7)}

  /* features */
  .wp .features-grid{display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:20px}
  .wp .feature-item{display:flex; gap:16px; align-items:flex-start; background:var(--navy-card); border:1px solid rgba(201,168,76,.15); border-radius:10px; padding:20px}
  .wp .feature-icon{font-size:1.4rem; flex-shrink:0; margin-top:2px}
  .wp .feature-info h4{font-family:'Cinzel', Georgia, serif; font-size:.9rem; color:var(--gold); margin-bottom:4px; letter-spacing:1px}
  .wp .feature-info p{font-size:.9rem; color:rgba(250,243,224,.75)}

  /* delivery */
  .wp .delivery-box{max-width:600px; margin:0 auto; background:var(--navy-card); border:1px solid rgba(201,168,76,.3); border-radius:16px; padding:40px; text-align:center}
  .wp .delivery-icon{font-size:3rem; margin-bottom:20px}
  .wp .delivery-box h3{font-family:'Cinzel', Georgia, serif; font-size:1.1rem; color:var(--gold-light); margin-bottom:16px; letter-spacing:1px}
  .wp .delivery-steps{list-style:none; text-align:left; margin-top:24px}
  .wp .delivery-steps li{display:flex; align-items:flex-start; gap:14px; padding:10px 0; border-bottom:1px solid rgba(201,168,76,.1); font-size:.95rem; color:rgba(250,243,224,.85)}
  .wp .delivery-steps li:last-child{border-bottom:none}
  .wp .step-num{width:28px; height:28px; flex-shrink:0; background:rgba(201,168,76,.15); border:1px solid var(--gold); border-radius:50%;
    display:flex; align-items:center; justify-content:center; font-family:'Cinzel', Georgia, serif; font-size:.75rem; color:var(--gold); font-weight:700}

  /* refund */
  .wp .refund-section{background:rgba(201,168,76,.04); border-top:1px solid rgba(201,168,76,.1); border-bottom:1px solid rgba(201,168,76,.1)}
  .wp .refund-box{max-width:600px; margin:0 auto; background:var(--navy-card); border:2px solid var(--gold); border-radius:16px; padding:40px; text-align:center}
  .wp .refund-badge{width:100px; height:100px; border-radius:50%; background:linear-gradient(135deg, #C9A84C, #E8C97A); display:flex; flex-direction:column;
    align-items:center; justify-content:center; margin:0 auto 24px; box-shadow:0 0 30px rgba(201,168,76,.4)}
  .wp .refund-badge .days{font-family:'Cinzel Decorative', 'Cinzel', Georgia, serif; font-size:1.6rem; font-weight:700; color:var(--navy); line-height:1}
  .wp .refund-badge .days-label{font-family:'Cinzel', Georgia, serif; font-size:.6rem; letter-spacing:2px; color:var(--navy); text-transform:uppercase}
  .wp .refund-box h3{font-family:'Cinzel', Georgia, serif; font-size:1.2rem; color:var(--gold-light); margin-bottom:16px; letter-spacing:1px}
  .wp .refund-box p{color:rgba(250,243,224,.85); font-size:.95rem}
  .wp .refund-note{margin-top:16px; font-size:.85rem; color:rgba(255,255,255,.45); font-family:'Cinzel', Georgia, serif; letter-spacing:1px}

  /* pricing */
  .wp .pricing-section{text-align:center}
  .wp .pricing-box{max-width:480px; margin:0 auto; background:var(--navy-card); border:1px solid rgba(201,168,76,.3); border-radius:16px; padding:48px 40px}
  .wp .price-display{font-family:'Cinzel Decorative', 'Cinzel', Georgia, serif; font-size:3.5rem; color:var(--gold-light); font-weight:700; line-height:1; margin-bottom:4px}
  .wp .price-type{font-family:'Cinzel', Georgia, serif; font-size:.85rem; letter-spacing:3px; color:rgba(255,255,255,.5); text-transform:uppercase; margin-bottom:32px}
  .wp .pricing-perks{list-style:none; margin-bottom:36px; text-align:left}
  .wp .pricing-perks li{display:flex; align-items:center; gap:10px; padding:8px 0; font-size:.95rem; color:rgba(250,243,224,.85); border-bottom:1px solid rgba(201,168,76,.08)}
  .wp .pricing-perks li:last-child{border-bottom:none}
  .wp .check{color:var(--gold); font-size:1rem}
  .wp .cta-full{width:100%; text-align:center; display:block}
  .wp .secure-note{margin-top:16px; font-size:.82rem; color:rgba(255,255,255,.4); font-family:'Cinzel', Georgia, serif; letter-spacing:1px}

  /* footer */
  .wp footer{background:var(--navy-mid); border-top:1px solid rgba(201,168,76,.15); padding:48px 24px 32px; text-align:center}
  .wp .footer-logo{font-family:'Cinzel Decorative', 'Cinzel', Georgia, serif; font-size:1.2rem; color:var(--gold); margin-bottom:24px}
  .wp .footer-links{display:flex; flex-wrap:wrap; justify-content:center; gap:24px; margin-bottom:24px}
  .wp .footer-links a{color:rgba(250,243,224,.5); font-size:.85rem; text-decoration:none; font-family:'Cinzel', Georgia, serif; letter-spacing:1px; transition:color .2s}
  .wp .footer-links a:hover{color:var(--gold)}
  .wp .footer-disc{max-width:640px; margin:0 auto 24px; font-size:.85rem; color:rgba(255,255,255,.4); line-height:1.6}
  .wp .footer-copy{color:rgba(255,255,255,.25); font-size:.8rem; font-family:'Cinzel', Georgia, serif; letter-spacing:1px}

  /* responsive */
  @media (max-width:768px){
    .wp{font-size:16px}
    .wp .container{padding:0 16px}
    .wp section{padding:48px 0}
    .wp .hero{padding:48px 16px 36px}
    .wp .logo{width:150px; height:150px; margin-bottom:24px}
    .wp .what-is-grid{grid-template-columns:1fr; gap:16px}
    .wp .what-card{padding:24px 20px}
    .wp .course-item{gap:14px; padding:18px 0}
    .wp .course-icon{width:40px; height:40px; font-size:1.1rem}
    .wp .features-grid{grid-template-columns:1fr; gap:14px}
    .wp .feature-item{padding:16px}
    .wp .delivery-box{padding:24px 16px}
    .wp .delivery-steps li{font-size:.9rem; gap:10px}
    .wp .refund-box{padding:24px 16px}
    .wp .refund-badge{width:85px; height:85px}
    .wp .refund-badge .days{font-size:1.3rem}
    .wp .pricing-box{padding:28px 16px}
    .wp .price-display{font-size:2.8rem}
    .wp .pricing-perks li{font-size:.88rem}
    .wp .cta-btn{padding:16px 28px; font-size:.9rem; letter-spacing:1px}
    .wp .footer-links{gap:14px}
    .wp .footer-links a{font-size:.78rem}
  }
  @media (max-width:400px){
    .wp h2{font-size:1.2rem}
    .wp h1{font-size:1.8rem}
    .wp .price-display{font-size:2.4rem}
    .wp .footer-links{flex-direction:column; gap:10px}
  }
`;

const BODY = `
  <div class="stars"></div>
  <div class="page">

    <!-- HERO -->
    <section class="hero">
      <div class="container">
        <img src="${LOGO}" alt="The Sacred Prayer" class="logo" width="200" height="200">
        <p class="hero-pre">Introducing</p>
        <h1>The Sacred Prayer</h1>
        <p class="hero-subtitle">A daily spiritual companion that brings you closer to God — through prayer, Scripture, and wisdom — every single day.</p>
        <div class="verse-box">
          "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God."
          <span class="verse-ref">— Philippians 4:6</span>
        </div>
        <a href="${CHECKOUT}" class="cta-btn" rel="noopener">Start My Prayer Journey — $37</a>
        <div class="price-tag">One-Time Payment · $37<span>Instant Digital Access via App</span></div>
      </div>
    </section>

    <!-- WHAT IS IT -->
    <section>
      <div class="container">
        <p class="section-label">What Is The Sacred Prayer?</p>
        <h2>Your Daily Portal to God's Presence</h2>
        <p class="lead">The Sacred Prayer is a digital app that delivers a complete spiritual experience — prayers, biblical teachings, daily reflections, and wisdom rooted in Scripture — all in one place, accessible from any device.</p>
        <div class="what-is-grid">
          <div class="what-card"><div class="icon">🙏</div><h3>Daily Prayer</h3><p>A new, Scripture-anchored prayer every day to guide your morning with purpose and peace.</p></div>
          <div class="what-card"><div class="icon">📖</div><h3>Biblical Wisdom</h3><p>Courses and teachings rooted in God's Word to deepen your understanding and faith.</p></div>
          <div class="what-card"><div class="icon">✨</div><h3>Spiritual Growth</h3><p>Structured programs designed to help you grow stronger in your walk with God.</p></div>
          <div class="what-card"><div class="icon">🎁</div><h3>Exclusive Bonuses</h3><p>Daily affirmations, morning rituals, and evening reflections to transform your spiritual life.</p></div>
        </div>
      </div>
    </section>

    <!-- INSIDE THE APP -->
    <section class="app-section">
      <div class="container">
        <p class="section-label">Inside the App</p>
        <h2>Everything Included in Your Access</h2>
        <p class="lead">When you join The Sacred Prayer, you get full access to a rich library of spiritual content — organized, updated, and designed for daily use.</p>
        <ul class="course-list">
          <li class="course-item"><div class="course-icon">📜</div><div class="course-info"><h3>The Manuscript of Solomon</h3><p>The main course — wisdom and spiritual growth aligned with the Word of God, drawing from Solomon's timeless teachings.</p></div></li>
          <li class="course-item"><div class="course-icon">✦</div><div class="course-info"><h3>The Royal Codex — The Circle of Clarity</h3><p>A program focused on spiritual clarity, helping you align your mind and heart with God's purpose for your life.</p></div></li>
          <li class="course-item"><div class="course-icon">🎵</div><div class="course-info"><h3>The Ascension Frequencies — The Path of Discipline</h3><p>Guided audio teachings on the discipline of faith and the path of spiritual ascension through God's Word.</p></div></li>
          <li class="course-item"><div class="course-icon">📋</div><div class="course-info"><h3>The Pocket Codex</h3><p>A portable collection of prayers for strength, clarity, and spiritual advancement — available wherever you go.</p></div></li>
          <li class="course-item"><div class="course-icon">🙏</div><div class="course-info"><h3>Daily Prayers — Updated Every Day</h3><p>A new prayer each morning, paired with a Scripture reference and daily reflection to anchor your day in God's presence.</p></div></li>
          <li class="course-item"><div class="course-icon">🎁</div><div class="course-info"><h3>Exclusive Bonus Content</h3><p>Daily affirmations, Morning Focus Ritual, Evening Reflection practice, and additional sacred tools for your transformation.</p></div></li>
        </ul>
      </div>
    </section>

    <!-- FEATURES -->
    <section>
      <div class="container">
        <p class="section-label">Why The Sacred Prayer?</p>
        <h2>A Complete Spiritual Experience</h2>
        <p class="lead">Everything you need to build a consistent, meaningful prayer life — in one beautifully designed app.</p>
        <div class="features-grid">
          <div class="feature-item"><div class="feature-icon">📅</div><div class="feature-info"><h4>Daily Updated Content</h4><p>New prayers and reflections every day keep your spiritual practice fresh and alive.</p></div></div>
          <div class="feature-item"><div class="feature-icon">📱</div><div class="feature-info"><h4>Access From Any Device</h4><p>Log in from your phone, tablet, or computer — your spiritual companion is always with you.</p></div></div>
          <div class="feature-item"><div class="feature-icon">📖</div><div class="feature-info"><h4>Scripture-Based</h4><p>Every prayer, teaching, and reflection is rooted in the Word of God.</p></div></div>
          <div class="feature-item"><div class="feature-icon">🌅</div><div class="feature-info"><h4>Morning &amp; Evening Practices</h4><p>Guided rituals for the start and end of your day to keep you centered in faith.</p></div></div>
          <div class="feature-item"><div class="feature-icon">✦</div><div class="feature-info"><h4>Monthly Themes</h4><p>Each month brings a new spiritual focus — from trust and stability to clarity and purpose.</p></div></div>
          <div class="feature-item"><div class="feature-icon">🎯</div><div class="feature-info"><h4>Structured Programs</h4><p>Step-by-step courses designed for real spiritual growth, not just inspiration.</p></div></div>
        </div>
      </div>
    </section>

    <!-- HOW YOU RECEIVE IT -->
    <section class="app-section">
      <div class="container">
        <p class="section-label">How It Works</p>
        <h2>Your Access Is Instant &amp; Digital</h2>
        <p class="lead">The Sacred Prayer is delivered <strong>100% digitally</strong> through a secure online app — no physical product, no downloads, no waiting.</p>
        <div class="delivery-box">
          <div class="delivery-icon">📲</div>
          <h3>How You Receive Access</h3>
          <p>After your purchase is confirmed, you will receive your login credentials by email. Simply use them to log into The Sacred Prayer app from any browser or device and begin your journey immediately.</p>
          <ul class="delivery-steps">
            <li><div class="step-num">1</div> Complete your secure checkout</li>
            <li><div class="step-num">2</div> Receive your access credentials by email instantly</li>
            <li><div class="step-num">3</div> Log in to the app from any device</li>
            <li><div class="step-num">4</div> Start your first Daily Prayer today</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- REFUND -->
    <section class="refund-section">
      <div class="container">
        <p class="section-label">Our Promise to You</p>
        <h2>60-Day Money-Back Guarantee</h2>
        <div class="refund-box">
          <div class="refund-badge"><span class="days">60</span><span class="days-label">Day Guarantee</span></div>
          <h3>Try It Completely Risk-Free</h3>
          <p>We stand behind The Sacred Prayer with a full <strong>60-day money-back guarantee</strong>. If for any reason you are not completely satisfied within 60 days of your purchase, simply contact our support team and you will receive a full refund — no questions asked. Your investment is fully protected.</p>
          <p class="refund-note">Refunds are processed within the 60-day refund period, beginning on the date of purchase.</p>
        </div>
      </div>
    </section>

    <!-- PRICING / FINAL CTA -->
    <section class="pricing-section">
      <div class="container">
        <p class="section-label">Get Started Today</p>
        <h2>One Price. A Life of Prayer.</h2>
        <p class="lead">Everything included. No subscriptions. No hidden fees. Just one simple investment in your spiritual life.</p>
        <div class="pricing-box">
          <div class="price-display">$37</div>
          <div class="price-type">One-Time Payment</div>
          <ul class="pricing-perks">
            <li><span class="check">✦</span> The Manuscript of Solomon (Main Course)</li>
            <li><span class="check">✦</span> The Royal Codex — The Circle of Clarity</li>
            <li><span class="check">✦</span> The Ascension Frequencies — The Path of Discipline</li>
            <li><span class="check">✦</span> The Pocket Codex — Prayers for Strength &amp; Clarity</li>
            <li><span class="check">✦</span> Daily Prayers — Updated Every Day</li>
            <li><span class="check">✦</span> Daily Affirmations &amp; Bonus Practices</li>
            <li><span class="check">✦</span> Morning &amp; Evening Spiritual Rituals</li>
            <li><span class="check">✦</span> Instant Digital Access via App</li>
            <li><span class="check">✦</span> 60-Day Money-Back Guarantee</li>
          </ul>
          <a href="${CHECKOUT}" class="cta-btn cta-full" rel="noopener">Yes — I Want Access Now</a>
          <p class="secure-note">🔒 Secure Checkout · Instant Digital Delivery</p>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer>
      <div class="footer-logo">The Sacred Prayer</div>
      <div class="footer-links">
        <a href="https://spectacularbeliefs.com/privacy-policy.html" rel="noopener">Privacy Policy</a>
        <a href="https://spectacularbeliefs.com/terms-of-service.html" rel="noopener">Terms of Service</a>
        <a href="mailto:support@spectacularbelief.com">Contact Us</a>
        <a href="https://spectacularbeliefs.com/terms-of-service.html" rel="noopener">Refund Policy</a>
      </div>
      <p class="footer-disc">The Sacred Prayer is a digital product delivered via online app access. All content is intended for personal spiritual development. Results may vary. This product is not affiliated with any specific church or denomination.</p>
      <p class="footer-copy">© 2026 The Sacred Prayer. All rights reserved.</p>
    </footer>

  </div>
`;

export default function WhitePage() {
  return (
    <div className="wp">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </div>
  );
}
