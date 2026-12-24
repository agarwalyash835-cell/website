// Page content for grovix.co.in. Every product fact here comes from the products themselves
// (the Cinemity product site and screens, the AIHive site, the Grovix Ebooks catalogue) or from the previous
// grovix.co.in. Do not add figures, customers, partners, awards or team members that cannot be shown to be true.
export function pages({ site, ARR, strataSvg }) {
  const label = (n, t) => `<span class="label"><span class="n">${n}</span>${t}</span>`;
  const C = '/assets/cinemity';
  const cineLogo = (size = 17) => `<span class="cine-logo" style="font-size:${size}px"><img src="${C}/cinemity-mark-80.png" srcset="${C}/cinemity-mark-80.png 1x, ${C}/cinemity-mark-120.png 2x" width="36" height="40" alt=""><span>Cinemity</span></span>`;

  const INTERESTS = [
    ['licensing', 'Content licensing for AI: sample or quote'],
    ['business', 'Business enquiry'],
    ['partnership', 'Technology partnership'],
    ['investment', 'Investment enquiry'],
    ['cinemity', 'Cinemity: demonstration'],
    ['aihive', 'AIHive'],
    ['ebooks', 'Grovix Ebooks: publishing and libraries'],
    ['other', 'Something else'],
  ];
  const form = () => `
<form class="form rv" id="contactForm" novalidate>
  <input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="two">
    <label>Full name<input name="name" required autocomplete="name"></label>
    <label>Work email<input name="email" type="email" required autocomplete="email"></label>
  </div>
  <div class="two">
    <label>Company<input name="company" autocomplete="organization"></label>
    <label>Enquiry<select name="interest">${INTERESTS.map(([k, t]) => `<option data-key="${k}">${t}</option>`).join('')}</select></label>
  </div>
  <label>Message<textarea name="message" required rows="5" placeholder="What are you working on, and how can we help?"></textarea></label>
  <button class="btn btn-primary" type="submit" id="submitBtn">Send enquiry ${ARR}</button>
  <p class="form-note" id="formNote" role="status">We use these details only to reply to you. See the <a href="/privacy-policy/">privacy policy</a>.</p>
</form>`;
  const routes = inPage => `
<div class="routes rv">
  ${[['licensing', 'Content licensing for AI'], ['business', 'Business enquiries'], ['partnership', 'Technology partnerships'], ['investment', 'Investment enquiries'], ['cinemity', 'Product demonstrations']].map(([k, t]) => `<a href="${inPage ? '#contactForm' : '/contact/?interest=' + k}" data-interest="${k}">${t}</a>`).join('')}
</div>`;

  /* ---------- workflow ---------- */
  const FLOW = [
    ['Brief', 'You brief it the way you would brief an agency.', 'Tell the Director the occasion or the goal. Add your logo, product photos and earlier ads, and they are filed into a brand kit that every later step draws on.', 'The planning conversation, the brand kit and the pricing that is shown before any work is made.', 'Language models read and interpret the brief.'],
    ['Script', 'Ideas become a script with voice-over and timings.', 'The Director offers ideas first, then writes a timed script in English, Hindi or another Indian language. Writing the script costs nothing.', 'The script format, shot timings and the handling of Indian languages and scripts.', 'Language models draft the wording.'],
    ['Storyboard', 'Every shot is planned before a frame is made.', 'Each shot is given a camera move, a lens and a lighting set-up, written in the words a film crew uses, and saved with the script.', 'A shot vocabulary of 47 camera moves, 7 lenses and 14 lighting set-ups, and the exact wording each adds to a shot.', 'Language models help sequence the shots.'],
    ['3D blockout', 'Place people and the camera on a floor plan.', 'A grey 3D scene shows what the lens will see. The camera path drawn there becomes a guide that the video model is asked to follow.', 'The browser-based blockout tool and the 3D guide paths, drawn in code.', 'Standard browser graphics. No generated media at this step.'],
    ['Generation', 'The right model for each clip, with a price first.', 'You choose a model per clip, or let Cinemity choose. Jobs are routed to the model, tracked to completion, and re-routed if a route fails. Nothing is spent until you approve.', 'Model orchestration: routing, fallback, job tracking, credit pricing and approval before spend.', 'Image and video generation models from their makers.'],
    ['Edit and sound', 'A full editor in the browser.', 'Cut by the words of the transcript, use one-tap tools, and keep captions, voice and music on their own tracks. It works on a phone as well.', 'The multi-track editor, word-based editing, captions and the timeline.', 'Speech, voice and music models.'],
    ['Checks and sizes', 'Checked before it reaches you, then cut for every format.', 'The film is checked for black frames, missing sections, text that does not fit, sound faults and speech that drifts from the script, then delivered in 9:16, 4:5, 1:1 and 16:9.', 'The automatic checks and the resizing pipeline.', 'Speech recognition, where a check needs it.'],
  ];
  const flow = () => `
<div class="flow rv" data-flow>
  <div class="flow-track" role="tablist" aria-label="Creative workflow">
    ${FLOW.map((s, i) => `<button class="flow-step" role="tab" type="button" aria-selected="${i === 0}" aria-controls="flow-${i}"><small>${String(i + 1).padStart(2, '0')}</small><i class="dot"></i><span>${s[0]}</span></button>`).join('')}
  </div>
  <div class="flow-panel">
    ${FLOW.map((s, i) => `<div class="flow-pane${i === 0 ? ' on' : ''}" id="flow-${i}" role="tabpanel">
      <div class="flow-text"><span class="mono muted">STEP ${String(i + 1).padStart(2, '0')} / 07</span><h3 class="h3">${s[1]}</h3><p>${s[2]}</p></div>
      <div class="flow-side"><div class="own"><h4>Built by Grovix</h4><p>${s[3]}</p></div><div><h4>Third-party technology</h4><p>${s[4]}</p></div></div>
    </div>`).join('')}
  </div>
</div>`;

  /* ---------- Made in Cinemity: clips from the live product site ---------- */
  const CLIPS = { 'fly-in': 'Fly-In', 'giant-in-the-city': 'Giant in the City', 'frozen-rain': 'Frozen Rain', 'splash-crown': 'Splash Crown', 'pop-up-book': 'Pop-Up Book', 'statue-wakes': 'Statue Wakes', 'exploded-view': 'Exploded View', 'anime-opening': 'Anime Opening', 'door-to-anywhere': 'Door to Anywhere', 'ingredient-storm': 'Ingredient Storm', 'street-mic': 'Street Mic', 'rain-confession': 'Rain Confession', 'clay-you': 'Clay You' };
  const clip = (k, cls = '') => `<figure class="clip ${cls}"><img src="${C}/work/${k}.jpg" width="540" height="960" loading="lazy" decoding="async" alt="${CLIPS[k]}: a still from a clip made in Cinemity."><video muted loop playsinline preload="none" data-src="${C}/work/${k}.mp4" aria-hidden="true" tabindex="-1"></video><figcaption>${CLIPS[k]}</figcaption></figure>`;
  const reel = keys => `
<div class="reel rv" role="group" aria-label="Clips made in Cinemity">${keys.map(k => clip(k)).join('')}</div>
<p class="shot-note">Clips made in Cinemity, each from one picture and one prompt. Shown as published on cinemity.ai.</p>`;
  const CINE = 'https://cinemity.ai/';
  const CINE_START = 'https://app.cinemity.ai/login?mode=register';

  const PRINCIPLES = [
    ['Product engineering', 'We build products and run them ourselves. Decisions about architecture, pricing and quality are made by the people who answer for the result.'],
    ['Practical innovation', 'We look for the dull, expensive part of a job and remove it. A feature earns its place when it saves someone real time or money.'],
    ['Design for the person using it', 'A first-time user should be able to make something good. An expert should not be slowed down. We design for both.'],
    ['Responsible use of AI', 'We say which parts are ours and which are third-party models. Our products show the price before any work is made, ask before they spend, and label AI-made media as AI-made.'],
    ['Documented rights', 'What we publish and license comes with its paperwork: who wrote it, who holds the rights and what a licence permits.'],
    ['Test, and write down what failed', 'We test our own claims and keep notes on the results, including the ones that did not work. Limits are stated next to the claim.'],
  ];

  const closing = (inPage) => `
<section class="section closing" id="contact">
  <div class="wrap grid">
    <div class="closing-head">
      ${label('05', 'Contact')}
      <h2 class="h1"><span class="rv-line">Let’s build what</span><span class="rv-line" style="--d:.08s">comes <em class="s">next.</em></span></h2>
      <p class="lede rv">Tell us what you are working on. Whether it is a product demonstration, a partnership or an investment conversation, it reaches the people building the products.</p>
      ${routes(true)}
    </div>
    <div class="closing-form">${form()}</div>
  </div>
</section>`;


  /* ---------- licensing: shared blocks ---------- */
  const E = '/assets/ebooks';
  const COVERS = [['9788116418735', 'Analytical Chemistry'], ['9788118315957', 'Advanced Accounting'], ['9788116418018', 'Central Asia at the Crossroads'], ['9788116418674', 'Amphibian Evolution'], ['9788116418070', 'A Hindi title on crop improvement'], ['9788116418599', 'Electronic Circuit Engineering'], ['9788116418032', 'Education with Purpose'], ['9788116418513', 'Linear Optimisation'], ['9788118315926', 'Environmental Measurement in Practice'], ['9788116418575', 'Afghan Conflict and Diplomacy'], ['9788116418605', 'Agricultural Geography'], ['9788116418001', 'Wonder Begins with Why'], ['9788118315933', 'Chemistry Across Environmental Systems'], ['9788116418049', 'The Fulfilled Teacher']];
  const covers = n => `<div class="covers rv" role="group" aria-label="Titles from the Grovix Ebooks catalogue">${COVERS.slice(0, n).map(([i, t]) => `<img src="${E}/${i}-sm.webp" width="320" height="480" loading="lazy" decoding="async" alt="Cover of ${t}, published by Grovix Ebooks">`).join('')}</div>`;
  const TRUST = [
    ['We are the publisher', 'The books come from our own imprint, Grovix Ebooks, which works directly with the authors. You deal with the rights holder’s publisher, not a reseller or an aggregator of scraped text.'],
    ['Every title can be checked', 'Each book has its own ISBN and a public page with its author, subject, language and year. The whole catalogue can be downloaded as a spreadsheet before you speak to us.'],
    ['Rights documented per title', 'Every title comes with a documented source and rights record, ready for audits, attribution and model cards.'],
    ['Licensed in writing', 'The agreement states the permitted uses, such as training, fine-tuning and evaluation, with scope and duration. Your legal team knows exactly what is allowed.'],
    ['A sample before you commit', 'We send a representative set with full metadata, so you can test it in your own pipeline before any agreement.'],
    ['A registered company', 'You contract with Grovix Ventures Private Limited, a company registered in India with its office in Kolkata.'],
  ];
  const trust = () => `<div class="rows">${TRUST.map((t, i) => `<div class="row rv"><div class="k"><span class="mono">${String(i + 1).padStart(2, '0')}</span><h3 class="h3">${t[0]}</h3></div><div class="v"><p>${t[1]}</p></div></div>`).join('')}</div>`;
  const STEPS = [['Share your brief', 'The subjects, languages, volume and formats your model needs.'], ['Review a sample', 'A representative set with full metadata, to test in your own pipeline.'], ['Agree the licence', 'Clear terms for your use, scope and duration.'], ['Receive the corpus', 'Secure delivery, with ongoing additions if you need them.']];
  const steps = () => `<ol class="steps rv">${STEPS.map((t, i) => `<li><span class="n num">${String(i + 1).padStart(2, '0')}</span><h3>${t[0]}</h3><p>${t[1]}</p></li>`).join('')}</ol>`;

  /* =====================================================  HOME  ===================================================== */
  const home = {
    path: '/',
    title: 'Grovix Ventures · Parent company of Grovix Ebooks, AIHive and Cinemity',
    description: 'Grovix Ventures Private Limited, Kolkata, is the parent company of Grovix Ebooks (publishing and licensed content for AI training), AIHive (business automation) and Cinemity (creative AI).',
    body: `
<section class="hero">
  <canvas class="hero-canvas" data-strata aria-hidden="true"></canvas>
  <div class="wrap">
    <div class="hero-copy">
      ${label('', 'Grovix Ventures · Kolkata, India')}
      <h1 class="display"><span class="rv-line">Publishing, data</span><span class="rv-line" style="--d:.09s">and software,</span><span class="rv-line" style="--d:.18s"><em class="s">under one company.</em></span></h1>
      <p class="lede rv" style="--d:.3s">Grovix Ventures Private Limited is the parent company of Grovix Ebooks, AIHive and Cinemity: three businesses in publishing and licensed content, business automation and creative AI.</p>
      <div class="btn-row rv" style="--d:.4s">
        <a class="btn btn-primary" href="#businesses">Our businesses ${ARR}</a>
        <a class="btn btn-ghost" href="/licensing/">License content for AI</a>
      </div>
    </div>
    <dl class="hero-meta rv" style="--d:.5s">
      <div><dt>Publishing and licensed content</dt><dd><a href="${site.ebooks}">Grovix Ebooks ↗</a></dd></div>
      <div><dt>Business automation</dt><dd><a href="${site.aihive}" target="_blank" rel="noopener">AIHive ↗</a></dd></div>
      <div><dt>Creative AI</dt><dd><a href="https://cinemity.ai/" target="_blank" rel="noopener">Cinemity ↗</a></dd></div>
      <div><dt>Parent company</dt><dd>Grovix Ventures Pvt Ltd, Kolkata</dd></div>
    </dl>
  </div>
</section>

<section class="section paper intro" id="about">
  <div class="wrap grid">
    <div class="intro-head">
      ${label('01', 'About Grovix Ventures Private Limited')}
      <h2 class="h2" style="margin-top:22px"><span class="rv-line">Built in India.</span><span class="rv-line" style="--d:.08s">Designed for <em class="s">the world.</em></span></h2>
      <ol class="since rv">
        <li><span class="num">2005</span><div><b>Grovix Distributor</b><small>The business is established in distribution.</small></div></li>
        <li><span class="num">Since</span><div><b>Publishing, licensing and software</b><small>Activities expand into digital publishing, content licensing and technology.</small></div></li>
        <li><span class="num">2026</span><div><b>Grovix Ventures Private Limited</b><small>Incorporated on 23 May 2026, with its registered office in Kolkata, India.</small></div></li>
      </ol>
    </div>
    <div class="intro-body">
      <p class="statement rv">Established in 2005 as Grovix Distributor, the business has evolved over more than two decades, <span class="dim">expanding beyond traditional distribution into digital publishing, content licensing and technology.</span></p>
      <div class="about-copy rv">
        <p>The business subsequently became Grovix Ventures Private Limited, incorporated on 23 May 2026, with its registered office in Kolkata, India.</p>
        <p>Through its publishing imprint, <a href="${site.ebooks}">Grovix Ebooks</a>, the company works with authors, academicians, researchers and professionals to publish academic, educational and reference books in English and Hindi. Its publications cover a wide range of subjects, including science, technology, agriculture, medicine, commerce, management, history and social sciences.</p>
        <p>The company provides comprehensive publishing services, including manuscript evaluation, editing, typesetting, cover designing, ISBN registration and digital distribution. It also offers digital book collections to universities, colleges, research institutions and libraries.</p>
        <p>Recognising the growing importance of artificial intelligence, Grovix Ventures has diversified into <a href="/licensing/">content licensing for AI training</a>, machine learning and large language models (LLMs). The company provides structured digital content with documented rights, detailed bibliographic information and customised licensing agreements.</p>
        <p>Grovix Ventures also builds its own software. <a href="/products/cinemity/">Cinemity</a> is an AI studio for images, video and 3D: it plans every shot with the user, makes ad films, posters and every size, and checks the work before anything is spent. <a href="/products/#aihive">AIHive</a> is an AI-powered business platform designed to help Indian enterprises manage sales, marketing, customer relationships and business automation.</p>
        <p>With its roots in distribution and a growing presence in digital publishing and technology, Grovix Ventures aims to make knowledge more accessible while creating new opportunities for authors, educational institutions and technology companies.</p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="businesses">
  <div class="wrap">
    <div class="sec-head">
      ${label('02', 'Our businesses')}
      <h2 class="h2"><span class="rv-line">One parent company.</span><span class="rv-line" style="--d:.08s">Three <em class="s">businesses.</em></span></h2>
      <p class="lede rv">Each business has its own name, its own website and its own customers. Grovix Ventures owns and runs all three.</p>
    </div>
    <div class="biz-list">
      <article class="biz rv" id="biz-ebooks">
        <div class="biz-head"><span class="mono">01 · PUBLISHING AND LICENSED CONTENT</span><h3 class="h2">Grovix Ebooks</h3><a class="link" href="${site.ebooks}">ebooks.grovix.co.in ↗</a></div>
        <div class="biz-body"><p>Our publishing imprint. It works with authors, academicians and researchers to publish academic, educational and reference books in English and Hindi, each with its own ISBN, and supplies digital collections to universities and libraries.</p><p>The same catalogue is licensed in writing to AI companies for training, fine-tuning and evaluating models.</p><div class="btn-row"><a class="btn btn-primary btn-sm" href="${site.ebooks}">Visit Grovix Ebooks ↗</a><a class="link" href="/licensing/">Licensing for AI ${ARR}</a></div></div>
        <div class="biz-vis">${covers(5)}</div>
      </article>
      <article class="biz rv" id="biz-aihive">
        <div class="biz-head"><span class="mono">02 · BUSINESS AUTOMATION</span><h3 class="h2">AIHive</h3><a class="link" href="${site.aihive}" target="_blank" rel="noopener">getaihive.in ↗</a></div>
        <div class="biz-body"><p>An AI-powered business platform for Indian enterprises. From one conversation, its assistant builds sales funnels, checkout, a CRM, and WhatsApp and email campaigns, with UPI and GST built in.</p><div class="btn-row"><a class="btn btn-primary btn-sm" href="${site.aihive}" target="_blank" rel="noopener">Visit AIHive ↗</a><a class="link" href="/products/#aihive">More about AIHive ${ARR}</a></div></div>
        <div class="biz-vis"><ul class="biz-chips"><li>Funnels and pages</li><li>Checkout and payments</li><li>CRM</li><li>WhatsApp and email campaigns</li><li>UPI and GST built in</li><li>English and Hinglish</li></ul></div>
      </article>
      <article class="biz rv" id="biz-cinemity">
        <div class="biz-head"><span class="mono">03 · CREATIVE AI</span><h3 class="h2">${cineLogo(26)}</h3><a class="link" href="https://cinemity.ai/" target="_blank" rel="noopener">cinemity.ai ↗</a></div>
        <div class="biz-body"><p>An AI studio for images, video and 3D. Brief it like an agency: it plans every shot, makes the film and every size, and checks the work before anything is spent.</p><div class="btn-row"><a class="btn btn-primary btn-sm" href="https://cinemity.ai/" target="_blank" rel="noopener">Visit Cinemity ↗</a><a class="link" href="/products/cinemity/">More about Cinemity ${ARR}</a></div></div>
        <div class="biz-vis"><div class="trio">${clip('giant-in-the-city')}${clip('splash-crown')}${clip('exploded-view')}</div></div>
      </article>
    </div>
  </div>
</section>

<section class="section bg2" id="licensing">
  <div class="wrap">
    <div class="sec-head">
      ${label('03', 'Licensed content for AI')}
      <h2 class="h2"><span class="rv-line">Training data you can</span><span class="rv-line" style="--d:.08s"><em class="s">stand behind.</em></span></h2>
      <p class="lede rv">Scraped text carries legal and quality risk. We supply book-length, edited content from our own publishing imprint, with the paperwork to match: rights-cleared, licensed in writing, and delivered with metadata on every record.</p>
      <div class="btn-row rv" style="margin-top:30px"><a class="btn btn-primary" href="/contact/?interest=licensing">Request a sample ${ARR}</a><a class="btn btn-ghost" href="/licensing/">How licensing works</a></div>
    </div>
    ${covers(10)}
    <div class="cols-3 rv" style="margin-top:clamp(48px,6vw,80px)">
      <div><span class="mono muted">01</span><h3>${TRUST[0][0]}</h3><p>${TRUST[0][1]}</p></div>
      <div><span class="mono muted">02</span><h3>${TRUST[1][0]}</h3><p>${TRUST[1][1]}</p></div>
      <div><span class="mono muted">03</span><h3>${TRUST[3][0]}</h3><p>${TRUST[3][1]}</p></div>
    </div>
    <div class="btn-row rv" style="margin-top:36px"><a class="link" href="/licensing/">Everything a data buyer can check ${ARR}</a><a class="link" href="${site.ebooks}/catalogue/" target="_blank" rel="noopener">Browse the catalogue ↗</a></div>
  </div>
</section>

<section class="section paper approach">
  <div class="wrap grid">
    <div class="approach-head">
      ${label('04', 'Our approach')}
      <h2 class="h2">How we <em class="s">work.</em></h2>
      <p class="lede">Six commitments that shape what we build and how we describe it.</p>
    </div>
    <div class="approach-list">
      ${PRINCIPLES.map((p, i) => `<article class="principle"><span class="n num">${String(i + 1).padStart(2, '0')}</span><div><h3>${p[0]}</h3><p>${p[1]}</p></div></article>`).join('')}
    </div>
  </div>
</section>
${closing(true)}
<script>(function(){var m={'#topics':1,'#aihive':1,'#faq':1,'#brands':1};if(m[location.hash])location.replace('/products/'+(location.hash==='#brands'?'':location.hash));})();</script>`,
  };

  /* =====================================================  PRODUCTS  ===================================================== */
  const TOPICS = [
    ['Science & Mathematics', 'Physics, chemistry, biology, pure and applied mathematics, statistics.'],
    ['Technology & Computing', 'Programming, software engineering, networks, data science and AI.'],
    ['Business & Finance', 'Economics, accounting, management, marketing and entrepreneurship.'],
    ['Health & Medicine', 'Anatomy, nursing, pharmacology, nutrition and public health.'],
    ['Law & Governance', 'Legal studies, public policy, civics and international relations.'],
    ['Literature & Fiction', 'Novels, short stories, poetry and literary criticism.'],
    ['History & Humanities', 'World and Indian history, philosophy, religion, culture and the arts.'],
    ['Education & Reference', 'Textbooks, exam preparation, guides and self-development.'],
  ];
  const products = {
    path: '/products/',
    title: 'Our businesses · Grovix Ventures',
    description: 'The products of Grovix Ventures: Cinemity, an AI studio for creative production; AIHive, an AI sales platform; and Grovix Ebooks, with content licensing.',
    body: `
<section class="phero"><div class="wrap">${strataSvg(18, 0.4)}
  ${label('', 'Our businesses')}
  <h1 class="h1"><span class="rv-line">Three businesses.</span><span class="rv-line" style="--d:.08s">One parent <em class="s">company.</em></span></h1>
  <p class="lede rv">Grovix Ebooks, AIHive and Cinemity each have their own website and customers. This page says what each one does and where to find it.</p>
</div></section>

<section class="section-tight cine" id="cinemity">
  <div class="wrap">
    <div class="feature">
      <div class="txt">
        <span class="rv">${cineLogo(18)}</span>
        <h2 class="h2 rv">An AI studio for images, video and <em class="s">3D.</em></h2>
        <p class="lede rv">Our creative AI business. Brief it like an agency: it plans every shot, makes the film, the posters and every size, and checks the work before you spend.</p>
        <ul class="ticks rv"><li>Script and storyboard before anything is spent</li><li>47 camera moves, 7 lenses and 14 lighting set-ups</li><li>3D blockout and guide paths</li><li>An editor with captions, voice and music tracks</li><li>English and Indian languages</li></ul>
        <div class="btn-row rv" style="margin-top:30px"><a class="btn btn-accent" href="${CINE}" target="_blank" rel="noopener">Visit cinemity.ai ↗</a><a class="link" href="/products/cinemity/">More about Cinemity ${ARR}</a></div>
      </div>
      <div class="vis trio rv">${clip('ingredient-storm')}${clip('street-mic')}${clip('statue-wakes')}</div>
    </div>
  </div>
</section>

<section class="section" id="aihive">
  <div class="wrap">
    <div class="sec-head">
      ${label('02', 'Business automation')}
      <h2 class="h2 rv">AIHive. Your whole sales team, in <em class="s">one chat.</em></h2>
      <p class="lede rv">Tell its assistant, Hive AI, what you sell. It builds your funnel, checkout, CRM, WhatsApp campaigns and follow-ups, so an owner can get back to running the business. Made for Indian businesses.</p>
    </div>
    <div class="cols-3 rv">
      <div><span class="mono muted">01</span><h3>Funnels and pages</h3><p>Complete funnels, pages, coupons and campaigns from one message, in English or Hinglish, with templates for Indian niches and one-click undo.</p></div>
      <div><span class="mono muted">02</span><h3>Checkout and payments</h3><p>UPI, cards and netbanking with order bumps, upsells and abandoned-cart recovery. Customers pay the business directly, through its own gateway account.</p></div>
      <div><span class="mono muted">03</span><h3>CRM and campaigns</h3><p>Pipelines for different industries, WhatsApp and email campaigns with follow-ups, and leads from marketplaces and lead forms in one inbox.</p></div>
    </div>
    <div class="btn-row rv" style="margin-top:36px"><a class="btn btn-ghost" href="${site.aihive}" target="_blank" rel="noopener">Visit getaihive.in ↗</a><a class="link" href="/contact/?interest=aihive">Ask about AIHive ${ARR}</a></div>
  </div>
</section>

<section class="section paper" id="ebooks">
  <div class="wrap">
    <div class="feature">
      <div class="txt">
        ${label('03', 'Digital publishing')}
        <h2 class="h2 rv">Grovix Ebooks.</h2>
        <p class="lede rv">Our publishing imprint. Academic and professional books by Indian authors, in English and Hindi, each with its own ISBN and a page built for readers, librarians and researchers.</p>
        <ul class="ticks rv"><li>ISBN-13 and ISBN-10 on every title</li><li>Citations in APA, MLA and BibTeX</li><li>Licences for libraries and institutions</li><li>Open to authors with books and articles to publish</li></ul>
        <div class="btn-row rv" style="margin-top:30px"><a class="btn btn-primary" href="${site.ebooks}">Visit Grovix Ebooks ↗</a></div>
      </div>
      <div class="vis rv">
        <p class="statement">Books should be easy to find, easy to cite and easy to read, <span class="dim">on any device, in the language the reader thinks in.</span></p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="licensing">
  <div class="wrap">
    <div class="sec-head">
      ${label('04', 'Licensed content')}
      <h2 class="h2 rv">Every subject, properly <em class="s">licensed.</em></h2>
      <p class="lede rv">Rights-cleared ebooks, licensed in writing for training, fine-tuning and evaluating AI and large language models. License one subject or a custom mix. Every collection carries the same metadata, so you can filter, balance and audit what goes into a model.</p>
    </div>
    <div id="topics" class="rows">
      ${TOPICS.map((t, i) => `<div class="row rv" style="padding-block:22px"><div class="k"><h3 class="h4"><span class="mono muted" style="margin-right:14px">${String(i + 1).padStart(2, '0')}</span>${t[0]}</h3></div><div class="v"><p>${t[1]}</p></div></div>`).join('')}
    </div>
    <div class="split rv">
      <div><h3 class="h3">What shapes a licence</h3><ul>
        <li>Subjects and languages: the collections you need</li>
        <li>Volume: number of titles, or total words and tokens</li>
        <li>Permitted use: research, commercial training, fine-tuning or evaluation</li>
        <li>Exclusivity and term: non-exclusive or exclusive, and for how long</li>
      </ul></div>
      <div><h3 class="h3">What you receive</h3><ul>
        <li>Plain text, JSONL with metadata, EPUB or PDF</li>
        <li>Title, author, subject, language, year, and word and token counts</li>
        <li>A written licence stating the permitted uses</li>
        <li>A representative sample before you commit</li>
      </ul></div>
    </div>
    <div class="btn-row rv" style="margin-top:44px"><a class="btn btn-primary" href="/licensing/">How licensing works ${ARR}</a><a class="link" href="/contact/?interest=licensing">Request a sample</a></div>
  </div>
</section>

<section class="section-tight bg2" id="faq">
  <div class="wrap grid">
    <div style="grid-column:1 / span 4" class="closing-head">${label('', 'Questions')}<h2 class="h2 rv" style="margin-top:22px">Asked often.</h2></div>
    <div style="grid-column:6 / span 7" class="closing-form faq rv">
      <details><summary>How are the products related to Grovix Ventures?</summary><p>Cinemity, AIHive and Grovix Ebooks are products of Grovix Ventures Private Limited. Each has its own site: cinemity.ai, getaihive.in and ebooks.grovix.co.in.</p></details>
      <details><summary>Are the ebooks licensed for AI training?</summary><p>Yes. Each agreement states the permitted uses, such as pre-training, fine-tuning and evaluation, along with scope and duration.</p></details>
      <details><summary>Which formats do you deliver?</summary><p>Plain text, JSONL with metadata, EPUB and PDF. Pre-chunked files can be arranged on request.</p></details>
      <details><summary>How is licence pricing decided?</summary><p>Every licence is quoted on enquiry, based on the subjects, volume, permitted use, exclusivity and delivery you need.</p></details>
      <details><summary>Do you offer exclusive licences?</summary><p>Yes. Exclusive and semi-exclusive terms are available for selected collections, agreed as part of the licence.</p></details>
    </div>
  </div>
</section>`,
  };


  /* =====================================================  LICENSING  ===================================================== */
  const licensing = {
    path: '/licensing/',
    title: 'Licensed content for AI training · Grovix Ventures',
    description: 'Rights-cleared, book-length content from the Grovix Ebooks imprint, licensed in writing for training, fine-tuning and evaluating AI models, with metadata on every record.',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      ['Are the ebooks licensed for AI training?', 'Yes. Each agreement states the permitted uses, such as pre-training, fine-tuning and evaluation, along with scope and duration.'],
      ['Can we see a sample first?', 'Yes. Send us your brief and we will share a representative sample with full metadata before you commit.'],
      ['Which formats do you deliver?', 'Plain text, JSONL with metadata, EPUB and PDF. Pre-chunked files can be arranged on request.'],
    ].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
    body: `
<section class="phero" style="padding-bottom:clamp(40px,5vw,64px)"><div class="wrap">${strataSvg(18, 3.1)}
  ${label('', 'Licensed content for AI')}
  <h1 class="h1"><span class="rv-line">Training data you can</span><span class="rv-line" style="--d:.08s"><em class="s">stand behind.</em></span></h1>
  <p class="lede rv">Rights-cleared, book-length content from our own publishing imprint, licensed in writing for training, fine-tuning and evaluating AI and large language models.</p>
  <div class="btn-row rv" style="margin-top:32px"><a class="btn btn-primary" href="/contact/?interest=licensing">Request a sample ${ARR}</a><a class="btn btn-ghost" href="${site.ebooks}/catalogue/" target="_blank" rel="noopener">Browse the catalogue ↗</a></div>
</div></section>
<section style="padding-bottom:var(--section)"><div class="wrap">${covers(14)}<p class="shot-note">Titles published by Grovix Ebooks. Each has its own ISBN and a public page at ebooks.grovix.co.in.</p></div></section>

<section class="section paper">
  <div class="wrap">
    <div class="sec-head">
      ${label('01', 'Why you can rely on it')}
      <h2 class="h2 rv">Six things your legal and data teams can <em class="s">check.</em></h2>
      <p class="lede rv">Scraped text carries legal and quality risk. We would rather you verify us than take our word.</p>
    </div>
    ${trust()}
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="feature">
      <div class="txt">
        ${label('02', 'What you receive')}
        <h2 class="h2 rv">Clean text, with metadata on every <em class="s">record.</em></h2>
        <p class="lede rv">Edited, book-length text with front matter and page furniture stripped and the chapter structure kept.</p>
        <ul class="ticks rv"><li>Plain text, JSONL with metadata, EPUB or PDF</li><li>Title, author, subject, language, year, and word and token counts</li><li>Encrypted transfer to your cloud bucket, or a secure download</li><li>A manifest and checksums for every batch</li><li>One-off delivery, or ongoing additions</li></ul>
      </div>
      <div class="vis rv">
        <pre class="record" aria-label="Example of the metadata fields on a record"><code><span class="c">// The fields on every record. Values shown are from a published title.</span>
{
  <b>"isbn"</b>: "978-81-16418-73-5",
  <b>"title"</b>: "Analytical Chemistry",
  <b>"author"</b>: "Uma Ghosh",
  <b>"publisher"</b>: "Grovix Ebooks",
  <b>"subject"</b>: "Chemistry",
  <b>"language"</b>: "English",
  <b>"year"</b>: 2026,
  <b>"word_count"</b>: <span class="c">supplied per title</span>,
  <b>"token_count"</b>: <span class="c">supplied per title</span>,
  <b>"text"</b>: <span class="c">"…"</span>
}</code></pre>
      </div>
    </div>
  </div>
</section>

<section class="section bg2">
  <div class="wrap">
    <div class="sec-head">
      ${label('03', 'Subjects and languages')}
      <h2 class="h2 rv">License one subject, or a custom <em class="s">mix.</em></h2>
      <p class="lede rv">Academic, educational and reference books in English and Hindi. Every collection carries the same metadata, so you can filter, balance and audit what goes into a model.</p>
    </div>
    <div class="rows">
      ${TOPICS.map((t, i) => `<div class="row rv" style="padding-block:22px"><div class="k"><h3 class="h4"><span class="mono muted" style="margin-right:14px">${String(i + 1).padStart(2, '0')}</span>${t[0]}</h3></div><div class="v"><p>${t[1]}</p></div></div>`).join('')}
    </div>
  </div>
</section>

<section class="section paper">
  <div class="wrap">
    <div class="sec-head">
      ${label('04', 'The process')}
      <h2 class="h2 rv">From brief to <em class="s">dataset.</em></h2>
    </div>
    ${steps()}
    <div class="split rv">
      <div><h3 class="h3">What shapes a licence</h3><ul>
        <li>Subjects and languages: the collections you need</li>
        <li>Volume: number of titles, or total words and tokens</li>
        <li>Permitted use: research, commercial training, fine-tuning or evaluation</li>
        <li>Exclusivity and term: non-exclusive or exclusive, and for how long</li>
        <li>Format and delivery: one-off or ongoing</li>
      </ul></div>
      <div><h3 class="h3">What we send for due diligence</h3><ul>
        <li>The title list, with ISBNs</li>
        <li>A representative sample with full metadata</li>
        <li>The rights record for the titles in scope</li>
        <li>A draft licence for your legal team</li>
      </ul></div>
    </div>
    <p class="muted rv" style="margin-top:28px;max-width:44em">There are no fixed plans. Each licence is shaped around your project and quoted on enquiry.</p>
  </div>
</section>

<section class="section-tight">
  <div class="wrap grid">
    <div style="grid-column:1 / span 4" class="closing-head">${label('05', 'Questions')}<h2 class="h2 rv" style="margin-top:22px">Asked by data teams.</h2></div>
    <div style="grid-column:6 / span 7" class="closing-form faq rv">
      <details open><summary>Are the ebooks licensed for AI training?</summary><p>Yes. Each agreement states the permitted uses, such as pre-training, fine-tuning and evaluation, along with scope and duration.</p></details>
      <details><summary>Who holds the rights?</summary><p>The titles are published by our own imprint, Grovix Ebooks. The rights record for each title in scope is shared as part of due diligence.</p></details>
      <details><summary>Can we see a sample first?</summary><p>Yes. Send us your brief and we will share a representative sample with full metadata before you commit.</p></details>
      <details><summary>Which formats do you deliver?</summary><p>Plain text, JSONL with metadata, EPUB and PDF. Pre-chunked files can be arranged on request.</p></details>
      <details><summary>How is pricing decided?</summary><p>Every licence is quoted on enquiry, based on the subjects, volume, permitted use, exclusivity and delivery you need.</p></details>
      <details><summary>Do you offer exclusive licences?</summary><p>Yes. Exclusive and semi-exclusive terms are available for selected collections, agreed as part of the licence.</p></details>
      <details><summary>Can we verify the titles ourselves?</summary><p>Yes. Every title has an ISBN and a public page, and the catalogue can be downloaded as a spreadsheet from ebooks.grovix.co.in.</p></details>
    </div>
  </div>
</section>

<section class="section bg2">
  <div class="wrap" style="text-align:center;display:grid;justify-items:center;gap:26px">
    <h2 class="h1"><span class="rv-line">Start with a</span><span class="rv-line" style="--d:.08s"><em class="s">sample.</em></span></h2>
    <p class="lede rv" style="margin:0 auto">Tell us the subjects, languages and volume you need. We reply by email with a representative set and the title list.</p>
    <div class="btn-row rv" style="justify-content:center"><a class="btn btn-primary" href="/contact/?interest=licensing">Request a sample ${ARR}</a><a class="btn btn-ghost" href="mailto:${site.email}">${site.email}</a></div>
  </div>
</section>`,
  };

  /* =====================================================  CINEMITY  ===================================================== */
  const cinemity = {
    path: '/products/cinemity/',
    title: 'Cinemity · One workspace for the entire creative process · Grovix Ventures',
    description: 'Cinemity is an AI studio for images, video and 3D from Grovix Ventures. It plans every shot, makes the film and every size, and checks the work before you spend.',
    bodyClass: 'page-cine',
    body: `
<section class="phero cine" style="padding-bottom:0">
  <div class="wrap">
    <div class="cine-head" style="margin-bottom:clamp(40px,5vw,64px)">
      <span class="rv">${cineLogo(22)}</span>
      <h1 class="h1" style="margin:0;max-width:none"><span class="rv-line">One workspace for the</span><span class="rv-line" style="--d:.08s">entire <em class="s">creative process.</em></span></h1>
      <p class="lede rv">Cinemity is an AI studio for images, video and 3D. Brief it like an agency: it plans every shot, makes the film and every size, and checks the work before you spend.</p>
      <div class="btn-row rv" style="justify-content:center"><a class="btn btn-accent" href="${CINE_START}" target="_blank" rel="noopener">Start in Cinemity ↗</a><a class="btn btn-ghost" href="#demo">See the work</a></div>
      <span class="tag rv"><i></i>Live at cinemity.ai · A product of Grovix Ventures</span>
    </div>
  </div>
</section>
<section class="cine" style="padding-bottom:var(--section)" id="demo"><div class="wrap">${reel(['giant-in-the-city', 'frozen-rain', 'splash-crown', 'pop-up-book', 'statue-wakes', 'exploded-view', 'anime-opening', 'door-to-anywhere'])}</div></section>

<section class="section paper">
  <div class="wrap">
    <div class="sec-head">
      ${label('01', 'The problem')}
      <h2 class="h2"><span class="rv-line">AI made clips cheap.</span><span class="rv-line" style="--d:.08s">It did not make <em class="s">finished work.</em></span></h2>
      <p class="lede rv">Brands need more films than ever, in every size and often in more than one language. A video model returns one clip. Someone still has to write, direct, cut, voice, caption, check and resize, usually in a different tool for each step.</p>
    </div>
    <div class="frag rv">
      <div><h3>A fragmented workflow</h3><div class="chips"><span>Script in a document</span><span>Storyboard in slides</span><span>A prompt box per model</span><span>A separate editor</span><span>A voice tool</span><span>A caption tool</span><span>Manual resizing</span><span>Review by eye</span></div><p>Every hand-off loses context. Costs are known only after the money is spent, and the brand’s look has to be re-explained at every step.</p></div>
      <div><h3>The same job in Cinemity</h3><div class="chips"><span>Brief</span><span>Script</span><span>Storyboard</span><span>3D blockout</span><span>Generation</span><span>Edit and sound</span><span>Checks</span><span>Every size</span></div><p>One brand kit, one plan and one timeline carry through every step. The price is shown before anything is made.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">
      ${label('02', 'The workflow')}
      <h2 class="h2 rv">From a brief to every <em class="s">size.</em></h2>
      <p class="lede rv">One film, followed from the first sentence to the last export. Each step says what Grovix built and where third-party models are used.</p>
    </div>
    ${flow()}
  </div>
</section>

<section class="section bg2">
  <div class="wrap" style="display:grid;gap:var(--section)">
    <div class="feature">
      <div class="txt">
        ${label('03', 'Planning')}
        <h2 class="h2 rv">Not a prompt box. A <em class="s">director.</em></h2>
        <p class="lede rv">The Director plans with you: the occasion and goal, ideas, a brief, a script, a storyboard and a price. Planning is free. Work begins only when you approve it.</p>
        <ul class="ticks rv"><li>Start from an occasion, a product or a goal</li><li>A brand kit built from your logo, product photos and earlier ads</li><li>Scripts in English, Hindi and other Indian languages</li></ul>
      </div>
      <div class="vis plan rv" role="img" aria-label="The Director's plan: occasion and goal, ideas, brief, script, storyboard, price, film, every size">
        <p class="plan-q">“Brief me like you’d brief an agency.”</p>
        <ol>${['Occasion and goal', 'Ideas', 'Brief', 'Script', 'Storyboard', 'Price'].map((t, i) => `<li><span class="mono">${String(i + 1).padStart(2, '0')}</span>${t}<em>free</em></li>`).join('')}<li class="pay"><span class="mono">07</span>Film<em>on approval</em></li><li class="pay"><span class="mono">08</span>Every size<em>on approval</em></li></ol>
      </div>
    </div>
    <div class="feature flip">
      <div class="txt">
        ${label('04', 'Generation')}
        <h2 class="h2 rv">Camera, lens and light, in a crew’s <em class="s">own words.</em></h2>
        <p class="lede rv">Choose a move, a lens and a lighting set-up, and Cinemity adds the exact wording to the shot. Work across several leading video models and pick the one that suits each clip.</p>
        <ul class="ticks rv"><li>Images, posters and video from the same brief</li><li>You choose the model for each clip, with a fallback if a route fails</li><li>The price is shown before anything is made</li></ul>
      </div>
      <div class="vis words rv">
        ${clip('fly-in')}
        <div class="words-card"><h4>The words Cinemity adds to the shot</h4>
          <dl><dt>Camera · Push in</dt><dd>Slow steady push in towards the subject</dd><dt>Lens · 35mm natural</dt><dd>shot on a 35mm lens, natural perspective</dd><dt>Light · Golden hour</dt><dd>warm golden-hour sunlight, long soft shadows</dd></dl>
        </div>
      </div>
    </div>
    <div class="feature">
      <div class="txt">
        ${label('05', '3D previsualisation')}
        <h2 class="h2 rv">Block the scene before a frame is <em class="s">made.</em></h2>
        <p class="lede rv">Place people, props and the camera on a floor plan and see through the lens in grey 3D. The camera path becomes a guide that the video model is asked to follow.</p>
        <ul class="ticks rv"><li>Floor plan and through-the-lens views</li><li>Height, lens and aim set per shot</li><li>The take’s script written out beside the scene</li></ul>
      </div>
      <figure class="figure vis rv"><img src="${C}/blockout.webp" width="1408" height="796" alt="Cinemity 3D blockout with a floor plan, a through-the-lens view and shot notes" loading="lazy"><figcaption>3D blockout. A screen from Cinemity.</figcaption></figure>
    </div>
    <div class="feature flip">
      <div class="txt">
        ${label('06', 'Editing')}
        <h2 class="h2 rv">An editor in the browser, on a phone <em class="s">too.</em></h2>
        <p class="lede rv">Cut by the words of the transcript, use one-tap tools, and keep captions, voice and music on their own tracks.</p>
        <ul class="ticks rv"><li>Edit by the words: click a word to jump, select words to cut</li><li>One-tap tools and templates</li><li>Voice, music and captions on separate tracks</li></ul>
      </div>
      <div class="vis tracks rv" role="img" aria-label="Scenes, voice, music and captions on separate tracks">
        ${[['Scenes', [[0, 22], [23, 20], [44, 30], [75, 25]]], ['Voice', [[2, 34], [40, 26], [70, 24]]], ['Music', [[0, 100]]], ['Captions', [[2, 14], [18, 16], [40, 12], [54, 12], [70, 10], [82, 12]]]].map(([n, segs], r) => `<div class="track"><span class="mono">${n}</span><div>${segs.map(([l, w]) => `<i style="left:${l}%;width:${w}%"></i>`).join('')}</div></div>`).join('')}
        <p class="mono muted">Illustration of the editor’s tracks, drawn in code.</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">
      ${label('07', 'What is different')}
      <h2 class="h2 rv">Four things we built it <em class="s">around.</em></h2>
    </div>
    <div class="rows">
      <div class="row rv"><div class="k"><span class="mono">01</span><h3 class="h3">Control, like a camera crew</h3></div><div class="v"><p>47 camera moves, 7 lenses and 14 lighting set-ups, each written in the words a crew uses. Every move has a grey 3D guide path, and the blockout lets you place people and the camera on a floor plan before a frame is made.</p></div></div>
      <div class="row rv"><div class="k"><span class="mono">02</span><h3 class="h3">Checked before you spend</h3></div><div class="v"><p>Ideas, the script and the storyboard are free. The price shows before a film is made, and Cinemity asks before anything is spent. The film maker checks its own work for black frames, missing sections, text that does not fit, sound faults, and speech against the script.</p></div></div>
      <div class="row rv"><div class="k"><span class="mono">03</span><h3 class="h3">Many models, no lock-in</h3></div><div class="v"><p>Cinemity works across several leading third-party video models. You choose the model for each clip, and jobs are re-routed if a route fails. When a better model arrives, your brand kit, scripts and films stay with you.</p></div></div>
      <div class="row rv"><div class="k"><span class="mono">04</span><h3 class="h3">India first, then the world</h3></div><div class="v"><p>Voices and dubbing in English and Indian languages, with Indian scripts set in proper type. Festivals and seasons are built in as starting points. English is first-class, so the same studio travels.</p></div></div>
    </div>
    <div class="split rv">
      <div><h3 class="h3">Built by Grovix</h3><ul><li>The Director: planning, scripting and storyboarding flow</li><li>The shot vocabulary and the wording it adds to each shot</li><li>The 3D blockout tool and guide paths</li><li>Model routing, fallback, job tracking and pricing</li><li>The browser editor and its timeline</li><li>The automatic checks and the resizing pipeline</li></ul></div>
      <div><h3 class="h3">Third-party technology we integrate</h3><ul><li>Image and video generation models</li><li>Language models</li><li>Speech, voice and music models</li><li>Cloud hosting, storage and payments</li></ul><p class="muted" style="margin-top:20px;font-size:15px">Grovix does not train foundation models. Model names belong to their makers.</p></div>
    </div>
  </div>
</section>

<section class="section paper">
  <div class="wrap">
    <div class="sec-head">
      ${label('08', 'Who it is for')}
      <h2 class="h2 rv">The creative team a brand can <em class="s">brief.</em></h2>
      <p class="lede rv">Four guided ways in, each for a different kind of work. Agencies and in-house teams brief it the way they would brief a crew.</p>
    </div>
    <div class="rows">
      <div class="row door rv"><div class="k">${clip('ingredient-storm','mini')}<div><span class="mono">ADS</span><h3 class="h3">Brands with a product to sell</h3></div></div><div class="v"><p>Paste a link to a product page. Cinemity reads the name, price, photos and reviews, checks the details with you, then offers ideas for ad films, posters and every size.</p></div></div>
      <div class="row door rv"><div class="k">${clip('street-mic','mini')}<div><span class="mono">UGC</span><h3 class="h3">Brands selling on social</h3></div></div><div class="v"><p>Creator-style videos with the real product: testimonials, unboxings, problem and solution, before and after. Each video is priced before it is made and labelled as made with AI.</p></div></div>
      <div class="row door rv"><div class="k">${clip('rain-confession','mini')}<div><span class="mono">DRAMA</span><h3 class="h3">Creators building an audience</h3></div></div><div class="v"><p>Vertical episodic series, with a series bible that keeps faces, places and the look the same from episode to episode.</p></div></div>
      <div class="row door rv"><div class="k">${clip('clay-you','mini')}<div><span class="mono">ANIMATION</span><h3 class="h3">Teams that need motion, fast</h3></div></div><div class="v"><p>Kinetic type, product films, charts and logo reveals, with the exact words, prices and logo on screen.</p></div></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">
      ${label('09', 'Where it stands')}
      <h2 class="h2 rv">Live, and open for <em class="s">sign-up.</em></h2>
      <p class="lede rv">Cinemity is live at cinemity.ai. The clips on this page were made in it. We describe what works today, and we say where our own testing has limits.</p>
    </div>
    <div class="rows">
      <div class="row rv"><div class="k"><span class="tag"><i></i>In the product</span></div><div class="v"><p>The Director and its planning flow, the brand kit, video and image generation across several models, the camera, lens and lighting vocabulary, 3D blockout and guide paths, the editor with captions, voice and music tracks, the four guided ways in, automatic checks and export in four shapes.</p></div></div>
      <div class="row rv"><div class="k"><span class="tag"><i style="background:#F5B544;box-shadow:0 0 8px #F5B544"></i>Still being tested</span></div><div class="v"><p>A film critic that watches and listens to a finished film and reports faults by timestamp. In our test it caught four of five planted faults, missed a jump in the story, and raised false alarms on a deliberate effect. So far it has been tested on our own films, not on customer work.</p></div></div>
      <div class="row rv"><div class="k"><span class="tag">Commercial model</span></div><div class="v"><p>Monthly plans that include credits, and every plan has every model. The price is shown before anything is made, and you are charged on delivery. Plans are sold in India only for now, in rupees. <a class="link" href="https://cinemity.ai/pricing/" target="_blank" rel="noopener">Current pricing ↗</a></p></div></div>
      <div class="row rv"><div class="k"><span class="tag">How we test</span></div><div class="v"><p>We write down what we test, including what failed, and state the limits beside each result. In one test a 3D guide gave an exact camera path on two new moves, and on a third the model ignored the guide and plain words did better. We record both.</p></div></div>
    </div>
  </div>
</section>

<section class="section cine">
  <div class="wrap" style="text-align:center;display:grid;justify-items:center;gap:26px">
    <img class="rv" src="${C}/cinemity-mark-520.webp" width="470" height="520" alt="" style="width:120px;height:auto;filter:drop-shadow(0 0 40px rgba(124,58,237,.55))" loading="lazy">
    <h2 class="h1"><span class="rv-line">Your next film starts</span><span class="rv-line" style="--d:.08s">with a <em class="s">brief.</em></span></h2>
    <p class="lede rv" style="margin:0 auto">Brief the Director, or open a door: Ads, UGC, Drama or Animation. You see the script, the storyboard and the price before anything is spent.</p>
    <div class="btn-row rv" style="justify-content:center"><a class="btn btn-accent" href="${CINE_START}" target="_blank" rel="noopener">Create your Cinemity account ↗</a><a class="btn btn-ghost" href="/contact/?interest=cinemity">Ask for a demonstration</a></div>
    <p class="muted rv" style="font-size:14.5px;margin:8px 0 0">Cinemity is a product of Grovix Ventures Private Limited.</p>
  </div>
</section>`,
  };

  /* =====================================================  TECHNOLOGY  ===================================================== */
  const technology = {
    path: '/technology/',
    title: 'Technology and innovation · Grovix Ventures',
    description: 'How Grovix Ventures builds: multi-model AI orchestration, creative workflow automation, browser-based editing and real-time 3D previsualisation, and where third-party models are used.',
    body: `
<section class="phero"><div class="wrap">${strataSvg(20, 1.3)}
  ${label('', 'Technology and innovation')}
  <h1 class="h1"><span class="rv-line">We engineer the layer</span><span class="rv-line" style="--d:.08s">between a model and <em class="s">finished work.</em></span></h1>
  <p class="lede rv">A generative model returns one output. A business needs a finished, checked, on-brand result at a known price. The software in between is what we build.</p>
</div></section>

<section class="section-tight">
  <div class="wrap">
    <div class="sec-head">
      ${label('01', 'One workflow, end to end')}
      <h2 class="h2 rv">Follow a film through the <em class="s">system.</em></h2>
    </div>
    ${flow()}
  </div>
</section>

<section class="section paper">
  <div class="wrap">
    <div class="sec-head">
      ${label('02', 'Engineering areas')}
      <h2 class="h2 rv">The problems we work <em class="s">on.</em></h2>
    </div>
    <div class="rows">
      <div class="row rv"><div class="k"><span class="mono">01</span><h3 class="h3">Multi-model orchestration</h3></div><div class="v"><p><b>The problem.</b> Models differ in what they do well, what they cost and how often they fail, and the best one changes every few months.</p><p><b>What we built.</b> A routing layer that sends each job to a chosen model, tracks it to completion, falls back when a route fails and prices the work in advance. Products are not tied to one supplier.</p></div></div>
      <div class="row rv"><div class="k"><span class="mono">02</span><h3 class="h3">Creative workflow automation</h3></div><div class="v"><p><b>The problem.</b> Making an ad film means a brief, a script, a storyboard, generation, editing, sound, checks and resizing, normally in separate tools.</p><p><b>What we built.</b> One plan that carries through every step. The brand kit, script and storyboard made at the start drive the generation, the edit and the final sizes.</p></div></div>
      <div class="row rv"><div class="k"><span class="mono">03</span><h3 class="h3">Real-time 3D previsualisation</h3></div><div class="v"><p><b>The problem.</b> Words alone do not always control where a model puts the camera.</p><p><b>What we built.</b> A browser-based 3D blockout: a floor plan, a through-the-lens view and guide paths drawn in code. The guide is passed to the model as a reference for the camera’s path. Our tests record where it helps and where it does not.</p></div></div>
      <div class="row rv"><div class="k"><span class="mono">04</span><h3 class="h3">Browser-based editing</h3></div><div class="v"><p><b>The problem.</b> Generated clips still need cutting, captions, voice and music, which usually means exporting to desktop software.</p><p><b>What we built.</b> A multi-track editor that runs in the browser and on a phone, with editing by the words of the transcript and one-tap tools.</p></div></div>
      <div class="row rv"><div class="k"><span class="mono">05</span><h3 class="h3">Automatic quality checks</h3></div><div class="v"><p><b>The problem.</b> Generated media fails in ways people miss on a quick review: a black frame, a missing section, text that overflows, speech that drifts from the script.</p><p><b>What we built.</b> Checks that run on a finished film before it is delivered, and report faults for correction.</p></div></div>
      <div class="row rv"><div class="k"><span class="mono">06</span><h3 class="h3">Conversational business software</h3></div><div class="v"><p><b>The problem.</b> Small businesses rarely have the staff to set up funnels, checkout, a CRM and campaigns.</p><p><b>What we built.</b> In AIHive, an assistant that carries out those tasks from a message in English or Hinglish, with one-click undo, on top of payments and messaging built for India.</p></div></div>
      <div class="row rv"><div class="k"><span class="mono">07</span><h3 class="h3">Indian languages and scripts</h3></div><div class="v"><p><b>The problem.</b> Many creative tools treat Indian languages as an afterthought, and Indian scripts often render as broken text.</p><p><b>What we built.</b> Scripts, voices, captions and on-screen text that handle Indian languages and their scripts in proper type, in both our software and our publishing.</p></div></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">
      ${label('03', 'What is ours, and what is not')}
      <h2 class="h2 rv">A clear line between our software and other people’s <em class="s">models.</em></h2>
      <p class="lede rv">Grovix does not train foundation models. We build the products, the workflow and the orchestration, and we integrate models made by others. We think customers and partners should be told exactly where that line is.</p>
    </div>
    <div class="split rv" style="margin-top:0">
      <div><h3 class="h3">Developed by Grovix</h3><ul><li>Product applications and their interfaces</li><li>Planning, scripting and storyboarding flows</li><li>Shot vocabulary and prompt construction</li><li>3D blockout and guide rendering</li><li>Model routing, fallback, job tracking and pricing</li><li>Browser editor and timeline</li><li>Automatic checks and multi-size export</li><li>Brand kits and asset handling</li></ul></div>
      <div><h3 class="h3">Integrated from third parties</h3><ul><li>Image and video generation models</li><li>Large language models</li><li>Speech recognition, voice and music models</li><li>Cloud hosting and storage</li><li>Payment gateways and messaging platforms</li></ul></div>
    </div>
  </div>
</section>

<section class="section bg2">
  <div class="wrap">
    <div class="sec-head">
      ${label('04', 'Responsible use of AI')}
      <h2 class="h2 rv">Rules we hold our own products <em class="s">to.</em></h2>
    </div>
    <div class="cols-3 rv">
      <div><span class="mono muted">01</span><h3>Ask before spending</h3><p>The price of a piece of work is shown first, and nothing is made until the user approves it.</p></div>
      <div><span class="mono muted">02</span><h3>Label what is AI-made</h3><p>Creator-style videos made in Cinemity are labelled as made with AI. Our product terms prohibit fake reviews and misleading claims.</p></div>
      <div><span class="mono muted">03</span><h3>License what we use</h3><p>Content we license for AI training is rights-cleared and licensed in writing, with the permitted uses stated.</p></div>
    </div>
    <div class="btn-row rv" style="margin-top:44px"><a class="btn btn-primary" href="/contact/?interest=partnership">Talk to us about a partnership ${ARR}</a><a class="link" href="/products/cinemity/">See it in Cinemity</a></div>
  </div>
</section>`,
  };

  /* =====================================================  ABOUT  ===================================================== */
  const about = {
    path: '/about/',
    title: 'About Grovix · Grovix Ventures',
    description: 'Grovix Ventures Private Limited is an independent technology company based in Kolkata, India, building AI-powered software products for creative production, business automation and digital publishing.',
    body: `
<section class="phero"><div class="wrap">${strataSvg(18, 2.4)}
  ${label('', 'Company')}
  <h1 class="h1"><span class="rv-line">An independent technology</span><span class="rv-line" style="--d:.08s">company from <em class="s">India.</em></span></h1>
  <p class="lede rv">Grovix Ventures Private Limited builds and runs its own software products from Kolkata, for customers in India and abroad.</p>
</div></section>

<section class="section paper">
  <div class="wrap grid">
    <div class="intro-head">${label('01', 'What we do')}</div>
    <div class="intro-body">
      <p class="statement rv">Established in 2005 as Grovix Distributor. <span class="dim">Over more than two decades the business has grown from distribution into digital publishing, content licensing and its own software products. It was incorporated as Grovix Ventures Private Limited on 23 May 2026.</span></p>
      <p class="rv" style="color:var(--ink-2);max-width:36em">Today that means three businesses. Cinemity is an AI studio that plans, makes and checks creative work. AIHive is an AI sales platform for Indian businesses. Grovix Ebooks is a publishing imprint, with a licensing arm that supplies rights-cleared content for AI training.</p>
      <p class="rv" style="color:var(--ink-2);max-width:36em">The products share an approach: use artificial intelligence where it removes real work, keep the person in control of cost and quality, and be plain about what the software can and cannot do.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">${label('02', 'Why now')}<h2 class="h2 rv">The opportunity we <em class="s">see.</em></h2></div>
    <div class="cols-3 rv">
      <div><span class="mono muted">01</span><h3>Demand is rising faster than teams</h3><p>Businesses now need creative work and customer communication in more formats and languages than their teams can produce by hand.</p></div>
      <div><span class="mono muted">02</span><h3>Models are not products</h3><p>Generative models are powerful and widely available. Turning them into dependable, priced, checked work is a software problem, and it is unsolved for most businesses.</p></div>
      <div><span class="mono muted">03</span><h3>India is a strong place to build it</h3><p>Indian businesses are demanding, price-aware and multilingual. Software that serves them well is well prepared for other markets.</p></div>
    </div>
  </div>
</section>

<section class="section bg2">
  <div class="wrap">
    <div class="sec-head">${label('03', 'Where we are going')}<h2 class="h2 rv">Built to <em class="s">scale.</em></h2></div>
    <div class="rows">
      <div class="row rv"><div class="k"><h3 class="h3">Software, sold as a service</h3></div><div class="v"><p>Our products are delivered over the internet, on subscription or priced by use. The same software serves one customer or many, in India or abroad, without being rebuilt for each.</p></div></div>
      <div class="row rv"><div class="k"><h3 class="h3">Built in West Bengal</h3></div><div class="v"><p>Grovix is based in Kolkata. As the products grow, we intend to grow our engineering, design, creative and customer-support work here.</p></div></div>
      <div class="row rv"><div class="k"><h3 class="h3">Independent by design</h3></div><div class="v"><p>Our products work across several model providers, so they improve as models improve and do not depend on any one supplier.</p></div></div>
    </div>
  </div>
</section>

<section class="section paper">
  <div class="wrap grid">
    <div class="intro-head">${label('04', 'Company details')}<h2 class="h2 rv" style="margin-top:22px">The <em class="s">facts.</em></h2></div>
    <div class="intro-body">
      <div class="rows rv">
        <div class="row" style="padding-block:20px"><div class="k"><span class="mono" style="margin:0">Legal name</span></div><div class="v"><p style="color:var(--ink)">${site.legal}</p></div></div>
        <div class="row" style="padding-block:20px"><div class="k"><span class="mono" style="margin:0">Origins</span></div><div class="v"><p style="color:var(--ink)">Established in 2005 as Grovix Distributor</p></div></div>
        <div class="row" style="padding-block:20px"><div class="k"><span class="mono" style="margin:0">Incorporated</span></div><div class="v"><p style="color:var(--ink)">23 May 2026, registered office in Kolkata, India</p></div></div>
        <div class="row" style="padding-block:20px"><div class="k"><span class="mono" style="margin:0">Office</span></div><div class="v"><p style="color:var(--ink)">${site.address.join(', ')}</p></div></div>
        <div class="row" style="padding-block:20px"><div class="k"><span class="mono" style="margin:0">Products</span></div><div class="v"><p style="color:var(--ink)">Cinemity · AIHive · Grovix Ebooks</p></div></div>
        <div class="row" style="padding-block:20px"><div class="k"><span class="mono" style="margin:0">Enquiries</span></div><div class="v"><p style="color:var(--ink)"><a class="link" href="mailto:${site.email}">${site.email}</a></p></div></div>
        <div class="row" style="padding-block:20px"><div class="k"><span class="mono" style="margin:0">Product support</span></div><div class="v"><p style="color:var(--ink)"><a class="link" href="mailto:${site.productSupport}">${site.productSupport}</a></p></div></div>
      </div>
      <div class="btn-row rv" style="margin-top:36px"><a class="btn btn-primary" href="/contact/">Contact us ${ARR}</a><a class="link" href="/products/">Our products</a></div>
    </div>
  </div>
</section>`,
  };

  /* =====================================================  CONTACT  ===================================================== */
  const contact = {
    path: '/contact/',
    title: 'Contact · Grovix Ventures',
    description: 'Contact Grovix Ventures about business enquiries, technology partnerships, investment or a demonstration of Cinemity.',
    body: `
<section class="phero closing" style="padding-bottom:var(--section)">
  <div class="wrap grid">
    <div class="closing-head">
      ${label('', 'Contact')}
      <h1 class="h1"><span class="rv-line">Let’s build what</span><span class="rv-line" style="--d:.08s">comes <em class="s">next.</em></span></h1>
      <p class="lede rv">Choose what your enquiry is about and tell us a little. We reply by email.</p>
      ${routes(true)}
      <div class="rv" style="margin-top:40px;display:grid;gap:22px;color:var(--text-2);font-size:15.5px">
        <div><span class="label" style="margin-bottom:10px">Email</span><br><a class="link" href="mailto:${site.email}" style="color:var(--text)">${site.email}</a></div>
        <div><span class="label" style="margin-bottom:10px">Office</span><address style="font-style:normal;line-height:1.65">${site.legal}<br>${site.address.join('<br>')}</address></div>
        <div><span class="label" style="margin-bottom:10px">Product support</span><br>AIHive accounts: <a class="link" href="mailto:${site.productSupport}" style="color:var(--text)">${site.productSupport}</a></div>
      </div>
    </div>
    <div class="closing-form" style="align-self:start;position:sticky;top:110px">${form()}</div>
  </div>
</section>`,
  };

  /* =====================================================  LEGAL  ===================================================== */
  const UPDATED = '22 December 2026';
  const privacy = {
    path: '/privacy-policy/',
    title: 'Privacy policy · Grovix Ventures',
    description: 'How Grovix Ventures Private Limited handles personal data on grovix.co.in.',
    body: `
<section class="phero" style="padding-bottom:56px"><div class="wrap">${label('', 'Legal')}<h1 class="h1">Privacy <em class="s">policy</em></h1></div></section>
<section class="section-tight paper"><div class="wrap"><div class="prose">
  <p class="updated">Last updated ${UPDATED}</p>
  <p>This policy explains what personal data ${site.legal} (“Grovix”, “we”, “us”) collects through this website, grovix.co.in, why we collect it and what you can do about it. It is written with India’s Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 in mind.</p>
  <p>Our products have their own policies. AIHive and Cinemity accounts are covered by the privacy policy published with those products, and Grovix Ebooks by the information on ebooks.grovix.co.in.</p>
  <h2>Who we are</h2>
  <p>${site.legal}, ${site.address.join(', ')}. Questions about this policy: <a href="mailto:${site.email}">${site.email}</a>.</p>
  <h2>What this website collects</h2>
  <ul>
    <li><b>Enquiries you send.</b> When you use the contact form we receive your name, email address, company (if you give it), the type of enquiry and your message.</li>
    <li><b>Technical logs.</b> Our hosting provider keeps standard server logs, such as IP address, browser, the page requested and the time, for security and to keep the site running.</li>
  </ul>
  <p>This website sets no cookies and loads no analytics or advertising trackers. Its fonts are served from this website, not from a third party.</p>
  <h2>How we use it</h2>
  <ul>
    <li>To read and reply to your enquiry, and to keep a record of our correspondence.</li>
    <li>To keep the website secure and working.</li>
  </ul>
  <p>We do not sell personal data, and we do not use enquiry details for marketing unless you ask us to keep in touch.</p>
  <h2>Who we share it with</h2>
  <p>We share data only with providers that help us run the website, and with authorities when the law requires it.</p>
  <ul>
    <li><b>Vercel</b> hosts the website.</li>
    <li><b>FormSubmit</b> delivers contact-form messages to our inbox.</li>
    <li><b>Google</b> provides the email inbox in which we receive enquiries.</li>
  </ul>
  <p>Some of these providers process data outside India.</p>
  <h2>How long we keep it</h2>
  <p>We keep enquiries for as long as we need them to deal with your request and for our business records, and delete them when they are no longer needed or when you ask us to, unless the law requires us to keep them.</p>
  <h2>Your rights</h2>
  <p>You can ask us for a summary of the personal data we hold about you, ask us to correct or erase it, and withdraw consent you have given. Write to <a href="mailto:${site.email}">${site.email}</a>. If you are not satisfied with our answer, you may complain to the Data Protection Board of India.</p>
  <h2>Children</h2>
  <p>This website is meant for businesses and adults. We do not knowingly collect personal data from children.</p>
  <h2>Changes</h2>
  <p>We will post any change to this policy on this page and update the date at the top.</p>
  <h2>Grievances</h2>
  <p>For any concern about your personal data, write to <a href="mailto:${site.email}">${site.email}</a> with “Privacy” in the subject line.</p>
</div></div></section>`,
  };
  const terms = {
    path: '/terms-and-conditions/',
    title: 'Terms and conditions · Grovix Ventures',
    description: 'The terms that apply to using grovix.co.in, the website of Grovix Ventures Private Limited.',
    body: `
<section class="phero" style="padding-bottom:56px"><div class="wrap">${label('', 'Legal')}<h1 class="h1">Terms and <em class="s">conditions</em></h1></div></section>
<section class="section-tight paper"><div class="wrap"><div class="prose">
  <p class="updated">Last updated ${UPDATED}</p>
  <p>These terms apply to your use of grovix.co.in, the website of ${site.legal} (“Grovix”, “we”, “us”). By using the website you accept them.</p>
  <h2>1. This website</h2>
  <p>This website gives information about Grovix and its products. It does not sell anything directly, and nothing on it is an offer of securities or a solicitation of investment.</p>
  <h2>2. Our products</h2>
  <p>Cinemity, AIHive and Grovix Ebooks are provided under their own terms, published with each product. Where those terms differ from these, the product’s terms apply to your use of that product.</p>
  <h2>3. Information on this website</h2>
  <p>We take care to keep this website accurate. Products change, and descriptions of features, stages of development and availability may be updated without notice. Statements about future plans describe our intentions and are not promises.</p>
  <h2>4. Intellectual property</h2>
  <p>The content of this website, including its text, design, software and the Grovix, Cinemity and AIHive names and marks, belongs to Grovix or its licensors. You may view and share pages for your own information. You may not copy, republish or use the content commercially without our written permission.</p>
  <h2>5. Third-party names and links</h2>
  <p>Names of third-party products and models belong to their owners and are used only to describe what our products work with. Links to other websites are provided for convenience, and we are not responsible for their content.</p>
  <h2>6. Acceptable use</h2>
  <p>You agree not to misuse the website: no attempts to gain unauthorised access, to disrupt it, to scrape it in a way that burdens it, or to send unlawful or misleading messages through the contact form.</p>
  <h2>7. Liability</h2>
  <p>The website is provided as it is. To the extent the law allows, Grovix is not liable for loss arising from the use of, or reliance on, this website. Nothing in these terms limits liability that cannot be limited by law.</p>
  <h2>8. Privacy</h2>
  <p>Our <a href="/privacy-policy/">privacy policy</a> explains how we handle personal data collected through this website.</p>
  <h2>9. Governing law</h2>
  <p>These terms are governed by the laws of India. The courts at Kolkata, West Bengal have jurisdiction over any dispute.</p>
  <h2>10. Changes and contact</h2>
  <p>We may update these terms and will post the new version here. Questions: <a href="mailto:${site.email}">${site.email}</a>.</p>
</div></div></section>`,
  };

  return [home, licensing, products, cinemity, technology, about, contact, privacy, terms];
}
