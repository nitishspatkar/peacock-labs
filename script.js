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

/* The two grids. Pressing a title opens its article.
   Wide screens: one article per grid is open, and the grid makes room for it.
   Phones: a simple feed, so the other articles stay as they are.
   The movement is a view transition. Browsers without it simply switch. */
const phone = matchMedia("(max-width: 760px)");
const grids = [...document.querySelectorAll(".grid")];
const cells = [...document.querySelectorAll(".cell")];
const button = (cell) => cell.querySelector("h3 button");
const areas = document.querySelector("#help .grid");

/* Six or eight areas keep three columns. Seven uses four, then three. */
if (areas) areas.dataset.n = areas.querySelectorAll(".cell").length === 7 ? "4" : "3";

cells.forEach((cell, i) => (cell.style.viewTransitionName = `cell-${i}`));

const set = (cell, open) => {
  cell.classList.toggle("open", open);
  button(cell).setAttribute("aria-expanded", open);
};

const toggle = (cell) => {
  const grid = cell.parentNode;
  const own = [...grid.querySelectorAll(".cell")];
  const open = !cell.classList.contains("open");
  if (!phone.matches) own.filter((other) => other !== cell).forEach((other) => set(other, false));
  set(cell, open);
  if (open && !phone.matches) grid.dataset.col = own.indexOf(cell) % grid.dataset.n;
  else delete grid.dataset.col;
};

const press = (cell) => {
  const change = () => {
    const before = cell.getBoundingClientRect().top;
    toggle(cell);
    // Keep the title you pressed where it was, or bring it into view.
    const after = cell.getBoundingClientRect().top;
    scrollBy({ top: after - Math.max(before, 16), behavior: "instant" });
  };
  if (document.startViewTransition && !still) document.startViewTransition(change);
  else change();
};

const reset = () => {
  cells.forEach((cell) => set(cell, false));
  grids.forEach((grid) => delete grid.dataset.col);
  if (!phone.matches) toggle(cells[0]); // shows that the articles open
};

if (cells.length) {
  reset();
  phone.addEventListener("change", reset);
  cells.forEach((cell) => button(cell).addEventListener("click", () => press(cell)));
}

/* Project drawings: each one plays once when it comes into view, and again when
   its article is opened. The end state is the drawing itself. */
if (!still && "IntersectionObserver" in window) {
  const play = (post) =>
    post
      .querySelector(".drawing svg")
      .getAnimations({ subtree: true })
      .forEach((a) => {
        a.currentTime = 0;
        a.play();
      });
  const seen = new IntersectionObserver(
    (entries) =>
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry) => {
          seen.unobserve(entry.target);
          play(entry.target.closest(".post"));
        }),
    { threshold: 0.8 },
  );
  document.querySelectorAll(".post").forEach((post) => {
    post.parentNode.classList.add("play");
    seen.observe(post.querySelector(".drawing svg"));
    button(post).addEventListener("click", () => {
      if (!post.classList.contains("open")) setTimeout(play, 450, post);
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
    `mailto:${address}?subject=${encodeURIComponent("Enquiry")}&body=${encodeURIComponent(box.value)}`;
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

/* "Discuss this topic" starts the message, unless something has been written already. */
let starter = "";
document.querySelectorAll("[data-topic]").forEach((link) =>
  link.addEventListener("click", () => {
    if (box.value === starter) {
      const topic =
        link.dataset.topic && `We would like to discuss the following topic: ${link.dataset.topic}.\n\n`;
      box.value = starter = `Dear Peacock Labs team,\n\n${topic}Our situation:\n`;
      updateLink();
    }
    setTimeout(() => box.focus({ preventScroll: true }), 700);
  }),
);

updateLink();
