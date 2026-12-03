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
let proceduresData = [];
const ADMIN_UID = 'aFnd18KdU4fZwfIJUTNwzyTjQ2h2';
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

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
          <span class="px-3 py-1 rounded-full bg-sage-light group-hover:bg-white/10 text-sage-dark group-hover:text-sage-light text-xs font-semibold">${esc(proc.category)}</span>
          <span class="text-xs text-neutral-500 group-hover:text-neutral-400">⏱ ${esc(proc.duration)}</span>
        </div>
        <h3 class="font-serif text-2xl font-semibold text-neutral-900 group-hover:text-white transition-colors">${esc(proc.name)}</h3>
        <p class="text-sm text-neutral-600 group-hover:text-neutral-300 mt-2.5 leading-relaxed">${esc(proc.description)}</p>
      </div>
      <div class="mt-6 pt-5 border-t border-neutral-200 group-hover:border-white/10 flex items-center justify-between">
        <div>
          <span class="block text-[11px] uppercase tracking-wider text-neutral-400">Valor Ref.</span>
          <span class="font-serif text-2xl font-bold text-neutral-900 group-hover:text-gold">${esc(proc.price)}</span>
        </div>
        <button type="button" data-procedure="${esc(proc.id)}" class="px-4 py-2 rounded-full bg-white group-hover:bg-gold text-neutral-900 text-xs font-semibold border border-neutral-200 transition-colors">Agendar →</button>
      </div>
    `;
    card.querySelector('button').addEventListener('click',()=>selectProcedureForBooking(proc.id));
    grid.appendChild(card);

    const option = document.createElement('option');
    option.value = proc.id;
    option.textContent = `${esc(proc.name)} (${esc(proc.price)})`;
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
    updateBookingCost();
    updateBookingCost();
    document.getElementById('agendamento').scrollIntoView({ behavior: 'smooth' });
  }
}

// ============================================================================
// GESTÃO DE HORÁRIOS, BLOQUEIOS E FIREBASE
// ============================================================================
const CLINIC_SLOTS = ['09:00','10:00','11:00','14:00','15:00','16:00','17:00','18:00','19:00'];
function clinicOpen(date) { const day = new Date(date + 'T00:00:00').getDay(); return day >= 2 && day <= 6; }
async function renderTimeSlots(selectedDate) {
  const container = document.getElementById('time-slots-container');
  if (!container) return;
  container.innerHTML = '<p class="col-span-full text-xs text-neutral-400">Verificando horários disponíveis...</p>';
  document.getElementById('selected-time').value = '';

  // Verifica se é domingo (0 = Domingo) -> Domingo é folga geral
  const dateObj = new Date(selectedDate + 'T00:00:00');
  const dayOfWeek = dateObj.getDay();
  if (!clinicOpen(selectedDate)) {
    container.innerHTML = '<p class="col-span-full text-xs text-amber-400 font-semibold">Clínica fechada aos domingos e segundas-feiras.</p>';
    return;
  }

  // Verifica se a data inteira está bloqueada (folga cadastrada pela admin)
  let blockedList, bookedSlots;
  try {
    const [block, slots] = await Promise.all([db.collection('bloqueios').doc(selectedDate).get(), db.collection('horarios').where('dateRaw','==',selectedDate).get()]);
    blockedList = block.data()?.slots || [];
    bookedSlots = slots.docs.map(d => d.data().time);
  } catch (e) { container.textContent = 'Não foi possível consultar a agenda. Tente novamente.'; return; }
  if (document.getElementById('booking-date').value !== selectedDate) return;
  if (blockedList.includes('FULL')) {
    container.innerHTML = '<p class="col-span-full text-xs text-red-400 font-semibold">Data bloqueada pela administração (Folga).</p>';
    return;
  }

  const allSlots = CLINIC_SLOTS;

  {
    container.innerHTML = '';

    allSlots.forEach(time => {
      const isBooked = bookedSlots.includes(time) || `${selectedDate}T${time}` <= clinicNow();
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
  }
}

function clinicNow() {
  const parts = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Boa_Vista', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hourCycle:'h23'}).formatToParts(new Date());
  const v = Object.fromEntries(parts.map(p => [p.type,p.value]));
  return `${v.year}-${v.month}-${v.day}T${v.hour}:${v.minute}`;
}
function balanceText(price) {
  const match = String(price).match(/R\$\s*([\d.]+(?:,\d{2})?)/);
  if (!match) return 'Saldo a confirmar com a clínica.';
  const amount = Number(match[1].replace(/\./g,'').replace(',','.'));
  if (!Number.isFinite(amount) || amount < 50) return 'Saldo a confirmar com a clínica.';
  return 'Saldo após pagamento da taxa: ' + (/a partir/i.test(price) ? 'a partir de ' : '') + (amount-50).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}) + (/sessão/i.test(price) ? ' (sessão reservada)' : /área/i.test(price) ? ' (área reservada)' : '') + '. Valor final sujeito à avaliação.';
}
function updateBookingCost() {
  const select = document.getElementById('procedure-select');
  const box = document.getElementById('booking-cost');
  if (!select || !box) return;
  const proc = proceduresData.find(p => p.id === select.value);
  box.textContent = proc ? `${esc(proc.name)} — ${esc(proc.price)}. Taxa de reserva: R$ 50,00. ${balanceText(proc.price)}` : 'Selecione um procedimento para visualizar os valores.';
}
function setupBookingSystem() {
  const dateInput = document.getElementById('booking-date');
  if (!dateInput) return;

  const today = clinicNow().slice(0, 10);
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

  document.getElementById('procedure-select').addEventListener('change', updateBookingCost);
  const form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const selectedTime = document.getElementById('selected-time').value;
      const dateRaw = dateInput.value;

      if (!CLINIC_SLOTS.includes(selectedTime) || !clinicOpen(dateRaw)) {
        alert('Por favor, selecione um horário disponível na grade.');
        return;
      }

      const name = document.getElementById('patient-name').value.trim();
      const phone = phoneInput.value.trim();
      const procId = document.getElementById('procedure-select').value;
      const notes = document.getElementById('patient-notes').value.trim();
      const proc = proceduresData.find(p => p.id === procId);

      if (!proc || proc.active === false || !document.getElementById('policy-accept').checked || `${dateRaw}T${selectedTime}` <= clinicNow()) { alert('Confira o procedimento, horário e aceite das regras.'); return; }
      const [year, month, day] = dateRaw.split('-');
      const formattedDate = `${day}/${month}/${year}`;
      const protocol = `#VF-${Math.floor(1000 + Math.random() * 9000)}`;

      const appointmentData = {
        policyAccepted: true, policyVersion: "2026-12-02", reservationFee: 50, paymentStatus: "pendente", protocol, name, phone, procedure: proc.name, price: proc.price, date: formattedDate, time: selectedTime, notes, timestamp: new Date().toISOString()
      };

      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;
      try {
        const id = dateRaw + '_' + selectedTime;
        const slot = db.collection('horarios').doc(id);
        const app = db.collection('agendamentos').doc(id);
        await db.runTransaction(async tx => {
          const [occupied, block] = await Promise.all([tx.get(slot), tx.get(db.collection('bloqueios').doc(dateRaw))]);
          if (occupied.exists || (block.data()?.slots || []).some(t => t === 'FULL' || t === selectedTime)) throw new Error('Horário indisponível.');
          tx.set(slot, {dateRaw, time:selectedTime});
          tx.set(app, {...appointmentData, dateRaw, procedureId:procId});
        });
      } catch (error) {
        alert(error.message || 'Não foi possível registrar o agendamento.');
        renderTimeSlots(dateInput.value);
        return;
      } finally { submit.disabled = false; }
      document.getElementById('res-balance').textContent = balanceText(proc.price);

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

      const message = `Olá, Vanessa Feitosa Estética! Gostaria de confirmar meu pré-agendamento:\n\n*Protocolo:* ${protocol}\n*Paciente:* ${name}\n*Procedimento:* ${esc(proc.name)} (${esc(proc.price)})\n*Data/Hora:* ${formattedDate} às ${selectedTime}${notes ? `\n*Obs:* ${notes}` : ''}`;
      const policyMessage = `\n*Taxa de reserva:* R$ 50,00 (a combinar)\n${balanceText(proc.price)}\nLi e aceito a política de agendamento.`;
      document.getElementById('whatsapp-confirm-btn').href = `https://wa.me/5595991694380?text=${encodeURIComponent(message + policyMessage)}`;

      document.getElementById('ticket-placeholder').classList.add('hidden');
      document.getElementById('ticket-result').classList.remove('hidden');
    });

    document.getElementById('new-booking-btn').addEventListener('click', () => {
      form.reset();
      updateBookingCost();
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
          <div class="flex justify-between font-bold text-gold"><span>${esc(app.protocol)}</span><span>${esc(app.date)} às ${esc(app.time)}</span></div>
          <p class="text-white font-medium">Paciente: ${esc(app.name)} (${esc(app.phone)})</p>
          <p class="text-neutral-300">Procedimento: ${esc(app.procedure)} - <strong class="text-emerald-400">${esc(app.price)}</strong></p>
          ${app.policyAccepted ? `<p class="text-gold">Política aceita • Taxa R$ 50,00 (pagamento a verificar)</p>` : ''}
          ${app.notes ? `<p class="text-neutral-400 italic">Obs: ${esc(app.notes)}</p>` : ''}
          <div class="pt-2 flex flex-wrap items-center gap-2">
            <a href="https://wa.me/55${app.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Olá ${esc(app.name)}, aqui é da Vanessa Feitosa Estética! Recebemos seu agendamento (${esc(app.protocol)}) para ${esc(app.date)} às ${esc(app.time)}.`)}" target="_blank" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-colors">Chamar no WhatsApp 💬</a>
            <a href="https://wa.me/55${app.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Olá ${esc(app.name)}! Passando para confirmar seu agendamento (${esc(app.procedure)}) na Vanessa Feitosa Estética para ${esc(app.date)} às ${esc(app.time)}. Confirma presença? ✨`)}" target="_blank" class="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-semibold transition-colors">Confirmar Presença 📱</a>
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
          <span class="px-2.5 py-0.5 rounded-full bg-white/5 text-gold text-[10px] font-semibold">${esc(proc.category)} • ⏱ ${esc(proc.duration)}</span>
          <span class="text-[10px] font-bold ${isActive ? 'text-emerald-400' : 'text-red-400'}">${isActive ? '● Ativo no Site' : '✕ Oculto (Sem Estoque)'}</span>
        </div>
        <p class="font-serif text-lg font-bold text-white mt-2">${esc(proc.name)}</p>
        <p class="text-neutral-400 text-[11px] mt-1 line-clamp-2">${esc(proc.description)}</p>
      </div>

      <div class="space-y-2 pt-2 border-t border-white/10">
        <div class="flex items-center justify-between">
          <span class="text-neutral-400 font-semibold">Valor (R$):</span>
          <input type="text" id="price-${index}" value="${esc(proc.price)}" class="w-24 px-2.5 py-1 bg-charcoal border border-white/15 text-white rounded-lg text-right font-bold text-xs">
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
async function action(fn) { try { await fn(); } catch(e) { alert('Não foi possível concluir: ' + e.message); } }
function handleBlockSlot(e) { e.preventDefault(); action(async()=>{
 const date = document.getElementById('block-date').value, time = document.getElementById('block-time').value;
 await db.collection('bloqueios').doc(date).set({slots:firebase.firestore.FieldValue.arrayUnion(time)},{merge:true}); alert('Bloqueio salvo.');
}); }
function finalizeAppointment(id) { if(confirm('Finalizar e liberar horário?')) action(async()=>{
 const ref=db.collection('agendamentos').doc(id), doc=await ref.get(), a=doc.data(); if(!a)return;
 const batch=db.batch(); batch.delete(ref); if(a.dateRaw && a.time) batch.delete(db.collection('horarios').doc(a.dateRaw+'_'+a.time)); await batch.commit(); loadAdminData();
}); }
function handleCreateProcedure(e) { e.preventDefault(); action(async()=>{
 const val=k=>document.getElementById('np-'+k).value.trim(); const name=val('name');
 const id=name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-');
 const ref=db.collection('procedimentos').doc(id); await db.runTransaction(async tx=>{if((await tx.get(ref)).exists)throw Error('Procedimento já existe'); tx.set(ref,{id,name,category:val('category'),duration:val('duration'),price:val('price'),description:val('desc'),active:true});}); e.target.reset();
}); }
function updatePrice(i) { const p=proceduresData[i], price=document.getElementById('price-'+i).value.trim(); if(price) action(()=>db.collection('procedimentos').doc(p.id).update({price})); }
function toggleProcedureStatus(i) { const p=proceduresData[i]; action(()=>db.collection('procedimentos').doc(p.id).update({active:p.active===false})); }
function deleteProcedure(i) { const p=proceduresData[i]; if(confirm('Excluir '+p.name+'?')) action(()=>db.collection('procedimentos').doc(p.id).delete()); }
async function migrateLocal() { await action(async()=>{
 if(firebase.auth().currentUser?.uid!==ADMIN_UID)throw Error('Acesso restrito');
 const local=JSON.parse(localStorage.getItem('vf_procedures')||'[]'); const blocks=JSON.parse(localStorage.getItem('vf_blocked_slots')||'{}');
 if(!confirm('Importar '+local.length+' procedimentos locais e bloqueios, sem sobrescrever catálogo existente?'))return;
 for(const p of local){ if(!p.id || p.id==='_config' || p.id.includes('/'))continue; const ref=db.collection('procedimentos').doc(p.id); await db.runTransaction(async tx=>{if(!(await tx.get(ref)).exists)tx.set(ref,p);}); }
 for(const [date,slots] of Object.entries(blocks)) await db.collection('bloqueios').doc(date).set({slots:firebase.firestore.FieldValue.arrayUnion(...slots)},{merge:true});
 const apps=await db.collection('agendamentos').get(); for(const d of apps.docs){const a=d.data(); if(a.dateRaw && a.time) await db.collection('horarios').doc(a.dateRaw+'_'+a.time).set({dateRaw:a.dateRaw,time:a.time});}
 alert('Importação concluída. Confira o catálogo e os horários. Dados locais preservados.'); loadAdminData();
 }); }
let unsubscribeBlocks = null;
function watchAdminBlocks() {
 const list = document.getElementById('admin-blocks-list');
 if (!list) return;
 if (unsubscribeBlocks) unsubscribeBlocks();
 unsubscribeBlocks = db.collection('bloqueios').onSnapshot(snapshot => {
   list.replaceChildren();
   for (const doc of snapshot.docs.sort((a,b)=>a.id.localeCompare(b.id))) {
     if (!/^\d{4}-\d{2}-\d{2}$/.test(doc.id) || !Array.isArray(doc.data().slots)) continue;
     for (const slot of doc.data().slots) {
       if (typeof slot !== 'string') continue;
       const row = document.createElement('div');
       row.className = 'flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-obsidian p-3 text-xs';
       const label = document.createElement('span');
       label.textContent = doc.id.split('-').reverse().join('/') + ' • ' + (slot === 'FULL' ? 'Dia inteiro' : slot);
       const button = document.createElement('button');
       button.type = 'button'; button.textContent = 'Desbloquear';
       button.className = 'px-3 py-2 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/30';
       button.onclick = async () => {
         if (!confirm('Remover bloqueio de ' + label.textContent + '?')) return;
         button.disabled = true;
         await action(async () => {
           if (firebase.auth().currentUser?.uid !== ADMIN_UID) throw Error('Acesso restrito');
           const ref = db.collection('bloqueios').doc(doc.id);
           await db.runTransaction(async tx => {
             const current = await tx.get(ref);
             if (!current.exists) return;
             const remaining = (current.data().slots || []).filter(t => t !== slot);
             if (remaining.length) tx.update(ref, {slots: remaining}); else tx.delete(ref);
           });
         });
         button.disabled = false;
       };
       row.append(label,button); list.append(row);
     }
   }
   if (!list.children.length) list.textContent = 'Nenhum bloqueio cadastrado.';
 }, () => { list.textContent = 'Não foi possível carregar os bloqueios.'; });
}
function checkAdminLogin(){action(async()=>{await firebase.auth().signInWithEmailAndPassword(document.getElementById('admin-email').value.trim(),document.getElementById('admin-pass').value);});}
document.addEventListener('DOMContentLoaded',()=>{
 db.collection('procedimentos').onSnapshot(snap=>{const select=document.getElementById('procedure-select'), old=select?.value; proceduresData=snap.docs.filter(d=>d.id!=='_config').map(d=>({...d.data(),id:d.id})); renderProcedures(); if(select && old)select.value=old; updateBookingCost(); if(firebase.auth().currentUser?.uid===ADMIN_UID)renderAdminCatalog(document.getElementById('admin-procedures-list'));},()=>{const grid=document.getElementById('procedures-grid');if(grid)grid.textContent='Catálogo indisponível. Tente novamente.';});
 renderReviews(); setupBookingSystem();
 if(document.getElementById('login-box'))firebase.auth().onAuthStateChanged(user=>{const ok=user?.uid===ADMIN_UID; document.getElementById('login-box').classList.toggle('hidden',ok);document.getElementById('admin-content').classList.toggle('hidden',!ok); if(unsubscribeBlocks){unsubscribeBlocks();unsubscribeBlocks=null;} if(ok){watchAdminBlocks();renderAdminCatalog(document.getElementById('admin-procedures-list'));loadAdminData();}else if(user){firebase.auth().signOut();alert('Conta não autorizada');}});
});
