// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Ask, offer, walk away, get called back
  function scene(p) {
    const a = part(p, 0, 0.12), w = part(p, 0.52, 0.66), k = part(p, 0.78, 0.9), x = 60 + a * 90 - w * 110 + k * 130, mv = (a > 0 && a < 1) || (w > 0 && w < 1) || (k > 0 && k < 1); $("by").setAttribute("transform", `translate(${x} ${548 - (mv ? Math.abs(Math.sin(p * 120)) * 9 : 0)}) scale(${w > 0 && k <= 0 ? -1.05 : 1.05} 1.05)`);
    const n1 = p < 0.24 ? "500" : p < 0.5 ? "Ah! 450" : p < 0.62 ? "400!" : p < 0.76 ? "350!!" : p < 0.92 ? "300" : "Deal!", n2 = p < 0.5 ? "200" : "300"; $("t1").textContent = n1; $("t1").setAttribute("font-size", n1.length > 5 ? 38 : 46); $("t2").textContent = n2; $("b1").setAttribute("transform", `translate(316 206) rotate(${p > 0.54 && p < 0.78 ? Math.sin(p * 140) * 4 : 0})`); $("b1").style.opacity = (p > 0.12 && p < 0.3) || p > 0.36 ? 1 : 0;
    $("b2").setAttribute("transform", `translate(${Math.max(112, x)} 304)`); $("b2").style.opacity = (p > 0.27 && p < 0.5) || (p > 0.86 && p < 0.99) ? 1 : 0; $("se").setAttribute("transform", `translate(${p > 0.54 && p < 0.78 ? -40 : 0} ${p > 0.3 && p < 0.5 ? 10 : 0}) rotate(${p > 0.3 && p < 0.5 ? 5 : p > 0.54 && p < 0.78 ? -9 : 0} 166 440)`); $("gs").style.opacity = p > 0.92 ? 1 : 0; $("bm").setAttribute("d", p > 0.9 ? "M-10-140q10 10 20 0" : p > 0.24 && p < 0.76 ? "M-10-134q10-8 20 0" : "M-8-138h16");
  }
  const AT = [0, 0.24, 0.5, 0.76]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
