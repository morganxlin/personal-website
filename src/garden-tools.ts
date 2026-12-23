import { setupMusic } from "./music";
const wand = document.querySelector<HTMLButtonElement>("#wand")!;
const butterflies = document.querySelector<HTMLButtonElement>("#butterflies")!;
const music = document.querySelector<HTMLButtonElement>("#music")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
for (const button of [wand, butterflies, music]) button.hidden = false;

// Effects disappear on their own and never intercept clicks.
function scatterDust(count: number) {
  document.querySelectorAll(".effect.dust").forEach(el => el.remove());
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "effect dust";
    piece.setAttribute("aria-hidden","true");
    let x = (i + Math.random()) * innerWidth / count;
    let y = -14;
    let dx = Math.random()*70 - 35;
    let dy = innerHeight + 48;
    let duration = 2200 + Math.random()*1800;
    piece.style.backgroundColor = "#f2c338";
    piece.style.width = 7 + Math.random()*8 + "px";
    if (reduced.matches) {
      x = innerWidth*(i+1)/(count+1);
      y += 55 + (i%2)*26;
      dx = dy = 0;
      duration = 900;
    }
    piece.style.left = x+"px";
    piece.style.top = y+"px";
    document.body.append(piece);
    const angle = reduced.matches ? 0 : 150;
    const animation = piece.animate(reduced.matches ? [{opacity:1},{opacity:1}] : [
      {opacity:0,transform:"translate(-50%,-50%)"},
      {opacity:1,offset:.16},
      {transform:'translate('+dx*.48+'px,'+(dy*.35)+'px) rotate('+angle+'deg)',opacity:1,offset:.55},
      {transform:'translate('+dx+'px,'+dy+'px) rotate('+angle*1.6+'deg)',opacity:0}
    ],{duration,delay:reduced.matches ? 0 : Math.random()*1350,fill:"both"});
    animation.onfinish = () => piece.remove();
  }
}
wand.onclick = () => scatterDust(reduced.matches ? 6 : 64);
// A short flight from the toolbar, with a still version for reduced motion.
butterflies.onclick = () => {
  document.querySelectorAll(".butterfly").forEach(el => el.remove());
  const origin = butterflies.getBoundingClientRect();
  const count = innerWidth < 700 ? 3 : 5;
  for (let i = 0; i < count; i++) {
    const wing = document.createElement("span");
    wing.className = "effect butterfly";
    wing.setAttribute("aria-hidden", "true");
    wing.append(butterflies.querySelector("svg")!.cloneNode(true));
    wing.style.setProperty("--wing", ["var(--lavender)", "var(--sky)", "#f9d692"][i % 3]);
    wing.style.width = 18 + i * 2 + "px";
    wing.style.left = (reduced.matches ? (i+1)*innerWidth/(count+1) : origin.left+10) + "px";
    wing.style.top = origin.bottom + "px";
    document.body.append(wing);
    const x = origin.left + 60;
    const y = (innerHeight-origin.bottom) * (i+1)/(count+1);
    const flight = wing.animate(reduced.matches ? [{opacity:1},{opacity:1}] : [
      {opacity:0,transform:"translate(0,0)"},
      {opacity:1, transform:"translate("+(-x*.19)+"px,"+(y*.6)+"px) rotate(-24deg)"},
      {transform:"translate("+(-x*.55)+"px,"+(y*.36)+"px) rotate(17deg)"},
      {opacity:1,transform:"translate("+(-x*.78)+"px,"+y+"px) rotate(-17deg)"},
      {opacity:0,transform:"translate("+(-x)+"px,"+(y*.6)+"px)"}
    ], {duration: reduced.matches ? 1100 : 4300 + i*300, delay:i*130, fill:"both"});
    flight.onfinish = () => wing.remove();
  }
};
setupMusic(music);
document.addEventListener("astro:page-load", () => {
  if (reduced.matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add("bloom");
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll(".flower,.sprig").forEach(el => observer.observe(el));
  document.addEventListener("astro:before-swap", () => observer.disconnect(), {once:true});
});
