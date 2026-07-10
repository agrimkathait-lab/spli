const products = [
  { name: "7 sec Biological Indicator for Steam – Photon", code: "BT225", category: "Steam", image: "https://back.terragene.com/wp-content/uploads/2026/05/7-sec-Biological-Indicator-for-Steam-Photon-2.png", desc: "Ultra-rapid 7-second fluorescence readout for steam sterilization validation. Geobacillus stearothermophilus ATCC 7953, 10⁶ spores." },
  { name: "Biological Indicator for EO Sterilization", code: "BT10", category: "ETO", image: "https://back.terragene.com/wp-content/uploads/2026/05/48h-Biological-Indicator-for-EtO-5.png", desc: "Self-contained biological indicator for ethylene oxide sterilization. Bacillus atrophaeus ATCC 9372, 10⁶ spores, 48h readout." },
  { name: "EO Rapid Biological Indicator", code: "BT110", category: "ETO", image: "https://back.terragene.com/wp-content/uploads/2026/05/48h-Biological-Indicator-for-EtO-5.png", desc: "Rapid 4-hour readout EO biological indicator for fast and reliable ethylene oxide sterilization validation." },
  { name: "Biological Indicator for Steam Sterilization", code: "BT20", category: "Steam", image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png", desc: "Standard 24h self-contained biological indicator for steam sterilization. 121°C–135°C, vacuum & gravity displacement." },
  { name: "Self-contained Spore Ampoules for Steam", code: "BT22/6", category: "Steam", image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png", desc: "Self-contained spore ampoules for industrial steam sterilization of liquids. 10⁶ spores, 0.25ml culture medium." },
  { name: "Steam Rapid Biological Indicator", code: "BT220", category: "Steam", image: "https://www.graylinemedical.com/cdn/shop/products/TEFBT220_PRI01_1200x1200.jpg?v=1597359191", desc: "Rapid 3-hour fluorescence readout biological indicator for steam sterilization with quick, reliable results." },
  { name: "Steam Super Rapid Biological Indicator", code: "BT222", category: "Steam", image: "https://www.graylinemedical.com/cdn/shop/products/TEFBT222_PRI01_1200x1200.jpg?v=1597359193", desc: "Super rapid 1-hour readout biological indicator for steam sterilization. Fluorescence-based detection system." },
  { name: "Steam Ultra Rapid Biological Indicator", code: "BT224", category: "Steam", image: "https://back.terragene.com/wp-content/uploads/2026/05/20min-Biological-Indicator-for-Steam-4.png", desc: "Ultra-rapid 20-minute readout biological indicator for the fastest steam sterilization validation available." },
  { name: "Self-contained Spore Ampoules for Steam", code: "BT23/6", category: "Steam", image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png", desc: "Self-contained spore ampoules for reliable steam sterilization monitoring. 10⁶ spores, 2ml culture medium." },
  { name: "Low Temperature Biological Steam Indicator", code: "BT24/6", category: "Steam", image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png", desc: "Low temperature biological indicator for specialized steam sterilization cycles. Designed for sensitive instruments." },
  { name: "Biological Indicator for Dry Heat Sterilization", code: "BT30", category: "Dry Heat", image: "https://back.terragene.com/wp-content/uploads/2026/05/48h-Biological-Indicator-for-Dry-Heat-1.png", desc: "Biological indicator specifically designed for dry heat sterilization validation. 48h readout at 37°C." },
  { name: "ETO Biological Indicator Spore Strips", code: "BT40/6", category: "ETO", image: "https://back.terragene.com/wp-content/uploads/2026/05/48h-Biological-Indicator-for-EtO-5.png", desc: "ETO biological indicator spore strips for ethylene oxide sterilization monitoring. Bacillus atrophaeus ATCC 9372." },
  { name: "Biological Indicator Spore Strips", code: "BT50/6", category: "Steam", image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Steam-4.png", desc: "Biological indicator spore strips for steam sterilization process validation. Geobacillus stearothermophilus." },
  { name: "Biological Indicator for Hydrogen Peroxide", code: "BT91", category: "H2O2", image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Hydrogen-Peroxide-4.png", desc: "24-hour self-contained biological indicator for plasma/vaporized hydrogen peroxide sterilization monitoring." },
  { name: "Spore Coupon for Hydrogen Peroxide", code: "BT93/6", category: "H2O2", image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Hydrogen-Peroxide-4.png", desc: "Spore coupon designed for hydrogen peroxide plasma sterilization validation. 10⁶ spores per coupon." },
  { name: "Spore Coupons for H₂O₂ Sterilization", code: "BT93/6", category: "H2O2", image: "https://back.terragene.com/wp-content/uploads/2026/05/24h-Biological-Indicator-for-Hydrogen-Peroxide-4.png", desc: "Spore coupons for hydrogen peroxide sterilization process monitoring. Enclosed in Tyvek envelope." }
];

let activeFilter = "All";

function renderFilterTabs() {
  const categories = ["All", "Steam", "ETO", "Dry Heat", "H2O2"];
  const labels = { "All": "All Products", "Steam": "Steam", "ETO": "Ethylene Oxide", "Dry Heat": "Dry Heat", "H2O2": "Hydrogen Peroxide" };
  document.getElementById("filterTabs").innerHTML = categories.map(cat => 
    `<button class="filter-tab ${cat === activeFilter ? 'active' : ''}" onclick="setFilter('${cat}')">${labels[cat]}</button>`
  ).join("");
}

function setFilter(cat) { activeFilter = cat; renderFilterTabs(); renderProducts(); }

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const filtered = activeFilter === "All" ? products : products.filter(p => p.category === activeFilter);
  grid.innerHTML = filtered.map((p, i) => `
    <div class="product-card" style="animation: fadeInUp 0.4s ease ${i * 0.05}s both;">
      <div class="product-img-wrap">
        <span class="product-category-tag">${p.category}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy"
          onerror="this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22%3E%3Crect fill=%22%23f0f9f8%22 width=%22400%22 height=%22400%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%231e8276%22 font-family=%22sans-serif%22 font-size=%2248%22 font-weight=%22bold%22%3E${p.code}%3C/text%3E%3C/svg%3E';this.style.objectFit='contain'">
      </div>
      <div class="product-info">
        <div class="product-code">${p.code}</div>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <button class="btn-enquire" onclick="enquireProduct('${p.code}')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Enquire Now
        </button>
      </div>
    </div>
  `).join("");
}

function enquireProduct(code) {
  openQuoteModal();
  setTimeout(() => { const input = document.getElementById('quoteProduct'); if (input) input.value = code; }, 100);
}

function openQuoteModal() { document.getElementById("quoteModal").classList.add("open"); document.body.style.overflow = "hidden"; }
function openPartnerModal() { document.getElementById("partnerModal").classList.add("open"); document.body.style.overflow = "hidden"; }
function closeModal(id) { document.getElementById(id).classList.remove("open"); document.body.style.overflow = ""; }

document.addEventListener("click", (e) => { if (e.target.id === "quoteModal") closeModal("quoteModal"); if (e.target.id === "partnerModal") closeModal("partnerModal"); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeModal("quoteModal"); closeModal("partnerModal"); } });

function submitQuote(e) {
  e.preventDefault();
  const inputs = e.target.querySelectorAll("input, textarea");
  let msg = "Hello SPL Biotech, I would like to request a quote.\n\n";
  inputs.forEach(input => { if (input.value.trim()) msg += `${input.placeholder.replace(' *','')}: ${input.value}\n`; });
  window.open(`https://wa.me/919871709276?text=${encodeURIComponent(msg)}`, "_blank");
  e.target.reset(); closeModal("quoteModal"); showToast();
}

function submitPartner(e) {
  e.preventDefault();
  const inputs = e.target.querySelectorAll("input, textarea");
  let msg = "Hello SPL Biotech, I would like to partner with you.\n\n";
  inputs.forEach(input => { if (input.value.trim()) msg += `${input.placeholder.replace(' *','')}: ${input.value}\n`; });
  window.open(`https://wa.me/919871709276?text=${encodeURIComponent(msg)}`, "_blank");
  e.target.reset(); closeModal("partnerModal"); showToast();
}

function showToast() { const t = document.getElementById("toast"); t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 3500); }
function toggleMobileMenu() { document.getElementById("mobileMenu").classList.toggle("open"); }
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); document.getElementById("mobileMenu").classList.remove("open"); }

document.querySelectorAll("#mobileMenu a").forEach(a => { a.addEventListener("click", () => document.getElementById("mobileMenu").classList.remove("open")); });

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;
  const header = document.getElementById("header");
  const backToTop = document.getElementById("backToTop");
  const progress = document.getElementById("scrollProgress");
  if (scrolled > 10) header.classList.add("scrolled"); else header.classList.remove("scrolled");
  if (scrolled > 400) backToTop.classList.add("show"); else backToTop.classList.remove("show");
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (scrolled / docHeight) * 100 + "%";
});

renderFilterTabs();
renderProducts();
