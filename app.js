/* ============================================================
   GAWRGURA STORE — app.js
   Mode: Order langsung via WhatsApp
   ============================================================ */

const OWNER_WA = '62895411165811';
let selectedPkg = { id: null, label: null, display: null };

// ===== SELECT PACKAGE (dari card pricing) =====
function selectPackage(btn) {
  const card = btn.closest('.pricing-card');
  selectedPkg = {
    id:      card.dataset.package,
    label:   card.dataset.label,
    display: card.dataset.display,
  };
  openModal();
}

// ===== MODAL =====
function openModal() {
  document.getElementById('orderModal').classList.add('active');
  document.body.style.overflow = 'hidden';
  document.getElementById('selectedPkgName').textContent = selectedPkg.label || '—';

  // Pre-select radio
  document.querySelectorAll('input[name="paket"]').forEach(r => {
    r.checked = r.value === selectedPkg.id;
  });
}

function closeModal() {
  document.getElementById('orderModal').classList.remove('active');
  document.body.style.overflow = '';
}

function closeSuccessModal() {
  document.getElementById('successModal').classList.remove('active');
  document.body.style.overflow = '';
  document.getElementById('orderForm').reset();
}

// Klik overlay = tutup modal
document.getElementById('orderModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.getElementById('successModal').addEventListener('click', function(e) {
  if (e.target === this) closeSuccessModal();
});

// Update selected package saat radio berubah
document.querySelectorAll('input[name="paket"]').forEach(radio => {
  radio.addEventListener('change', function() {
    const card = document.querySelector(`.pricing-card[data-package="${this.value}"]`);
    selectedPkg = {
      id:      this.value,
      label:   this.dataset.label,
      display: card ? card.dataset.display : '',
    };
    document.getElementById('selectedPkgName').textContent = selectedPkg.label;
  });
});

// ===== FORM SUBMIT =====
document.getElementById('orderForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nama      = document.getElementById('nama').value.trim();
  const whatsapp  = document.getElementById('whatsapp').value.trim();
  const linkGroup = document.getElementById('linkGroup').value.trim();
  const radio     = document.querySelector('input[name="paket"]:checked');

  if (!nama || !whatsapp || !linkGroup) { showToast('⚠️ Isi semua field dulu!', 'error'); return; }
  if (!radio) { showToast('⚠️ Pilih paket dulu!', 'error'); return; }
  if (!/^[0-9]{10,15}$/.test(whatsapp)) { showToast('⚠️ Format nomor WA tidak valid!', 'error'); return; }

  const card    = document.querySelector(`.pricing-card[data-package="${radio.value}"]`);
  const label   = card ? card.dataset.label   : radio.dataset.label;
  const display = card ? card.dataset.display : '';

  const pesan =
    `🦈 *ORDER BOT — GawrGura Store*\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `👤 *Nama      :* ${nama}\n` +
    `📱 *Nomor WA  :* ${whatsapp}\n` +
    `🔗 *Link GC   :* ${linkGroup}\n` +
    `📦 *Paket     :* ${label}\n` +
    `💰 *Total     :* ${display}\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `Mohon segera diproses ya kak! 🙏`;

  closeModal();
  showSuccessModal({ nama, whatsapp, label, display });
  setTimeout(() => window.open(`https://wa.me/${OWNER_WA}?text=${encodeURIComponent(pesan)}`, '_blank'), 800);
});

// ===== SUCCESS MODAL =====
function showSuccessModal(data) {
  document.getElementById('successDetails').innerHTML = `
    <div class="detail-row"><span>👤 Nama</span><strong>${esc(data.nama)}</strong></div>
    <div class="detail-row"><span>📱 Nomor WA</span><strong>${esc(data.whatsapp)}</strong></div>
    <div class="detail-row"><span>📦 Paket</span><strong>${esc(data.label)}</strong></div>
    <div class="detail-row"><span>💰 Total</span><strong class="price-lunas">${esc(data.display)}</strong></div>
  `;
  document.getElementById('successModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

// ===== TOAST =====
function showToast(msg, type = '') {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.className = `toast ${type}`;
  requestAnimationFrame(() => {
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3200);
  });
}

// ===== HELPER =====
function esc(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(str || ''));
  return d.innerHTML;
}

// ===== ESC KEY =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeSuccessModal(); }
});