const C = "ponproj-v2";
const DATA = "ponproj-data";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(Promise.all([clients.claim(), caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("ponproj-v") && k !== C).map((k) => caches.delete(k))))])));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  e.respondWith(
    fetch(r.mode === "navigate" ? new Request(r, { cache: "no-cache" }) : r)
      .then((res) => { const c = res.clone(); caches.open(C).then((x) => x.put(r, c)); return res; })
      .catch(() => caches.match(r))
  );
});

// ---- Pengingat latihan H-1 ----
const sigOf = (s) => [s.title, s.km, s.dur, s.pace, s.zone, s.note].join("|");
function due(data, now) {
  if (!data || !data.on) return null;
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  if (now.getHours() < data.hour) return null;
  const tm = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
  const s = (data.sessions || []).find((x) => x.date === tm && x.type !== "rest");
  if (!s) return null;
  const sig = sigOf(s);
  if (data.last === tm && (data.lastSig === undefined || data.lastSig === sig)) return null;
  return { s, tm, sig, changed: data.last === tm };
}
async function readData() {
  const c = await caches.open(DATA);
  const r = await c.match("reminder.json");
  return r ? r.json() : null;
}
async function writeData(d) {
  const c = await caches.open(DATA);
  await c.put("reminder.json", new Response(JSON.stringify(d), { headers: { "Content-Type": "application/json" } }));
}
async function remind() {
  const d = await readData();
  const x = due(d, new Date());
  if (!x) return;
  const s = x.s;
  const body = [s.km ? `${s.km} km` : s.dur ? `${s.dur} menit` : "", s.pace ? `pace ${s.pace}/km` : "", s.zone || ""].filter(Boolean).join(" • ") + (s.note ? "\n" + s.note : "");
  try {
    await self.registration.showNotification((x.changed ? "Diubah, besok: " : "Besok: ") + s.title, { body, icon: "icon-192.png", badge: "icon-192.png", tag: "ponproj-" + x.tm, renotify: true, data: { url: "./" } });
    d.last = x.tm;
    d.lastSig = x.sig;
    await writeData(d);
  } catch (err) {}
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "ponproj-reminder") e.waitUntil(remind()); });
self.addEventListener("message", (e) => { if (e.data === "check-reminder") e.waitUntil(remind()); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    for (const c of cs) { if ("focus" in c) return c.focus(); }
    return clients.openWindow("./");
  }));
});
