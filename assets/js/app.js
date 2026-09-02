(() => {
  const ORDER_PHONE = '51932375492';
  const ALT_PHONE = '51979079904';
  const money = value => `S/ ${Number(value).toFixed(2)}`;
  const whatsappUrl = message => `https://wa.me/${ORDER_PHONE}?text=${encodeURIComponent(message)}`;
  const genericMessage = 'Hola Agua CHALPON 👋 Quiero realizar un pedido. ¿Me ayudan por favor?';

  ['heroWhatsApp','finalWhatsApp','floatingWhatsApp'].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.href = whatsappUrl(genericMessage);
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const nav = document.getElementById('navRoot');
  const menu = document.getElementById('menuBtn');
  if (nav && menu) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav__links a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }));
  }

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target); // Optional: only animate once
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Parallax Effect
  const parallaxItems = document.querySelectorAll('.js-parallax-item');
  if (parallaxItems.length > 0) {
    document.addEventListener('mousemove', e => {
      const x = (window.innerWidth - e.pageX * 2) / 100;
      const y = (window.innerHeight - e.pageY * 2) / 100;
      
      parallaxItems.forEach(item => {
        const speed = item.dataset.speed || 2;
        item.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    });
  }

  const storyVisual = document.getElementById('storyVisual');
  const story7 = document.getElementById('story7');
  const story20 = document.getElementById('story20');
  const storyCaption = document.getElementById('storyCaption');
  const storySteps = [...document.querySelectorAll('.story-step')];

  if (storyVisual && story7 && story20 && storyCaption && storySteps.length) {
    const storyObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const step = entry.target;
        storySteps.forEach(item => item.classList.remove('is-active'));
        step.classList.add('is-active');
        const product = step.dataset.product;
        const scale = step.dataset.scale || '1';
        storyVisual.style.setProperty('--story-scale', scale);
        if (product === '7') {
          story7.classList.remove('story-product--hidden');
          story20.classList.add('story-product--hidden');
          storyCaption.querySelector('span').textContent = '07 L';
        } else {
          story7.classList.add('story-product--hidden');
          story20.classList.remove('story-product--hidden');
          storyCaption.querySelector('span').textContent = '20 L';
        }
        storyCaption.querySelector('b').textContent = step.dataset.caption || '';
      });
    }, { threshold: 0.55 });
    storySteps.forEach(step => storyObserver.observe(step));
  }

  const ids = ['q7','q20r','q20b','q20m'];
  const prices = { q7:8, q20r:10, q20b:30, q20m:6 };
  const getQty = id => Math.max(0, parseInt(document.getElementById(id)?.value || '0', 10) || 0);

  const updateTotals = () => {
    const q7 = getQty('q7');
    const q20r = getQty('q20r');
    const q20b = getQty('q20b');
    const q20m = getQty('q20m');
    
    if (document.getElementById('sum7')) document.getElementById('sum7').textContent = money(q7 * 8);
    if (document.getElementById('sum20r')) document.getElementById('sum20r').textContent = money(q20r * 10);
    if (document.getElementById('sum20b')) document.getElementById('sum20b').textContent = money(q20b * 30);
    if (document.getElementById('sum20m')) document.getElementById('sum20m').textContent = money(q20m * 6);
    
    if (document.getElementById('grandTotal')) document.getElementById('grandTotal').textContent = money(q7*8 + q20r*10 + q20b*30 + q20m*6);
  };

  ids.forEach(id => {
    const input = document.getElementById(id);
    if (input) input.addEventListener('input', updateTotals);
  });

  document.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.target);
      if (!input) return;
      input.value = Math.max(0, getQty(button.dataset.target) + Number(button.dataset.step));
      updateTotals();
    });
  });

  document.querySelectorAll('.btn-product').forEach(link => {
    link.addEventListener('click', () => {
      const target = link.dataset.target;
      const input = document.getElementById(target);
      if (!input) return;
      input.value = target === 'q20m' ? Math.max(7, getQty(target)) : Math.max(1, getQty(target));
      updateTotals();
    });
  });

  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  };

  const form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const q7 = getQty('q7');
      const q20r = getQty('q20r');
      const q20b = getQty('q20b');
      const q20m = getQty('q20m');
      if (q7 + q20r + q20b + q20m === 0) {
        showToast('Selecciona al menos un producto para continuar.');
        return;
      }
      if (q20m > 0 && q20m < 7) {
        showToast('El precio mayorista aplica desde 7 bidones.');
        document.getElementById('q20m')?.focus();
        return;
      }

      const name = document.getElementById('customerName')?.value.trim() || '-';
      const phone = document.getElementById('customerPhone')?.value.trim() || '-';
      const place = document.getElementById('customerPlace')?.value.trim() || '-';
      const note = document.getElementById('customerNote')?.value.trim() || '';
      const total = q7*8 + q20r*10 + q20b*30 + q20m*6;
      const lines = [
        'Hola Agua CHALPON 👋',
        'Quiero realizar el siguiente pedido:',
        ''
      ];
      if (q7) lines.push(`• ${q7} × 7 L (S/ 8.00) = ${money(q7*8)}`);
      if (q20r) lines.push(`• ${q20r} × 20 L recarga (S/ 10.00) = ${money(q20r*10)}`);
      if (q20b) lines.push(`• ${q20b} × 20 L bidón + agua (S/ 30.00) = ${money(q20b*30)}`);
      if (q20m) lines.push(`• ${q20m} × 20 L mayorista (S/ 6.00) = ${money(q20m*6)}`);
      lines.push('', `Total referencial: ${money(total)}`, '', `Nombre: ${name}`, `Teléfono: ${phone}`, `Ubicación: ${place}`);
      if (note) lines.push(`Referencia: ${note}`);
      lines.push('', 'Por favor, confirmen disponibilidad, delivery y forma de pago. ¡Gracias!');
      window.open(whatsappUrl(lines.join('\n')), '_blank', 'noopener');
    });
  }

  updateTotals();
})();
