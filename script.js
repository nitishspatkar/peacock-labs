const $ = (id) => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Statistics with GoatCounter, without cookies. Off while SITE_CODE is empty.
   To switch on: put the site code here, for example "peacock-labs", and replace
   the text in privacy.html in the same change.
   Clicks are counted through the data-goatcounter-click attributes in index.html. */
const SITE_CODE = "";
const count = (path) => window.goatcounter?.count?.({ path, title: path, event: true });

if (SITE_CODE) {
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://gc.zgo.at/count.js";
  tag.dataset.goatcounter = `https://${SITE_CODE}.goatcounter.com/count`;
  document.head.append(tag);
}

/* Timeline: a quiet list beside the opening, on a wide screen only. The dates
   stay readable, and the dot falls gently from day one to year ten. Day one
   starts at the bottom of the first headline line, not at the top of the letters. */
const years = $("years");
const life = document.querySelector(".life");
const headline = document.querySelector("#top h1");

let falling = false;

const placeLife = () => {
  if (!life || !headline || falling) return;
  const wide = matchMedia("(min-width: 901px)").matches;
  if (!wide) {
    life.style.setProperty("--shift", "0px");
    return;
  }
  life.style.setProperty("--shift", "0px");
  const probe = document.createElement("span");
  probe.style.cssText = "display:inline-block;width:0;height:0;overflow:hidden;vertical-align:baseline";
  headline.insertBefore(probe, headline.firstChild);
  const baseline = probe.getBoundingClientRect().top;
  probe.remove();
  const day = years?.querySelector("li");
  const shift = day ? baseline - day.getBoundingClientRect().top : 0;
  life.style.setProperty("--shift", `${Math.max(0, shift)}px`);
};

placeLife();
if (headline) new ResizeObserver(placeLife).observe(headline);
const wideScreen = matchMedia("(min-width: 901px)");

const startYears = () => {
  if (!years || still || !wideScreen.matches || years.dataset.started) return;
  years.dataset.started = "1";
  const items = [...years.children];
  const box = years.parentElement;
  falling = true;

  box.classList.add("play");
  box.insertAdjacentHTML("afterbegin", `<span class="now" aria-hidden="true"></span>`);

  const centres = () =>
    items.map((item) => {
      const mark = item.querySelector("b");
      return mark.getBoundingClientRect().top - box.getBoundingClientRect().top + mark.offsetHeight / 2;
    });

  const markPassed = (y) => {
    const marks = centres();
    items.forEach((item, n) => item.classList.toggle("reached", y + 1 >= marks[n]));
  };

  const place = (y) => box.style.setProperty("--y", `${y}px`);

  const watch = () => {
    const now = box.querySelector(".now");
    const y = now.getBoundingClientRect().top + now.offsetHeight / 2 - box.getBoundingClientRect().top;
    markPassed(y);
    if (falling) requestAnimationFrame(watch);
  };

  const start = centres();
  place(start[0]);
  markPassed(start[0]);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      box.classList.add("fall");
      place(centres().at(-1));
      watch();
      setTimeout(() => {
        falling = false;
        const end = centres().at(-1);
        place(end);
        markPassed(end);
      }, 3100);
    });
  });

  new ResizeObserver(() => {
    if (falling) return;
    const marks = centres();
    place(marks.at(-1));
    markPassed(marks.at(-1));
  }).observe(box);
};

wideScreen.addEventListener("change", () => {
  placeLife();
  startYears();
});

if (document.fonts?.ready) document.fonts.ready.then(() => {
  placeLife();
  startYears();
});
else startYears();

/* What we do: the three verbs take a tail colour, once, when the heading arrives.
   Without script, or with reduced motion, the finished underlines are simply there. */
const say = document.querySelector(".say");

if (say && !still && "IntersectionObserver" in window) {
  say.classList.add("wait");
  const drawn = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      drawn.disconnect();
      say.classList.add("draw");
    },
    { threshold: 0.55 },
  );
  drawn.observe(say);
}

/* Projects: each mark plays once when it scrolls into view, and again when the
   pointer returns to it. Without motion, visitors see the finished drawings. */
const marks = document.querySelector(".proj");

if (marks && "IntersectionObserver" in window && !still) {
  marks.classList.add("play");

  const run = (svg) =>
    svg.getAnimations({ subtree: true }).forEach((a) => {
      a.currentTime = 0;
      a.play();
    });

  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        seen.unobserve(e.target);
        run(e.target);
      }),
    { threshold: 0.9, rootMargin: "0px 0px -12% 0px" },
  );

  marks.querySelectorAll("li").forEach((li) => {
    const svg = li.querySelector("svg");
    seen.observe(svg);
    li.addEventListener("mouseenter", () => {
      const done = svg.getAnimations({ subtree: true }).every((a) => a.playState === "finished");
      if (done) run(svg);
    });
  });
}

/* Contact: nothing is sent from the page. The message leaves through the
   visitor's own email app, or by copy and paste. The address is read from the
   link in index.html, so it is written in the HTML only. The draft survives a
   reload in the same tab. */
const box = $("message");
const address = $("mail").textContent.trim();

const updateLink = () => {
  $("send").href =
    `mailto:${address}?subject=${encodeURIComponent("Our software")}&body=${encodeURIComponent(box.value)}`;
};

try {
  box.value = sessionStorage.getItem("draft") || box.value;
} catch {}

box.addEventListener("input", () => {
  updateLink();
  try {
    sessionStorage.setItem("draft", box.value);
  } catch {}
});

$("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(`To: ${address}\n\n${box.value}`);
    $("said").textContent = "Copied. Paste it into an email to us.";
  } catch {
    $("said").textContent = `Copying is blocked here. Please write to ${address}.`;
  }
});

updateLink();
