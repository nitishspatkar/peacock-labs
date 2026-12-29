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

/* Timeline: a quiet list beside the opening. The dates stay readable, the dot
   moves down the line, and it pauses at year three. */
const years = $("years");

if (years && !still) {
  const items = [...years.children];
  const box = years.parentElement;
  const STUCK = 900; // it stops, on a Monday
  const STEP = 850;
  let at = 0;

  box.classList.add("play");
  box.insertAdjacentHTML("afterbegin", `<span class="now" aria-hidden="true"></span>`);

  const place = (i) => {
    at = i;
    const mark = items[i].querySelector("b");
    const y = mark.getBoundingClientRect().top - box.getBoundingClientRect().top + mark.offsetHeight / 2;
    box.style.setProperty("--y", `${y}px`);
    items.forEach((item, n) => item.classList.toggle("reached", n <= i));
  };

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  (async () => {
    place(0);
    for (let i = 1; i < items.length; i++) {
      if (i === 4) {
        box.classList.add("stopped");
        await wait(STUCK);
        box.classList.remove("stopped");
      } else {
        await wait(STEP);
      }
      place(i);
    }
  })();

  new ResizeObserver(() => place(at)).observe(box);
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
