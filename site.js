const scenes = {
  group: { title: "دوستان", subtitle: "گفتگوی گروهی", messages: [
    { name: "مینا", text: "برای جمعه برنامه‌ای داریم؟", time: "۱۸:۴۲" },
    { mine: true, text: "چطوره بریم کوه؟", time: "۱۸:۴۳ · ✓✓" },
    { name: "آرش", text: "مسیر رو براتون می‌فرستم.", time: "۱۸:۴۴" }
  ] },
  voice: { title: "مینا", subtitle: "گفتگوی خصوصی", messages: [
    { text: "برنامه رو برام صوتی می‌فرستی؟", time: "۱۷:۲۰" },
    { mine: true, wave: true, text: "پیام صوتی · ۰:۲۴", time: "۱۷:۲۱ · ✓✓" },
    { text: "گوش دادم، ممنون!", time: "۱۷:۲۲" }
  ] },
  file: { title: "گروه سفر", subtitle: "گفتگوی گروهی", messages: [
    { name: "آرش", text: "نقشهٔ مسیر آماده شد.", time: "۲۰:۰۲" },
    { mine: true, text: "فایل · نقشهٔ مسیر.pdf", time: "۲۰:۰۳ · ✓✓" },
    { name: "مینا", text: "دریافت کردم!", time: "۲۰:۰۴" }
  ] }
};

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

const controls = document.querySelectorAll("[data-demo]");
const chat = document.querySelector("#demo-chat");
for (const button of controls) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    const scene = scenes[button.dataset.demo];
    for (const control of controls) control.setAttribute("aria-pressed", String(control === button));
    document.querySelector("#demo-title").textContent = scene.title;
    document.querySelector("#demo-subtitle").textContent = scene.subtitle;
    chat.replaceChildren(element("div", "date", "امروز"));
    for (const message of scene.messages) {
      const row = element("div", "bubble " + (message.mine ? "outgoing" : "incoming"));
      if (message.name) row.append(element("b", "", message.name));
      if (message.wave) {
        const wave = element("div", "wave");
        wave.setAttribute("aria-hidden", "true");
        [8, 14, 21, 12, 27, 16, 23, 10, 17, 26, 13, 7].forEach((height, index) => {
          const bar = element("i");
          bar.style.setProperty("--height", height + "px");
          bar.style.setProperty("--delay", (index * 0.06) + "s");
          wave.append(bar);
        });
        row.append(wave);
      }
      row.append(document.createTextNode(message.text), element("time", "", message.time));
      chat.append(row);
    }
  });
}
