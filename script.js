// ============================================================================
// CONFIGURAÇÃO DO FIREBASE
// ============================================================================
const firebaseConfig = {
  apiKey: "AIzaSyAiuJiSrG3Qt32N1zYDEI1qBomb97OnfqM",
  authDomain: "vanessa-estetica-rr.firebaseapp.com",
  projectId: "vanessa-estetica-rr",
  storageBucket: "vanessa-estetica-rr.firebasestorage.app",
  messagingSenderId: "158508904181",
  appId: "1:158508904181:web:d5741239eb983fc795fbc"
};

// Inicializa o Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

// Catálogo de procedimentos (pode ser alterado no painel admin)
let proceduresData = JSON.parse(localStorage.getItem('vf_procedures')) || [
  { id: 'botox', category: 'Facial', name: 'Toxina Botulínica (Botox)', duration: '40 min', price: 'R$ 890,00', description: 'Suavização de linhas de expressão.' },
  { id: 'labios', category: 'Facial', name: 'Preenchimento Labial', duration: '50 min', price: 'R$ 1.150,00', description: 'Contorno, hidratação profunda e volume.' },
  { id: 'perfil', category: 'Harmonização', name: 'Perfiloplastia (Três Pontos)', duration: '60 min', price: 'R$ 2.400,00', description: 'Alinhamento estratégico entre nariz, lábio e queixo.' },
  { id: 'gluteo', category: 'Corporal', name: 'Protocolo Glúteo Max', duration: '50 min', price: 'R$ 650,00', description: 'Bioestimulação e firmeza para contorno glúteo.' },
  { id: 'emagrecimento', category: 'Corporal', name: 'Emagrecimento Saudável', duration: '45 min', price: 'R$ 480,00', description: 'Redução de medidas e metabolismo ativo.' },
  { id: 'mentoria', category: 'Profissional', name: 'Mentoria VIP Presencial', duration: '4 horas', price: 'R$ 1.800,00', description: 'Capacitação prática exclusiva.' }
];

const googleReviewsData = [
  { author: 'Fabiana Duarte', badge: 'Local Guide • 10 avaliações', time: '8 meses atrás', initial: 'F', avatarBg: 'bg-pink-700', text: 'Vanessa é super acolhedora, explica tudo com muita calma e o pós procedimento.' },
  { author: 'Janaina Mahlke', badge: '3 avaliações', time: '10 meses atrás', initial: 'J', avatarBg: 'bg-slate-600', text: 'Foi maravilhosa. Fiquei muito satisfeita com o preenchimento labial natural!' },
  { author: 'Hellen Ribeiro', badge: '1 avaliação', time: '4 meses atrás', initial: 'H', avatarBg: 'bg-amber-700', text: 'Recepção maravilhosa, atendimento único e diferenciado.' },
  { author: 'Milena Isabell Mosqueda', badge: '1 avaliação', time: '9 meses atrás', initial: 'M', avatarBg: 'bg-purple-700', text: 'Uma profissional maravilhosa. Serviço excelente e muito gentil.' },
  { author: 'Áquila Brilhante', badge: '2 avaliações', time: '9 meses atrás', initial: 'Á', avatarBg: 'bg-emerald-700', text: 'Vanessa é uma profissional maravilhosa, cuidadosa e muito boa no que faz.' },
  { author: 'Janeide Morais de Araujo Ferreira', badge: '3 avaliações', time: '8 meses atrás', initial: 'J', avatarBg: 'bg-teal-700', text: 'Excelente, profissional muitíssimo atenciosa, recomendo.' }
];

function renderProcedures() {
  const grid = document.getElementById('procedures-grid');
  const select = document.getElementById('procedure-select');
  if (!grid || !select) return;

  grid.innerHTML = '';
  select.innerHTML = '<option value="" disabled selected>Selecione o procedimento...</option>';

  proceduresData.forEach(proc => {
    const card = document.createElement('div');
    card.className = 'group bg-cream hover:bg-obsidian border border-neutral-200/90 hover:border-gold/50 rounded-2xl p-7 transition-all duration-300 flex flex-col justify-between';
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between mb-4">
          <span class="px-3 py-1 rounded-full bg-sage-light group-hover:bg-white/10 text-sage-dark group-hover:text-sage-light text-xs font-semibold">${proc.category}</span>
          <span class="text-xs text-neutral-500 group-hover:text-neutral-400">⏱ ${proc.duration}</span>
        </div>
        <h3 class="font-serif text-2xl font-semibold text-neutral-900 group-hover:text-white transition-colors">${proc.name}</h3>
        <p class="text-sm text-neutral-600 group-hover:text-neutral-300 mt-2.5 leading-relaxed">${proc.description}</p>
      </div>
      <div class="mt-6 pt-5 border-t border-neutral-200 group-hover:border-white/10 flex items-center justify-between">
        <div>
          <span class="block text-[11px] uppercase tracking-wider text-neutral-400">Valor Demo</span>
          <span class="font-serif text-2xl font-bold text-neutral-900 group-hover:text-gold">${proc.price}</span>
        </div>
        <button type="button" onclick="selectProcedureForBooking('${proc.id}')" class="px-4 py-2 rounded-full bg-white group-hover:bg-gold text-neutral-900 text-xs font-semibold border border-neutral-200">Agendar →</button>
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
  if (!grid) return;
  grid.innerHTML = '';

  googleReviewsData.forEach(rev => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-xs flex flex-col justify-between';
    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-3 mb-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full ${rev.avatarBg} text-white font-semibold flex items-center justify-center text-sm shrink-0">${rev.initial}</div>
            <div>
              <h4 class="text-sm font-semibold text-neutral-900 leading-tight">${rev.author}</h4>
              <p class="text-[11px] text-neutral-500 mt-0.5">${rev.badge}</p>
            </div>
          </div>
          <span class="text-[11px] font-medium text-neutral-400">Google</span>
        </div>
        <div class="flex items-center gap-2 mb-3"><span class="text-amber-400 text-sm">★★★★★</span><span class="text-xs text-neutral-400">${rev.time}</span></div>
        <p class="text-sm text-neutral-700 leading-relaxed">"${rev.text}"</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

function selectProcedureForBooking(procId) {
  const select = document.getElementById('procedure-select');
  if (select) {
    select.value = procId;
    document.getElementById('agendamento').scrollIntoView({ behavior: 'smooth' });
  }
}

// ---------------------------------------------------------------------------
// GESTÃO EM TEMPO REAL COM FIREBASE FIRESTORE
// ---------------------------------------------------------------------------
function getBookedSlotsForDate(dateStr, callback) {
  db.collection("agendamentos")
    .where("dateRaw", "==", dateStr)
    .get()
    .then((querySnapshot) => {
      let bookedSlots = [];
      querySnapshot.forEach((doc) => {
        bookedSlots.push(doc.data().time);
      });
      if (callback) callback(bookedSlots);
    })
    .catch((error) => {
      console.error("Erro ao buscar horários ocupados: ", error);
      if (callback) callback([]);
    });
}

function saveBookedSlot(dateStr, timeStr, appointmentData) {
  appointmentData.dateRaw = dateStr;

  db.collection("agendamentos")
    .add(appointmentData)
    .then(() => {
      console.log("Agendamento sincronizado com sucesso na nuvem!");
    })
    .catch((error) => {
      console.error("Erro ao salvar agendamento no Firebase: ", error);
      alert("Houve um erro ao registrar o agendamento na nuvem. Verifique sua conexão.");
    });
}

function renderTimeSlots(selectedDate) {
  const container = document.getElementById('time-slots-container');
  if (!container) return;
  container.innerHTML = '<p class="col-span-full text-xs text-neutral-400">Verificando horários disponíveis...</p>';
  document.getElementById('selected-time').value = '';

  const allSlots = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  
  getBookedSlotsForDate(selectedDate, (bookedSlots) => {
    container.innerHTML = '';

    allSlots.forEach(time => {
      const isBooked = bookedSlots.includes(time);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.time = time;

      if (isBooked) {
        btn.className = 'py-2 rounded-lg border border-neutral-800 bg-neutral-900/50 text-neutral-600 text-xs font-medium cursor-not-allowed line-through';
        btn.disabled = true;
        btn.title = 'Horário já reservado por outra paciente';
        btn.textContent = time;
      } else {
        btn.className = 'time-btn py-2 rounded-lg border border-white/15 bg-obsidian text-xs font-medium hover:border-gold transition-colors text-white';
        btn.textContent = time;
        btn.addEventListener('click', () => {
          document.querySelectorAll('#time-slots-container .time-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          document.getElementById('selected-time').value = time;
        });
      }
      container.appendChild(btn);
    });
  });
}

function setupBookingSystem() {
  const dateInput = document.getElementById('booking-date');
  if (!dateInput) return;

  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
  dateInput.value = today;

  renderTimeSlots(today);
  dateInput.addEventListener('change', (e) => renderTimeSlots(e.target.value));

  const phoneInput = document.getElementById('patient-phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
      else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
      e.target.value = v;
    });
  }

  const form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const selectedTime = document.getElementById('selected-time').value;
      const dateRaw = dateInput.value;

      if (!selectedTime) {
        alert('Por favor, selecione um horário disponível na grade.');
        return;
      }

      const name = document.getElementById('patient-name').value.trim();
      const phone = phoneInput.value.trim();
      const procId = document.getElementById('procedure-select').value;
      const notes = document.getElementById('patient-notes').value.trim();
      const proc = proceduresData.find(p => p.id === procId);

      const [year, month, day] = dateRaw.split('-');
      const formattedDate = `${day}/${month}/${year}`;
      const protocol = `#VF-${Math.floor(1000 + Math.random() * 9000)}`;

      const appointmentData = {
        protocol, name, phone, procedure: proc.name, price: proc.price, date: formattedDate, time: selectedTime, notes, timestamp: new Date().toISOString()
      };

      saveBookedSlot(dateRaw, selectedTime, appointmentData);

      document.getElementById('ticket-code').textContent = protocol;
      document.getElementById('res-name').textContent = name;
      document.getElementById('res-phone').textContent = phone;
      document.getElementById('res-procedure').textContent = proc.name;
      document.getElementById('res-price').textContent = proc.price;
      document.getElementById('res-datetime').textContent = `${formattedDate} às ${selectedTime}`;

      const notesWrap = document.getElementById('res-notes-wrap');
      if (notes) {
        document.getElementById('res-notes').textContent = notes;
        notesWrap.classList.remove('hidden');
      } else {
        notesWrap.classList.add('hidden');
      }

      const message = `Olá, Vanessa Feitosa Estética! Gostaria de confirmar meu pré-agendamento:\n\n*Protocolo:* ${protocol}\n*Paciente:* ${name}\n*Procedimento:* ${proc.name} (${proc.price})\n*Data/Hora:* ${formattedDate} às ${selectedTime}${notes ? `\n*Obs:* ${notes}` : ''}`;
      document.getElementById('whatsapp-confirm-btn').href = `https://wa.me/5595991468813?text=${encodeURIComponent(message)}`;

      document.getElementById('ticket-placeholder').classList.add('hidden');
      document.getElementById('ticket-result').classList.remove('hidden');
    });

    document.getElementById('new-booking-btn').addEventListener('click', () => {
      form.reset();
      dateInput.value = today;
      renderTimeSlots(today);
      document.getElementById('ticket-result').classList.add('hidden');
      document.getElementById('ticket-placeholder').classList.remove('hidden');
    });
  }
}

// ---------------------------------------------------------------------------
// FUNÇÕES DO PAINEL ADMIN (BUSCANDO DO FIREBASE)
// ---------------------------------------------------------------------------
function loadAdminData() {
  const listContainer = document.getElementById('admin-appointments-list');
  const procContainer = document.getElementById('admin-procedures-list');
  if (!listContainer) return;

  listContainer.innerHTML = '<p class="text-xs text-neutral-400">Carregando agendamentos da nuvem...</p>';

  db.collection("agendamentos")
    .orderBy("timestamp", "desc")
    .get()
    .then((querySnapshot) => {
      listContainer.innerHTML = '';
      if (querySnapshot.empty) {
        listContainer.innerHTML = '<p class="text-xs text-neutral-400">Nenhum agendamento registrado ainda.</p>';
        return;
      }

      querySnapshot.forEach((doc) => {
        const app = doc.data();
        const div = document.createElement('div');
        div.className = 'bg-neutral-900 border border-neutral-700 p-4 rounded-xl text-xs space-y-1';
        div.innerHTML = `
          <div class="flex justify-between font-bold text-amber-400"><span>${app.protocol}</span><span>${app.date} às ${app.time}</span></div>
          <p class="text-white font-medium">Paciente: ${app.name} (${app.phone})</p>
          <p class="text-neutral-300">Procedimento: ${app.procedure} - <strong class="text-emerald-400">${app.price}</strong></p>
          ${app.notes ? `<p class="text-neutral-400 italic">Obs: ${app.notes}</p>` : ''}
          <div class="pt-2">
            <a href="https://wa.me/55${app.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Olá ${app.name}, aqui é da Vanessa Feitosa Estética! Recebemos seu agendamento (${app.protocol}) para ${app.date} às ${app.time}.`)}" target="_blank" class="inline-block px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-medium">Chamar no WhatsApp 💬</a>
          </div>
        `;
        listContainer.appendChild(div);
      });
    })
    .catch((error) => {
      console.error("Erro ao carregar agendamentos admin: ", error);
      listContainer.innerHTML = '<p class="text-xs text-red-400">Erro ao carregar agendamentos.</p>';
    });

  if (procContainer) {
    procContainer.innerHTML = '';
    proceduresData.forEach((proc, index) => {
      const div = document.createElement('div');
      div.className = 'bg-neutral-900 border border-neutral-700 p-3 rounded-xl flex items-center justify-between text-xs';
      div.innerHTML = `
        <div>
          <p class="font-bold text-white">${proc.name}</p>
          <p class="text-amber-400 font-semibold">${proc.price}</p>
        </div>
        <input type="text" id="price-${index}" value="${proc.price}" class="w-24 px-2 py-1 bg-neutral-800 border border-neutral-600 text-white rounded text-right">
        <button onclick="updatePrice(${index})" class="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded font-medium">Atualizar</button>
      `;
      procContainer.appendChild(div);
    });
  }
}

function updatePrice(index) {
  const newPrice = document.getElementById(`price-${index}`).value;
  proceduresData[index].price = newPrice;
  localStorage.setItem('vf_procedures', JSON.stringify(proceduresData));
  alert('Preço atualizado com sucesso!');
  loadAdminData();
}

document.addEventListener('DOMContentLoaded', () => {
  renderProcedures();
  renderReviews();
  setupBookingSystem();
});