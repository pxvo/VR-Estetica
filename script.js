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

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

// Catálogo de procedimentos
let proceduresData = JSON.parse(localStorage.getItem('vf_procedures')) || [
  { id: 'botox', category: 'Facial', name: 'Toxina Botulínica (Botox)', duration: '40 min', price: 'R$ 890,00', description: 'Suavização de linhas de expressão.', active: true },
  { id: 'labios', category: 'Facial', name: 'Preenchimento Labial', duration: '50 min', price: 'R$ 1.150,00', description: 'Contorno, hidratação profunda e volume.', active: true },
  { id: 'perfil', category: 'Harmonização', name: 'Perfiloplastia (Três Pontos)', duration: '60 min', price: 'R$ 2.400,00', description: 'Alinhamento estratégico entre nariz, lábio e queixo.', active: true },
  { id: 'gluteo', category: 'Corporal', name: 'Protocolo Glúteo Max', duration: '50 min', price: 'R$ 650,00', description: 'Bioestimulação e firmeza para contorno glúteo.', active: true },
  { id: 'emagrecimento', category: 'Corporal', name: 'Emagrecimento Saudável', duration: '45 min', price: 'R$ 480,00', description: 'Redução de medidas e metabolismo ativo.', active: true },
  { id: 'mentoria', category: 'Profissional', name: 'Mentoria VIP Presencial', duration: '4 horas', price: 'R$ 1.800,00', description: 'Capacitação prática exclusiva.', active: true }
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

  const activeProcedures = proceduresData.filter(p => p.active !== false);

  if (activeProcedures.length === 0) {
    grid.innerHTML = '<p class="col-span-full text-center text-sm text-neutral-500 py-10">Nenhum procedimento disponível no momento.</p>';
    return;
  }

  activeProcedures.forEach(proc => {
    const card = document.createElement('div');
    card.className = 'group bg-cream hover:bg-obsidian border border-neutral-200/90 hover:border-gold/50 rounded-2xl p-7 transition-all duration-300 flex flex-col justify-between shadow-xs';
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
          <span class="block text-[11px] uppercase tracking-wider text-neutral-400">Valor Ref.</span>
          <span class="font-serif text-2xl font-bold text-neutral-900 group-hover:text-gold">${proc.price}</span>
        </div>
        <button type="button" onclick="selectProcedureForBooking('${proc.id}')" class="px-4 py-2 rounded-full bg-white group-hover:bg-gold text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors">Agendar →</button>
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

// ============================================================================
// GESTÃO DE HORÁRIOS, BLOQUEIOS E FIREBASE
// ============================================================================
function getBlockedSlotsForDate(dateStr) {
  let blocked = JSON.parse(localStorage.getItem('vf_blocked_slots')) || {};
  return blocked[dateStr] || [];
}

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

  // Verifica se é domingo (0 = Domingo) -> Domingo é folga geral
  const dateObj = new Date(selectedDate + 'T00:00:00');
  const dayOfWeek = dateObj.getDay();
  if (dayOfWeek === 0) {
    container.innerHTML = '<p class="col-span-full text-xs text-amber-400 font-semibold">Domingo: Clínica fechada (Folga).</p>';
    return;
  }

  // Verifica se a data inteira está bloqueada (folga cadastrada pela admin)
  const blockedList = getBlockedSlotsForDate(selectedDate);
  if (blockedList.includes('FULL')) {
    container.innerHTML = '<p class="col-span-full text-xs text-red-400 font-semibold">Data bloqueada pela administração (Folga).</p>';
    return;
  }

  // Grade oficial: 09h-12h e 14h-19h
  const morningSlots = ['09:00', '10:00', '11:00'];
  const afternoonSlots = ['14:00', '15:00', '16:00', '17:00', '18:00'];
  const allSlots = [...morningSlots, ...afternoonSlots];
  
  getBookedSlotsForDate(selectedDate, (bookedSlots) => {
    container.innerHTML = '';

    allSlots.forEach(time => {
      const isBooked = bookedSlots.includes(time);
      const isBlocked = blockedList.includes(time);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.time = time;

      if (isBooked || isBlocked) {
        btn.className = 'py-2 rounded-lg border border-neutral-800 bg-neutral-900/50 text-neutral-600 text-xs font-medium cursor-not-allowed line-through';
        btn.disabled = true;
        btn.title = isBlocked ? 'Horário bloqueado pela administração' : 'Horário já reservado';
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

// ============================================================================
// PAINEL ADMIN: RELATÓRIOS, AGENDAMENTOS E BLOQUEIOS
// ============================================================================
function loadAdminData() {
  const listContainer = document.getElementById('admin-appointments-list');
  const procContainer = document.getElementById('admin-procedures-list');
  if (!listContainer) return;

  listContainer.innerHTML = '<p class="text-xs text-neutral-400 text-center py-6">Carregando agendamentos da nuvem...</p>';

  db.collection("agendamentos")
    .orderBy("timestamp", "desc")
    .get()
    .then((querySnapshot) => {
      listContainer.innerHTML = '';
      
      let totalAppointments = 0;
      let totalRevenue = 0;
      let procedureCounts = {};

      if (querySnapshot.empty) {
        listContainer.innerHTML = '<p class="text-xs text-neutral-400 text-center py-6">Nenhum agendamento registrado na fila.</p>';
        updateAdminStats(0, 0, 'Nenhum');
        renderAdminCatalog(procContainer);
        return;
      }

      querySnapshot.forEach((doc) => {
        totalAppointments++;
        const app = doc.data();
        const docId = doc.id;

        // Calcula faturamento estimado (converte "R$ 890,00" para número)
        if (app.price) {
          let numPrice = parseFloat(app.price.replace('R$', '').replace(/\./g, '').replace(',', '.').trim()) || 0;
          totalRevenue += numPrice;
        }

        // Conta procedimento mais pedido
        if (app.procedure) {
          procedureCounts[app.procedure] = (procedureCounts[app.procedure] || 0) + 1;
        }

        const div = document.createElement('div');
        div.className = 'bg-obsidian border border-white/10 p-4 rounded-2xl text-xs space-y-2';
        div.innerHTML = `
          <div class="flex justify-between font-bold text-gold"><span>${app.protocol}</span><span>${app.date} às ${app.time}</span></div>
          <p class="text-white font-medium">Paciente: ${app.name} (${app.phone})</p>
          <p class="text-neutral-300">Procedimento: ${app.procedure} - <strong class="text-emerald-400">${app.price}</strong></p>
          ${app.notes ? `<p class="text-neutral-400 italic">Obs: ${app.notes}</p>` : ''}
          <div class="pt-2 flex flex-wrap items-center gap-2">
            <a href="https://wa.me/55${app.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Olá ${app.name}, aqui é da Vanessa Feitosa Estética! Recebemos seu agendamento (${app.protocol}) para ${app.date} às ${app.time}.`)}" target="_blank" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-colors">Chamar no WhatsApp 💬</a>
            <a href="https://wa.me/55${app.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Olá ${app.name}! Passando para confirmar seu agendamento (${app.procedure}) na Vanessa Feitosa Estética para ${app.date} às ${app.time}. Confirma presença? ✨`)}" target="_blank" class="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-semibold transition-colors">Confirmar Presença 📱</a>
            <button onclick="finalizeAppointment('${docId}')" class="px-3 py-1.5 bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 rounded-xl font-semibold transition-colors">✓ Finalizar Atendimento</button>
          </div>
        `;
        listContainer.appendChild(div);
      });

      // Descobre procedimento destaque
      let topProcedure = 'Nenhum';
      let maxCount = 0;
      for (let proc in procedureCounts) {
        if (procedureCounts[proc] > maxCount) {
          maxCount = procedureCounts[proc];
          topProcedure = proc;
        }
      }

      updateAdminStats(totalAppointments, totalRevenue, topProcedure);
      renderAdminCatalog(procContainer);

    })
    .catch((error) => {
      console.error("Erro ao carregar agendamentos admin: ", error);
      listContainer.innerHTML = '<p class="text-xs text-red-400 text-center py-6">Erro ao carregar agendamentos.</p>';
    });
}

function updateAdminStats(total, revenue, topProc) {
  const elTotal = document.getElementById('stat-total-appointments');
  const elRev = document.getElementById('stat-estimated-revenue');
  const elTop = document.getElementById('stat-top-procedure');

  if (elTotal) elTotal.textContent = total;
  if (elRev) elRev.toLocaleString ? elRev.textContent = revenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : `R$ ${revenue.toFixed(2)}`;
  if (elTop) elTop.textContent = topProc;
}

function renderAdminCatalog(procContainer) {
  if (!procContainer) return;
  procContainer.innerHTML = '';
  proceduresData.forEach((proc, index) => {
    const isActive = proc.active !== false;
    const div = document.createElement('div');
    div.className = `bg-obsidian border ${isActive ? 'border-white/10' : 'border-red-500/40 opacity-70'} p-4 rounded-2xl flex flex-col justify-between text-xs space-y-3`;
    div.innerHTML = `
      <div>
        <div class="flex items-center justify-between">
          <span class="px-2.5 py-0.5 rounded-full bg-white/5 text-gold text-[10px] font-semibold">${proc.category} • ⏱ ${proc.duration}</span>
          <span class="text-[10px] font-bold ${isActive ? 'text-emerald-400' : 'text-red-400'}">${isActive ? '● Ativo no Site' : '✕ Oculto (Sem Estoque)'}</span>
        </div>
        <p class="font-serif text-lg font-bold text-white mt-2">${proc.name}</p>
        <p class="text-neutral-400 text-[11px] mt-1 line-clamp-2">${proc.description}</p>
      </div>

      <div class="space-y-2 pt-2 border-t border-white/10">
        <div class="flex items-center justify-between">
          <span class="text-neutral-400 font-semibold">Valor (R$):</span>
          <input type="text" id="price-${index}" value="${proc.price}" class="w-24 px-2.5 py-1 bg-charcoal border border-white/15 text-white rounded-lg text-right font-bold text-xs">
        </div>
        <div class="flex items-center gap-2 pt-1">
          <button onclick="updatePrice(${index})" class="flex-1 py-2 bg-charcoal hover:bg-neutral-800 text-white border border-white/15 rounded-xl font-semibold transition-colors">Atualizar Preço</button>
          <button onclick="toggleProcedureStatus(${index})" class="px-3 py-2 ${isActive ? 'bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30' : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30'} rounded-xl font-semibold transition-colors">
            ${isActive ? 'Ocultar' : 'Ativar'}
          </button>
          <button onclick="deleteProcedure(${index})" class="px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 rounded-xl font-semibold transition-colors" title="Excluir definitivo">🗑</button>
        </div>
      </div>
    `;
    procContainer.appendChild(div);
  });
}

// Bloquear horário ou dia inteiro
function handleBlockSlot(e) {
  e.preventDefault();
  const dateStr = document.getElementById('block-date').value;
  const timeSlot = document.getElementById('block-time').value;

  if (!dateStr) {
    alert('Selecione uma data para o bloqueio.');
    return;
  }

  let blocked = JSON.parse(localStorage.getItem('vf_blocked_slots')) || {};
  if (!blocked[dateStr]) {
    blocked[dateStr] = [];
  }

  if (timeSlot === 'FULL') {
    blocked[dateStr] = ['FULL'];
  } else {
    if (!blocked[dateStr].includes(timeSlot) && !blocked[dateStr].includes('FULL')) {
      blocked[dateStr].push(timeSlot);
    }
  }

  localStorage.setItem('vf_blocked_slots', JSON.stringify(blocked));
  alert('Bloqueio realizado com sucesso na agenda!');
  document.getElementById('block-slot-form').reset();
}

// Finalizar/Deletar agendamento atendido
function finalizeAppointment(docId) {
  if (confirm("Deseja finalizar este atendimento? O agendamento será concluído e o horário ficará liberado novamente.")) {
    db.collection("agendamentos").doc(docId).delete()
      .then(() => {
        alert("Atendimento finalizado com sucesso!");
        loadAdminData();
      })
      .catch((error) => {
        console.error("Erro ao finalizar agendamento: ", error);
        alert("Erro ao finalizar atendimento.");
      });
  }
}

// Criar novo procedimento pelo painel admin
function handleCreateProcedure(e) {
  e.preventDefault();
  const name = document.getElementById('np-name').value.trim();
  const category = document.getElementById('np-category').value;
  const duration = document.getElementById('np-duration').value.trim();
  const price = document.getElementById('np-price').value.trim();
  const description = document.getElementById('np-desc').value.trim();
  const id = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, '-');

  const newProc = { id, category, name, duration, price, description, active: true };
  proceduresData.push(newProc);
  localStorage.setItem('vf_procedures', JSON.stringify(proceduresData));

  document.getElementById('new-procedure-form').reset();
  alert('Procedimento criado e publicado no site com sucesso!');
  loadAdminData();
}

// Atualizar preço
function updatePrice(index) {
  const newPrice = document.getElementById(`price-${index}`).value;
  proceduresData[index].price = newPrice;
  localStorage.setItem('vf_procedures', JSON.stringify(proceduresData));
  alert('Preço atualizado com sucesso!');
  loadAdminData();
}

// Ocultar temporariamente (estoque) ou Ativar
function toggleProcedureStatus(index) {
  const current = proceduresData[index].active !== false;
  proceduresData[index].active = !current;
  localStorage.setItem('vf_procedures', JSON.stringify(proceduresData));
  loadAdminData();
}

// Excluir procedimento
function deleteProcedure(index) {
  if (confirm(`Tem certeza que deseja excluir permanentemente o procedimento "${proceduresData[index].name}"?`)) {
    proceduresData.splice(index, 1);
    localStorage.setItem('vf_procedures', JSON.stringify(proceduresData));
    loadAdminData();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderProcedures();
  renderReviews();
  setupBookingSystem();
});