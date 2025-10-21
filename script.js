// Interactivity for the Tangerine deepfake info site
document.addEventListener('DOMContentLoaded', () => {
  // Accordion
  document.querySelectorAll('.trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const isOpen = panel.classList.contains('open');
      // close others
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('open'));
      if (!isOpen) panel.classList.add('open');
    });
  });

  // Modal (report) logic - purely client-side simulated
  const modal = document.getElementById('modal');
  const reportBtn = document.getElementById('reportBtn');
  const closeModal = document.getElementById('closeModal');
  const reportForm = document.getElementById('reportForm');
  const reportOutput = document.getElementById('reportOutput');

  reportBtn.addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'false');
  });
  closeModal.addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'true');
    reportOutput.hidden = true;
  });
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
  });

  reportForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = document.getElementById('reportUrl').value;
    const reason = document.getElementById('reason').value;
    const email = document.getElementById('reportEmail').value;
    const report = {
      fecha: new Date().toISOString(),
      url,
      reason,
      contact: email || 'no proporcionado',
      nota: 'Reporte simulado — este sitio no envía datos.'
    };
    reportOutput.textContent = JSON.stringify(report, null, 2);
    reportOutput.hidden = false;
  });

  // Theme toggle (light/dark-ish with tangerine emphasis)
  const themeToggle = document.getElementById('themeToggle');
  let dark = false;
  themeToggle.addEventListener('click', () => {
    dark = !dark;
    if (dark) {
      document.documentElement.style.setProperty('--bg','#1b1a1a');
      document.documentElement.style.setProperty('--muted','#efe7df');
      document.documentElement.style.setProperty('--card','#2a2928');
      document.documentElement.style.setProperty('--accent','#3a2b29');
    } else {
      document.documentElement.style.removeProperty('--bg');
      document.documentElement.style.removeProperty('--muted');
      document.documentElement.style.removeProperty('--card');
      document.documentElement.style.removeProperty('--accent');
    }
  });

  // Learn more auto-scroll
  const learnMore = document.getElementById('learnMore');
  learnMore.addEventListener('click', () => {
    document.getElementById('accordion').scrollIntoView({behavior:'smooth'});
  });
});
