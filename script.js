const proceduresData = [
  {
    id: 'botox',
    category: 'Facial',
    name: 'Toxina Botulínica (Botox)',
    duration: '40 min',
    price: 'R$ 890,00',
    description: 'Suavização de linhas de expressão na testa, glabela e área dos olhos preservando a naturalidade.'
  },
  {
    id: 'labios',
    category: 'Facial',
    name: 'Preenchimento Labial',
    duration: '50 min',
    price: 'R$ 1.150,00',
    description: 'Contorno, hidratação profunda e volume equilibrado adaptado ao formato individual dos seus lábios.'
  },
  {
    id: 'perfil',
    category: 'Harmonização',
    name: 'Perfiloplastia (Três Pontos)',
    duration: '60 min',
    price: 'R$ 2.400,00',
    description: 'Alinhamento estratégico entre nariz, lábio e queixo para equilíbrio e harmonia completa do perfil.'
  },
  {
    id: 'gluteo',
    category: 'Corporal',
    name: 'Protocolo Glúteo Max',
    duration: '50 min',
    price: 'R$ 650,00',
    description: 'Bioestimulação e firmeza para contorno, volume e melhora da textura da região glútea.'
  },
  {
    id: 'emagrecimento',
    category: 'Corporal',
    name: 'Emagrecimento Saudável',
    duration: '45 min',
    price: 'R$ 480,00',
    description: 'Acompanhamento estético personalizado focado em redução de medidas e metabolismo ativo.'
  },
  {
    id: 'mentoria',
    category: 'Profissional',
    name: 'Mentoria VIP Presencial',
    duration: '4 horas',
    price: 'R$ 1.800,00',
    description: 'Capacitação prática exclusiva para profissionais da estética que buscam segurança e resultados naturais.'
  }
];

const googleReviewsData = [
  {
    author: 'Fabiana Duarte',
    badge: 'Local Guide • 10 avaliações',
    time: '8 meses atrás',
    initial: 'F',
    avatarBg: 'bg-pink-700',
    text: 'Vanessa é super acolhedora, explica tudo com muita calma e o pós procedimento, ela se preocupa em perguntar como estamos, o que nos faz sentir mais confiança ainda nos serviços dela.',
    ownerReply: null
  },
  {
    author: 'Janaina Mahlke',
    badge: '3 avaliações',
    time: '10 meses atrás',
    initial: 'J',
    avatarBg: 'bg-slate-600',
    text: 'Foi maravilhosa. Fiquei muito satisfeita. Fui em dois profissionais que não fizeram o preenchimento porque meu lábio era muito pequeno. Já na estética da Vanessa Feitosa, ela fez o preenchimento e o resultado ficou do jeito que eu queria, natural e com o volume adequado. Perfeito!',
    ownerReply: 'Fico muito feliz em poder atender você, e ainda conseguir atender sua expectativa, lhe entregando o resultado desejado 😍'
  },
  {
    author: 'Hellen Ribeiro',
    badge: '1 avaliação',
    time: '4 meses atrás',
    initial: 'H',
    avatarBg: 'bg-amber-700',
    text: 'Recepção maravilhosa, atendimento único e diferenciado. Eu amei já quero voltar ❤️',
    ownerReply: null
  },
  {
    author: 'Milena Isabell Mosqueda',
    badge: '1 avaliação',
    time: '9 meses atrás',
    initial: 'M',
    avatarBg: 'bg-purple-700',
    text: 'Uma profissional maravilhosa. Serviço excelente. Muito gentil, ela responde a todas as perguntas e dúvidas para deixar tudo claro, e eu me sinto muito satisfeita no atendimento.',
    ownerReply: 'Muito obrigado, por ter tirado esse tempinho para deixar seu Feedback 🥰'
  },
  {
    author: 'Áquila Brilhante',
    badge: '2 avaliações',
    time: '9 meses atrás',
    initial: 'Á',
    avatarBg: 'bg-emerald-700',
    text: 'Vanessa é uma profissional maravilhosa, cuidadosa e muito boa no que faz !! Mega feliz por estar em suas mãos 😍',
    ownerReply: null
  },
  {
    author: 'Janeide Morais de Araujo Ferreira',
    badge: '3 avaliações',
    time: 'Editado 8 meses atrás',
    initial: 'J',
    avatarBg: 'bg-teal-700',
    text: 'Excelente, profissional muitíssimo atenciosa, recomendo. Top das top.',
    ownerReply: null
  }
];

function renderProcedures() {
  const grid = document.getElementById('procedures-grid');
  const select = document.getElementById('procedure-select');

  grid.innerHTML = '';
  select.innerHTML = '<option value="" disabled selected>Selecione o procedimento...</option>';

  proceduresData.forEach(proc => {
    const card = document.createElement('div');
    card.className = 'group bg-cream hover:bg-obsidian border border-neutral-200/90 hover:border-gold/50 rounded-2xl p-7 transition-all duration-300 flex flex-col justify-between';
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between mb-4">
          <span class="px-3 py-1 rounded-full bg-sage-light group-hover:bg-white/10 text-sage-dark group-hover:text-sage-light text-xs font-semibold transition-colors">
            ${proc.category}
          </span>
          <span class="text-xs text-neutral-500 group-hover:text-neutral-400">⏱ ${proc.duration}</span>
        </div>
        <h3 class="font-serif text-2xl font-semibold text-neutral-900 group-hover:text-white transition-colors">
          ${proc.name}
        </h3>
        <p class="text-sm text-neutral-600 group-hover:text-neutral-300 mt-2.5 leading-relaxed transition-colors">
          ${proc.description}
        </p>
      </div>

      <div class="mt-6 pt-5 border-t border-neutral-200 group-hover:border-white/10 flex items-center justify-between">
        <div>
          <span class="block text-[11px] uppercase tracking-wider text-neutral-400">Valor Demo</span>
          <span class="font-serif text-2xl font-bold text-neutral-900 group-hover:text-gold transition-colors">${proc.price}</span>
        </div>
        <button type="button" onclick="selectProcedureForBooking('${proc.id}')" class="px-4 py-2 rounded-full bg-white group-hover:bg-gold text-neutral-900 text-xs font-semibold border border-neutral-200 group-hover:border-gold transition-all">
          Agendar →
        </button>
      </div>
    `;
    grid.appendChild(card);

    const option = document.createElement('option');
    option.value = proc.id;
    option.textContent = `${proc.name} (${proc.price})`;
    select.appendChild(option);
  });
}

function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  grid.innerHTML = '';

  googleReviewsData.forEach(rev => {
    const replyHtml = rev.ownerReply
      ? `<div class="mt-4 pl-3 border-l-2 border-sage bg-neutral-50 p-3 rounded-r-lg">
          <p class="text-[11px] font-semibold text-neutral-800">Resposta do proprietário</p>
          <p class="text-xs text-neutral-600 mt-1">${rev.ownerReply}</p>
        </div>`
      : '';

    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col justify-between';
    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-3 mb-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full ${rev.avatarBg} text-white font-semibold flex items-center justify-center text-sm shrink-0">
              ${rev.initial}
            </div>
            <div>
              <h4 class="text-sm font-semibold text-neutral-900 leading-tight">${rev.author}</h4>
              <p class="text-[11px] text-neutral-500 mt-0.5">${rev.badge}</p>
            </div>
          </div>
          <span class="text-[11px] font-medium text-neutral-400">Google</span>
        </div>

        <div class="flex items-center gap-2 mb-3">
          <span class="text-amber-400 text-sm tracking-tight">★★★★★</span>
          <span class="text-xs text-neutral-400">${rev.time}</span>
        </div>

        <p class="text-sm text-neutral-700 leading-relaxed">
          "${rev.text}"
        </p>
      </div>
      ${replyHtml}
    `;
    grid.appendChild(card);
  });
}

function selectProcedureForBooking(procId) {
  const select = document.getElementById('procedure-select');
  select.value = procId;
  document.getElementById('agendamento').scrollIntoView({ behavior: 'smooth' });
}

function setupBookingSystem() {
  const dateInput = document.getElementById('booking-date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
  dateInput.value = today;

  const timeButtons = document.querySelectorAll('.time-btn');
  const selectedTimeInput = document.getElementById('selected-time');

  timeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      timeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedTimeInput.value = btn.dataset.time;
    });
  });

  const phoneInput = document.getElementById('patient-phone');
  phoneInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) {
      v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
    } else if (v.length > 2) {
      v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    }
    e.target.value = v;
  });

  const form = document.getElementById('booking-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!selectedTimeInput.value) {
      alert('Por favor, selecione um horário disponível.');
      return;
    }

    const name = document.getElementById('patient-name').value.trim();
    const phone = phoneInput.value.trim();
    const procId = document.getElementById('procedure-select').value;
    const dateRaw = dateInput.value;
    const time = selectedTimeInput.value;
    const notes = document.getElementById('patient-notes').value.trim();

    const proc = proceduresData.find(p => p.id === procId);
    const [year, month, day] = dateRaw.split('-');
    const formattedDate = `${day}/${month}/${year}`;
    const protocol = `#VF-${Math.floor(1000 + Math.random() * 9000)}`;

    document.getElementById('ticket-code').textContent = protocol;
    document.getElementById('res-name').textContent = name;
    document.getElementById('res-phone').textContent = phone;
    document.getElementById('res-procedure').textContent = proc.name;
    document.getElementById('res-price').textContent = proc.price;
    document.getElementById('res-datetime').textContent = `${formattedDate} às ${time}`;

    const notesWrap = document.getElementById('res-notes-wrap');
    if (notes) {
      document.getElementById('res-notes').textContent = notes;
      notesWrap.classList.remove('hidden');
    } else {
      notesWrap.classList.add('hidden');
    }

    const message = `Olá, Vanessa Feitosa Estética! Gostaria de confirmar meu pré-agendamento:\n\n*Protocolo:* ${protocol}\n*Paciente:* ${name}\n*Procedimento:* ${proc.name} (${proc.price})\n*Data/Hora:* ${formattedDate} às ${time}${notes ? `\n*Obs:* ${notes}` : ''}`;
    const whatsappUrl = `https://wa.me/5595999999999?text=${encodeURIComponent(message)}`;
    document.getElementById('whatsapp-confirm-btn').href = whatsappUrl;

    document.getElementById('ticket-placeholder').classList.add('hidden');
    document.getElementById('ticket-result').classList.remove('hidden');
  });

  document.getElementById('new-booking-btn').addEventListener('click', () => {
    form.reset();
    dateInput.value = today;
    timeButtons.forEach(b => b.classList.remove('active'));
    selectedTimeInput.value = '';
    document.getElementById('ticket-result').classList.add('hidden');
    document.getElementById('ticket-placeholder').classList.remove('hidden');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProcedures();
  renderReviews();
  setupBookingSystem();
});