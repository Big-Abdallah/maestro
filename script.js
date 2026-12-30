// رقم الواتساب بالصيغة الدولية
const WHATSAPP = "201020100179";
// عدّل الأسعار من هنا: اسم:سعر أو اسم:سعر/سعر
const MENU = [
["بيتزا",["M","L"],"مارجرينا:130/155,ميكس تشيز:135/165,ميكس رايق:195/215,بانيه بارد:155/175,كرانشي:180/200,كريسي:160/180,تشيكن باربيكيو:200/220,تشيكن رانش:200/220,سموكد تشيكن:205/225,ميكس انشيكن:175/195,شيش طاووق:190/210,استربس:175/195,زنجر هالبينو حار:180/200,ميكس ماسترو:180/200,ميكس لحوم:170/190,هوت دوج:160/180,تونة:200/220,بيبروني:160/180,استربس فريش:205/225,سموكي ماسترو:165/185,اسبيشيال ماسترو:200/220,ميكس بوم:215/235,ماسترو 2 صنفين من اختيارك:200/220,ماسترو 4:210/240"],
["برجر",0,"جاردن بيف:150,ستاكي بيف:165,أمريكان برجر بيف:165,ماسترو سموكي بيف:170,كينج ماك:185,برجر استربس:165,برجر ماسترو:185"],
["كريب",["عادي","كونو"],"بطاطس:85/100,بانيه بارد:100/115,بانيه حار:100/115,كرسبي:105/120,كوردن بلو:115/130,زنجر حار:120/135,استربس بارد:120/135,سوبر كرانشي:125/140,شيش:125/145,فاهيتا فراخ:125/145,استربس فريش:135/150,هوت دوج:100/115,ميكس انشيكن:115/130,كفتة فحم:100/115,ميكس لحوم:110/125"],
["ميكس كريب",["عادي","كونو"],"ميكس فاخر:120/135,ميكس ميل:130/145,ميكس ديناميت:120/135,ميكس ماسترو:115/130,ميكس رايق:130/145,ميكس فاير:115/130,ميكس اسبيشيال ماسترو:140/155,ميكس الدفعة:115/130,ميكس تشيكن بوم:150/165,ميكس هامر:120/140,ميكس حجي:145/160"],
["سندوتشات",0,"كرانشي استربل:155,كرانشي هالبينو:165,فاهيتا:180,هوت دوج:160,استيشال ماسترو:185"],
["سوري",0,"بطاطس جبن:50,فراخ:65,استربس:65,كوردن:65,لحوم:60,بانيه:50"],
["رول",0,"تشيزي استربس رول حار:140,زنجر رول:145,كوردن بلو رول:130,ميكس بيف رول:145,ميكس فاير رول:135"],
["مكرونة",0,"نجرسكو:140,وايت أند تشيز:120,تشيكن وايت تشيز:185,استربس:170,ديمي بيف:185"],
["مقبلات",0,"بوم فريت:30,بوم فريت تشيليز:75,حلقات بصل:65,سموك بوم فريت:80,تكليس تشيكن:115,موزاريلا استيكس:80"]
];
// المكونات: "القسم|الصنف": "المكونات"
const DESC = {
"رول|تشيزي استربس رول حار":"استربس حار + خس + خضار + جبنة موتزاريلا + جبنة رومي + صوص الشيدر",
"رول|زنجر رول":"استربس + خس + خضار + جبنة موتزاريلا + جبنة رومي + الصوص",
"رول|كوردن بلو رول":"كوردن بلو + خس + خضار + جبنة موتزاريلا + جبنة رومي + الصوص",
"رول|ميكس بيف رول":"بانيه + زنجر + كوردن + شيش + تركي مدخن + خس + صوص",
"رول|ميكس فاير رول":"بانيه بارد + هوت دوج + شيش + كفتة فحم + خس + الصوص",
"ميكس كريب|ميكس فاخر":"بانيه بارد + بانيه حار + شيش طاووق + استربس",
"ميكس كريب|ميكس ميل":"بانيه + زنجر + كوردن + شيش + تركي مدخن",
"ميكس كريب|ميكس ديناميت":"بانيه حار + استربس حار + كوردن بلو + هالبينو",
"ميكس كريب|ميكس ماسترو":"زنجر + كوردن بلو + تركي مدخن",
"ميكس كريب|ميكس رايق":"استربس + شيش + تركي مدخن",
"ميكس كريب|ميكس فاير":"بانيه بارد + هوت دوج + شيش + كفتة فحم",
"ميكس كريب|ميكس اسبيشيال ماسترو":"كوردن + استربس حار + شيش + هوت دوج + كفتة + تركي مدخن + بيومي",
"ميكس كريب|ميكس الدفعة":"شيش طاووق + كفتة فحم + بيومي + تركي مدخن",
"ميكس كريب|ميكس تشيكن بوم":"تركي مدخن + استربس فريش + زنجر + موتزاريلا",
"ميكس كريب|ميكس هامر":"تركي مدخن + شيش طاووق + زنجر + كفتة فحم",
"ميكس كريب|ميكس حجي":"تركي مدخن + شيش طاووق + استربس فريش + زنجر + صوص شيدر",
"بيتزا|ماسترو 2 صنفين من اختيارك":"اختيار صنفين",
"بيتزا|ماسترو 4":"جبن + فراخ + لحوم + استربس"
};
// أيقونات مرسومة بنفس ترتيب الأقسام
const ICONS = [
 '<path d="M6 14c11-8 25-8 36 0L24 43zM9 19c9-6 21-6 30 0"/><circle cx="19" cy="23" r="2.5"/><circle cx="28" cy="27" r="2.5"/>',
 '<path d="M7 21c0-18 34-18 34 0zM7 27l6 4 6-4 6 4 6-4 6 4 4-4M7 36h34c0 4-3 6-6 6H13c-3 0-6-2-6-6z"/>',
 '<path d="M9 17h30L24 44zM9 17c2-12 12-12 15-4 3-9 14-8 15 4M16 25l13 10"/>',
 '<path d="M9 19h30L24 44zM9 19c0-8 8-10 11-6 2-9 14-9 15 0 5-1 6 4 4 6M18 27h12M21 33h6"/>',
 '<path d="M5 34L40 10l3 24zM5 34v6h38v-6M14 34l6-4 6 4 6-4 6 4"/>',
 '<path d="M13 16l9 28h6l7-28zM13 16c2-12 8-10 10-4 2-10 12-8 12 4M17 28h15"/>',
 '<path d="M8 30L30 8c6-4 14 4 10 10L18 40c-6 4-14-4-10-10zM20 18l10 10M14 24l10 10"/>',
 '<path d="M5 26h38c0 10-8 17-19 17S5 36 5 26zM12 26c0-10 12-10 12 0M22 26c0-12 14-12 14 0M31 5l-5 15M38 7l-7 14"/>',
 '<path d="M12 22h24l-4 22H16zM15 22l-3-14 6-1 2 15M22 22V5h6v17M30 22l3-16 6 2-4 14"/>'
].map(p => `<svg viewBox="0 0 48 48" aria-hidden="true">${p}</svg>`);
const CATS = MENU.map(([name, sizes, items], id) => ({ id, name, icon: ICONS[id],
  items: items.split(",").map(s => { const [n, p] = s.split(":"); return { n, d: DESC[`${name}|${n}`] || "", cat: name, sizes, prices: p.split("/").map(Number) }; }) }));
const $ = s => document.querySelector(s);
const norm = s => s.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[\u064B-\u0652]/g, "").trim();
const wa = text => `https://wa.me/${WHATSAPP}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const order = (item, i) => wa(`أهلاً ماسترو، عايز أطلب: ${item.n} (${item.cat}${item.sizes ? "، " + item.sizes[i] : ""}) - ${item.prices[i]} جنيه`);
const row = item => `<div class="item"><span>${item.n}${item.d ? `<em>${item.d}</em>` : ""}</span><span class="price">${item.prices.map((p, i) =>
  `<a href="${order(item, i)}" target="_blank" rel="noopener"><small>${item.sizes ? item.sizes[i] : "اطلب"}</small>${p}</a>`).join("")}</span></div>`;
let current = null;

function render() {
  const q = norm($("#search").value);
  let html;
  if (!current && !q) {
    html = `<div class="cards">${CATS.map(c => `<a class="card" href="#c${c.id}"><i>${c.icon}</i><b>${c.name}</b><span>${c.items.length} صنف، من ${Math.min(...c.items.map(x => x.prices[0]))} جنيه</span></a>`).join("")}</div>`;
  } else {
    html = (current ? [current] : CATS).map(c => {
      const rows = c.items.filter(x => norm(`${x.n} ${x.d}`).includes(q)).map(row).join("");
      return rows && `${current ? "" : `<h3>${c.name}</h3>`}<div class="grid">${rows}</div>`;
    }).join("") || "<p>مفيش صنف بالاسم ده، جرّب كلمة تانية.</p>";
  }
  $("#list").innerHTML = html;
}

// كل قسم له صفحة بلينك خاص: #c0, #c1 ...
function route(scroll = true) {
  const m = location.hash.match(/^#c(\d+)$/);
  current = m ? CATS[m[1]] || null : null;
  document.querySelectorAll("#home,#gallery,#about,#contact").forEach(s => s.hidden = !!current);
  $("#back").hidden = $("#tabs").hidden = !current;
  $("#title").innerHTML = current ? `${current.icon} ${current.name}` : "المنيو";
  $("#tabs").innerHTML = CATS.map(c => `<a href="#c${c.id}" class="${c === current ? "on" : ""}">${c.name}</a>`).join("");
  $("#search").value = "";
  render();
  if (!scroll) return;
  if (current) {
    window.scrollTo({ top: 0, behavior: "instant" });
    $("#tabs .on").scrollIntoView({ block: "nearest", inline: "center" });
  } else if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
window.onhashchange = () => route();
$("#back").onclick = () => location.hash = "menu";
$("#search").oninput = render;
route(!!location.hash);

document.querySelectorAll(".wa").forEach(a => { a.href = wa(); a.target = "_blank"; a.rel = "noopener"; });

// محتار تاكل إيه؟
CATS.forEach(c => $("#pickCat").add(new Option(c.name, c.id)));
let timer;
const stop = () => { clearInterval(timer); $("#go").disabled = false; };
$("#lucky").onclick = () => { $("#reel").textContent = "؟"; $("#result").innerHTML = ""; $("#spin").showModal(); };
$("#close").onclick = () => $("#spin").close();
$("#spin").onclose = stop;
$("#go").onclick = () => {
  const max = +$("#budget").value, id = $("#pickCat").value;
  const pool = (id === "" ? CATS : [CATS[id]]).flatMap(c => c.items).filter(x => x.prices[0] <= max);
  $("#result").innerHTML = "";
  if (!pool.length) return $("#reel").textContent = "مفيش حاجة بالسعر ده هنا";
  $("#go").disabled = true;
  let ticks = 0;
  timer = setInterval(() => {
    const x = pool[Math.floor(Math.random() * pool.length)];
    $("#reel").textContent = x.n;
    if (++ticks === 22) { stop(); $("#result").innerHTML = row(x); }
  }, 90);
};

$("#toggle").onclick = () => $("#toggle").setAttribute("aria-expanded", $("#links").classList.toggle("open"));
$("#links").onclick = () => $("#links").classList.remove("open");
$("#year").textContent = new Date().getFullYear();

// شريط الصور: حط الصور في فولدر images بأسماء 1.jpg لحد 10.jpg
const shots = Array.from({ length: 10 }, (_, i) => `<figure><span>صورة ${i + 1}</span><img src="images/${i + 1}.jpg" alt="من أكل ماسترو" onerror="this.remove()"></figure>`).join("");
$("#track").innerHTML = shots + shots;



// تيم رأس السنة 2027: بيختفي لوحده بعد 7 يناير
(() => {
  if (new Date() >= new Date(2027, 0, 8)) return;

  const style = document.createElement("style");
  style.textContent = `
.lights{position:sticky;top:64px;z-index:5;height:0;display:flex;justify-content:space-around;pointer-events:none}
.lights i{width:8px;height:12px;border-radius:50%;background:#ffd36b;box-shadow:0 0 10px currentColor;color:#ffd36b;animation:blink 1.4s infinite alternate}
.lights i:nth-child(3n){background:#ff6b5a;color:#ff6b5a;animation-delay:.5s}
.lights i:nth-child(3n+1){background:#7ddc8b;color:#7ddc8b;animation-delay:.9s}
@keyframes blink{to{opacity:.3}}
.flake{position:fixed;top:-20px;z-index:3;pointer-events:none;color:#fff;animation:fall linear infinite}
@keyframes fall{to{transform:translate(30px,105vh) rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.flake{display:none}}`;
  document.head.append(style);

  document.querySelector(".nav").insertAdjacentHTML("afterend",
    `<div class="lights" aria-hidden="true">${"<i></i>".repeat(18)}</div>`);

  for (let i = 0; i < 25; i++) {
    const f = document.createElement("span");
    f.className = "flake";
    f.textContent = "❄";
    f.setAttribute("aria-hidden", "true");
    f.style.cssText = `left:${Math.random() * 100}%;font-size:${8 + Math.random() * 12}px;opacity:${0.3 + Math.random() * 0.5};animation-duration:${7 + Math.random() * 8}s;animation-delay:-${Math.random() * 15}s`;
    document.body.append(f);
  }
})();



