// Small interactive scripts
document.querySelectorAll('.product-card').forEach(btn => {
  btn.addEventListener('click', ()=>{
    const modal = document.getElementById('modal');
    const mTitle = document.getElementById('mTitle');
    const mDesc = document.getElementById('mDesc');
    const mPrice = document.getElementById('mPrice');
    const mOrder = document.getElementById('mOrder');
    const mClose = document.getElementById('mClose');

    mTitle.textContent = btn.dataset.title;
    mDesc.textContent = btn.dataset.desc;
    mPrice.textContent = btn.dataset.price;
    mOrder.dataset.title = btn.dataset.title;
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    mClose.addEventListener('click', ()=>{ 
      modal.classList.add('hidden'); 
      modal.classList.remove('flex');
    });
  });
});

// Order -> WA link prefill
document.querySelectorAll('.btn-order').forEach(btn => {
  btn.addEventListener('click', ()=>{
    const title = btn.dataset.title;
    const wa = 'https://wa.me/?text=' + encodeURIComponent('Hai, saya tertarik dengan produk: ' + title + ' (via Velevia). Apa stok tersedia?');
    window.open(wa, '_blank');
  });
});

const mOrder = document.getElementById('mOrder');
mOrder.addEventListener('click', ()=>{
  const text = 'Hai, saya tertarik dengan produk: ' + mOrder.dataset.title + ' (via Velevia). Mohon info.';
  window.open('https://wa.me/?text='+encodeURIComponent(text), '_blank');
});

// Contact form -> open WA message
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('name').value || 'Pembeli';
  const email = document.getElementById('email').value;
  const msg = document.getElementById('message').value || '-';
  const text = `Halo, saya ${name}. Email: ${email}. Pesan: ${msg}`;
  window.open('https://wa.me/?text='+encodeURIComponent(text), '_blank');
});

// Language toggle
const langToggle = document.getElementById('langToggle');
let lang = 'id';
langToggle.addEventListener('click', ()=>{
  lang = lang === 'id' ? 'en' : 'id';
  langToggle.textContent = lang.toUpperCase();

  if(lang === 'en'){
    document.querySelector('h2').textContent = 'Velevia Product Catalog';
    document.querySelector('h3').textContent = 'Featured Products';
    document.querySelector('#kontak h4').textContent = 'Contact Us';
  } else {
    document.querySelector('h2').textContent = 'Katalog Produk Velevia';
    document.querySelector('h3').textContent = 'Produk Unggulan';
    document.querySelector('#kontak h4').textContent = 'Hubungi Kami';
  }
});

// Sort handler
document.getElementById('sort').addEventListener('change', (e)=>{
  alert('Fitur sort: ' + e.target.value + ' (implementasikan sorting jika perlu)');
});

// WhatsApp link
const waNumber = ''; // tambahkan nomor kamu di sini tanpa + atau 0 (misal 628123456789)
const waLink = document.getElementById('waLink');
if(waNumber){ 
  waLink.href = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent('Halo, saya tertarik dengan produk Velevia'); 
} else { 
  waLink.href = 'https://wa.me/?text=' + encodeURIComponent('Halo, saya tertarik dengan produk Velevia'); 
}
