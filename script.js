document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? '×' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const liveWord = document.querySelector('.live-word[data-words]');
  if (liveWord && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const words = liveWord.dataset.words.split('|');
    let wordIndex = 0;
    window.setInterval(() => {
      liveWord.classList.add('is-changing');
      window.setTimeout(() => {
        wordIndex = (wordIndex + 1) % words.length;
        liveWord.textContent = words[wordIndex];
        liveWord.classList.remove('is-changing');
      }, 280);
    }, 2600);
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('in-view'));

  const backTop = document.querySelector('.back-top');
  const updateTop = () => { if (backTop) backTop.classList.toggle('visible', window.scrollY > 350); };
  window.addEventListener('scroll', updateTop, { passive: true });
  updateTop();
  if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const chat = document.getElementById('chatWidget');
  const chatToggle = document.querySelector('.chat-toggle');
  const chatClose = document.querySelector('.chat-close');
  if (chat && chatToggle) {
    chatToggle.addEventListener('click', () => chat.classList.toggle('open'));
    if (chatClose) chatClose.addEventListener('click', () => chat.classList.remove('open'));
    const answers = {
      modules: 'Explore Production, Inventory, Sales, Purchase, Finance and Quality on the Modules page.',
      demo: 'Open Contact and use the demo request form to share your details.',
      solutions: 'Visit Solutions to explore connected workflows and business capabilities.'
    };
    chat.querySelectorAll('[data-chat]').forEach(button => button.addEventListener('click', () => {
      const answer = document.getElementById('chatAnswer');
      if (answer) answer.textContent = answers[button.dataset.chat] || 'Explore the website to learn more.';
    }));
  }


  document.querySelectorAll('[data-read-more]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.readMore;
      const panel = document.getElementById(`insight-detail-${id}`);
      if (panel) { panel.hidden = false; button.setAttribute('aria-expanded', 'true'); button.hidden = true; }
    });
  });
  document.querySelectorAll('[data-read-less]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.readLess;
      const panel = document.getElementById(`insight-detail-${id}`);
      const more = document.querySelector(`[data-read-more="${id}"]`);
      if (panel) panel.hidden = true;
      if (more) { more.hidden = false; more.setAttribute('aria-expanded', 'false'); }
    });
  });

  document.querySelectorAll('[data-module]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-module]').forEach(item => item.classList.remove('selected'));
      button.classList.add('selected');
      const detail = document.getElementById('moduleDetail');
      if (detail) { detail.replaceChildren(); const heading = document.createElement('b'); heading.textContent = button.dataset.module; const paragraph = document.createElement('p'); paragraph.textContent = button.dataset.description; detail.append(heading, paragraph); }
    });
  });

  // Interactive workflow hub: keep the explanation hidden until a service is selected.
  const hubNodes = [...document.querySelectorAll('[data-hub]')];
  hubNodes.forEach(button => button.addEventListener('click', () => {
    hubNodes.forEach(item => {
      const selected = item === button;
      item.setAttribute('aria-pressed', String(selected));
      item.classList.toggle('selected', selected);
    });
    const panel = document.getElementById('hubDetail');
    if (panel) {
      const workflows = {
        Production: 'Production planning → work orders → shop-floor progress → output tracking. Connect schedules and production status so teams can follow each order.',
        Inventory: 'Material receipt → stock update → issue to production → finished-goods tracking. Improve visibility of stock movement and material availability.',
        Quality: 'Inspection plan → in-process checks → non-conformance recording → corrective action. Keep quality checkpoints connected to production records.',
        Purchase: 'Purchase request → supplier selection → purchase order → goods receipt. Link procurement activity with stock requirements and supplier records.',
        Sales: 'Customer enquiry → sales order → production coordination → dispatch. Connect customer commitments with fulfilment and delivery status.',
        Finance: 'Operational transactions → cost and invoice records → financial summaries → management reporting. Bring business activity into a clearer reporting view.'
      };
      panel.replaceChildren();
      const heading = document.createElement('strong');
      heading.textContent = button.dataset.hub + ' workflow';
      const paragraph = document.createElement('p');
      paragraph.textContent = workflows[button.dataset.hub] || button.dataset.hubDetail;
      const note = document.createElement('small');
      note.textContent = 'Illustrative workflow concept · Sample information';
      panel.append(heading, paragraph, note);
      panel.hidden = false;
      panel.classList.add('is-visible');
    }
  }));

  // OEE learning calculator (sample inputs only; never connected to live plant data).
  const oeeInputs = [...document.querySelectorAll('[data-oee]')];
  const updateOee = () => {
    const values = oeeInputs.map(input => Number(input.value));
    oeeInputs.forEach(input => {
      const output = document.querySelector(`[data-oee-output="${input.dataset.oee}"]`);
      if (output) output.value = `${input.value}%`;
    });
    const result = document.getElementById('oeeValue');
    if (result) result.textContent = `${(values.reduce((a, b) => a * b, 1) / 10000).toFixed(1)}%`;
  };
  oeeInputs.forEach(input => input.addEventListener('input', updateOee));
  updateOee();

  // Traceability journey explorer.
  document.querySelectorAll('[data-trace]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-trace]').forEach(item => item.classList.toggle('active', item === button));
    const detail = document.getElementById('traceDetail');
    if (detail) detail.textContent = button.dataset.trace;
  }));

  // Contact form is intentionally honest until the owner configures a real endpoint.
  const form = document.getElementById('demoForm');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    const status = document.getElementById('formStatus');
    const config = window.SWOT_SITE_CONFIG || {};
    const payload = Object.fromEntries(new FormData(form).entries());
    if (config.formEndpoint) {
      status.textContent = 'Submitting your request…';
      fetch(config.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(response => { if (!response.ok) throw new Error('Request failed'); status.textContent = 'Thank you. Your request has been submitted.'; form.reset(); })
        .catch(() => { status.textContent = 'We could not submit the form. Please try again later or use the company’s verified contact details.'; });
    } else {
      status.textContent = 'The form is working in demo mode, but no company submission endpoint is configured yet. Your details have not been sent. Please ask the website administrator to configure the approved company form endpoint before publishing.';
    }
  });
});
