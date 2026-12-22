
let crises = JSON.parse(
localStorage.getItem("krizMasasiKayitlari") || "[]"
);

const form = document.getElementById("crisisForm");

form.addEventListener("submit", function(e) {
e.preventDefault();

const crisis = {
id: Date.now(),
institution: document.getElementById("institution").value.trim(),
title: document.getElementById("title").value.trim(),
type: document.getElementById("type").value,
severity: document.getElementById("severity").value,
description: document.getElementById("description").value.trim(),
status: "Açık"
};

crises.push(crisis);
save();
form.reset();
render();
});

function save() {
localStorage.setItem(
"krizMasasiKayitlari",
JSON.stringify(crises)
);
}

function changeStatus(id) {
const item = crises.find(c => c.id === id);

if (item) {
item.status = item.status === "Açık" ? "Çözüldü" : "Açık";
save();
render();
}
}

function deleteCrisis(id) {
if (confirm("Bu kriz kaydını silmek istiyor musunuz?")) {
crises = crises.filter(c => c.id !== id);
save();
render();
}
}

function render() {
const search = document.getElementById("search").value.toLocaleLowerCase("tr");

const filtered = crises.filter(c =>
(c.institution + " " + c.title)
.toLocaleLowerCase("tr")
.includes(search)
);

document.getElementById("total").textContent = crises.length;

document.getElementById("open").textContent =
crises.filter(c => c.status === "Açık").length;

document.getElementById("done").textContent =
crises.filter(c => c.status === "Çözüldü").length;

const records = document.getElementById("records");

if (filtered.length === 0) {
records.innerHTML = '<p class="empty">Henüz kriz kaydı bulunmuyor.</p>';
} else {
records.innerHTML = filtered.map(c => `
<div class="record">
<h3>${escapeHTML(c.title)}</h3>
<p><b>Kurum:</b> ${escapeHTML(c.institution)}</p>
<span class="tag">${escapeHTML(c.type)}</span>
<span class="tag">Önem: ${escapeHTML(c.severity)}</span>
<p>${escapeHTML(c.description)}</p>
<p class="${c.status === "Açık" ? "open" : "done"}">
<b>Durum: ${c.status}</b>
</p>
<button class="resolve" onclick="changeStatus(${c.id})">
${c.status === "Açık" ? "Çözüldü Olarak İşaretle" : "Yeniden Aç"}
</button>
<button class="delete" onclick="deleteCrisis(${c.id})">Sil</button>
</div>
`).join("");
}

const types = [
"Müşteri şikâyeti",
"Sosyal medya krizi",
"Ürün veya hizmet sorunu",
"Marka itibarı",
"Yanlış bilgi",
"Diğer"
];

document.getElementById("report").innerHTML = types.map(type => {
const count = crises.filter(c => c.type === type).length;
const percent = crises.length
? Math.round(count / crises.length * 100)
: 0;

return `<p><b>${type}:</b> ${count} kayıt (%${percent})</p>`;
}).join("");
}

function escapeHTML(value) {
return String(value).replace(/[&<>"']/g, char => ({
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;",
"'": "&#39;"
})[char]);
}

document.getElementById("search").addEventListener("input", render);

render();