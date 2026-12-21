const replies = {
  yes: {
    headline: 'Lovely! Send your “Yes” to the couple.',
    message: 'Yes! I’ll be there to celebrate with you both. 💛',
  },
  'very-yes': {
    headline: 'That’s a very good yes. Send it to the couple!',
    message: 'Very yes! Count me in. I’m already practicing my happy tears. 💛',
  },
};

const choices = document.querySelectorAll('.rsvp-buttons button');
const response = document.getElementById('rsvp-reply');
const feedback = document.getElementById('rsvp-message');
const sendReply = document.getElementById('send-reply');
const copyReply = document.getElementById('copy-reply');
const copyStatus = document.getElementById('copy-status');
const replyText = document.getElementById('reply-text');
const confetti = document.getElementById('confetti');
const whatsapp = wedding.rsvpWhatsApp.replace(/\D/g, '');
const hasWhatsApp = /^[1-9]\d{6,14}$/.test(whatsapp);
let selectedReply = null;

for (const choice of choices) {
  choice.addEventListener('click', () => {
    selectedReply = replies[choice.value];
    for (const button of choices) button.setAttribute('aria-pressed', String(button === choice));

    response.hidden = false;
    feedback.textContent = selectedReply.headline;
    copyStatus.textContent = '';
    replyText.hidden = true;
    replyText.value = selectedReply.message;
    if (hasWhatsApp) {
      sendReply.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(selectedReply.message)}`;
      sendReply.hidden = false;
    }
    celebrate(choice);
  });
}

copyReply.addEventListener('click', async () => {
  const reply = selectedReply;
  if (!reply) return;

  try {
    await navigator.clipboard.writeText(reply.message);
    if (reply !== selectedReply) return;
    replyText.hidden = true;
    copyStatus.textContent = 'Copied! Paste it into your chat with the couple.';
  } catch {
    if (reply !== selectedReply) return;
    replyText.hidden = false;
    replyText.focus();
    replyText.select();
    copyStatus.textContent = 'Your reply is ready to copy and paste into your chat.';
  }
});

function celebrate(button) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const bounds = confetti.getBoundingClientRect();
  const origin = button.getBoundingClientRect();
  const centerX = `${origin.left + origin.width / 2 - bounds.left}px`;
  const centerY = `${origin.top + origin.height / 2 - bounds.top}px`;
  const colors = ['#f5b9ba', '#ffe2a6', '#fff5df', '#eb8594', '#e49e81'];
  const particles = document.createDocumentFragment();

  for (let index = 0; index < 22; index += 1) {
    const piece = document.createElement('i');
    piece.className = 'particle';
    piece.style.setProperty('--start-x', centerX);
    piece.style.setProperty('--start-y', centerY);
    piece.style.setProperty('--dx', `${Math.round(-105 + Math.random() * 210)}px`);
    piece.style.setProperty('--dy', `${Math.round(-25 - Math.random() * 125)}px`);
    piece.style.setProperty('--spin', `${Math.round(-240 + Math.random() * 480)}deg`);
    piece.style.setProperty('--color', colors[index % colors.length]);
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
    particles.append(piece);
  }

  confetti.replaceChildren(particles);
}
