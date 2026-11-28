// منطق السلة (مشترك بين كل الصفحات). السلة محفوظة في المتصفح (localStorage)
// رقم واتساب اللي الطلبات هتوصله: بالصيغة الدولية من غير + ولا صفر في الأول
// مثال: 01012345678 بيبقى 201012345678   (غيّر الرقم ده برقمك قبل النشر)
const WHATSAPP_NUMBER = "201270391737";

// نص شريط الإعلان اللي فوق (سيبه فاضي "" لو مش عايزه)
const ANNOUNCEMENT = "شحن لكل المحافظات - الدفع عند الاستلام";

// حسابات السوشيال في الفوتر: حط لينك حسابك بين العلامتين، ولو فاضي مش هيظهر
const SOCIAL = {
  instagram: "https://www.instagram.com/vaerix.eg",
  tiktok: ""       // مثال: "https://tiktok.com/@اسم_حسابك"
};

const CART_KEY = "vaerix_cart";
const WISH_KEY = "vaerix_wish";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (e) { return []; }
}

function saveCart(cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  updateBadge();
}

// إضافة منتج: لو نفس المنتج ونفس المقاس موجود، نزوّد الكمية بس
function addToCart(id, size, qty) {
  const cart = getCart();
  const found = cart.find(function (i) { return i.id === id && i.size === size; });
  if (found) { found.qty += qty; }
  else { cart.push({ id: id, size: size, qty: qty }); }
  saveCart(cart);
}

function cartCount() {
  return getCart().reduce(function (sum, i) { return sum + i.qty; }, 0);
}

// الرقم الصغير على كلمة السلة
function updateBadge() {
  const b = document.getElementById("badge");
  if (b) {
    const n = cartCount();
    b.innerText = n;
    b.style.display = n > 0 ? "inline-block" : "none";
  }
}

// ===== المفضلة =====
function getWish() {
  try { return JSON.parse(localStorage.getItem(WISH_KEY)) || []; }
  catch (e) { return []; }
}
function isWished(id) { return getWish().indexOf(id) !== -1; }
function toggleWish(id) {
  let w = getWish();
  if (w.indexOf(id) === -1) { w.push(id); }
  else { w = w.filter(function (x) { return x !== id; }); }
  try { localStorage.setItem(WISH_KEY, JSON.stringify(w)); } catch (e) {}
  return w.indexOf(id) !== -1;     // true لو بقى في المفضلة
}

// ===== شريط الإعلان + الفوتر (بيتحطوا تلقائي في كل الصفحات) =====
function buildExtras() {
  if (ANNOUNCEMENT) {
    const bar = document.createElement("div");
    bar.className = "announce";
    bar.innerText = ANNOUNCEMENT;
    document.body.insertBefore(bar, document.body.firstChild);
  }

  // أيقونات واتساب وانستجرام في الهيدر
  const nav = document.querySelector(".nav-links");
  if (nav) {
    const ig = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>';
    const wa = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
    let icons = '<a class="wa" href="https://wa.me/' + WHATSAPP_NUMBER + '" target="_blank" title="واتساب" aria-label="واتساب">' + wa + '</a>';
    if (SOCIAL.instagram) icons += '<a class="ig" href="' + SOCIAL.instagram + '" target="_blank" title="انستجرام" aria-label="انستجرام">' + ig + '</a>';
    nav.insertAdjacentHTML("beforeend", icons);
  }

  const f = document.getElementById("footer");
  if (f) {
    let links = '<a href="https://wa.me/' + WHATSAPP_NUMBER + '" target="_blank">واتساب</a>';
    if (SOCIAL.instagram) links += '<a href="' + SOCIAL.instagram + '" target="_blank">انستجرام</a>';
    if (SOCIAL.tiktok) links += '<a href="' + SOCIAL.tiktok + '" target="_blank">تيك توك</a>';
    f.innerHTML = '<div class="logo">VÆRIX</div>' +
      '<div class="social">' + links + '</div>' +
      '<div>جميع الحقوق محفوظة © 2026</div>';
  }
}

document.addEventListener("DOMContentLoaded", function () {
  updateBadge();
  buildExtras();
});
