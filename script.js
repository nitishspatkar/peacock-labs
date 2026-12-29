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

/* Timeline: the visitor drags the dot from day one to year ten, and each date
   opens as the dot reaches it. The dot drags a growing feather. At year three it
   refuses to move for a moment. Arrow keys and a click on the line work too.
   If nobody touches it, it sets off by itself, so the story is never lost. */
const years = $("years");

if (years && !still && "IntersectionObserver" in window) {
  const items = [...years.children];
  const names = items.map((li) => `${li.firstChild.textContent}: ${li.lastChild.textContent.trim()}`);
  const STUCK = 900; // it stops, on a Monday
  const IDLE = 7000; // how long to wait for the visitor
  const TRIP = 3600; // how long the dot takes when it goes alone

  years.classList.add("timed");
  years.insertAdjacentHTML(
    "beforebegin",
    `<svg class="run" aria-hidden="true"><g><line/><path/></g></svg>
     <p class="drag-hint" aria-hidden="true">Drag the dot.<br>What could go wrong?</p>`,
  );
  years.insertAdjacentHTML(
    "afterend",
    `<div class="strip"></div><div class="grip" role="slider" tabindex="0" aria-label="Ten years of one piece of software" aria-valuemin="0" aria-valuemax="4"></div>`,
  );
  const box = years.parentElement;
  const svg = box.querySelector(".run");
  const [axis, track, feather] = ["g", "line", "path"].map((n) => svg.querySelector(n));
  const hint = box.querySelector(".drag-hint");
  const strip = box.querySelector(".strip");
  const grip = box.querySelector(".grip");

  let stops = []; // distance of each date from day one, in pixels
  let down = false; // vertical on small screens
  let origin = [0, 0];
  let pos = 0; // where the dot is
  let goal = 0; // where it wants to be
  let far = 0; // the furthest it has been: opened dates stay open
  let stuckSince = 0;
  let freed = false;
  let touched = false;
  let alone = false;
  let last = 0; // time of the previous frame, 0 when resting

  const measure = () => {
    const at = items.map((li) => [li.offsetLeft, li.offsetTop]);
    down = at[1][1] - at[0][1] > 10;
    origin = down ? [at[0][0] + 1, at[0][1] + 11] : [at[0][0] + 7, at[0][1] + 1];
    stops = at.map((p) => (down ? p[1] - at[0][1] : p[0] - at[0][0]));
    axis.setAttribute("transform", `translate(${origin})${down ? " rotate(90)" : ""}`);
    track.setAttribute("x2", down ? stops[4] : years.offsetWidth - 7);
    const [long, wide] = [down ? stops[4] + 20 : years.offsetWidth, 32];
    strip.style.cssText = down
      ? `left:${origin[0] - wide / 2}px;top:${origin[1]}px;width:${wide}px;height:${long}px`
      : `left:${origin[0]}px;top:${origin[1] - wide / 2}px;width:${long}px;height:${wide}px`;
    hint.style.left = `${at[1][0] + (down ? 26 : 0)}px`;
    hint.style.top = `${at[1][1] + (down ? 0 : 22)}px`;
    grip.setAttribute("aria-orientation", down ? "vertical" : "horizontal");
  };

  const draw = () => {
    const length = stops[4];
    const width = (x) => 2 + (12 * x) / length;
    const end = Math.max(0, Math.min(pos, length - 11 - 5 - 7)); // the feather ends short of the dot
    const w = width(end) / 2;
    const tip = pos > end ? `A${w} ${w} 0 0 1 ${end} ${w}` : `L${end} ${w}`;
    feather.setAttribute("d", `M0 -1L${end} ${-w}${tip}L0 1Z`);
    grip.style.transform = `translate(${origin[0] + (down ? 0 : pos)}px, ${origin[1] + (down ? pos : 0)}px)`;
    far = Math.max(far, pos);
    items.forEach((li, i) => li.classList.toggle("reached", far >= stops[i] - 1));
    hint.classList.toggle("gone", far >= stops[1] * 0.5);
    const now = stops.filter((x) => pos >= x - 1).length - 1;
    grip.setAttribute("aria-valuenow", now);
    grip.setAttribute("aria-valuetext", names[now]);
  };

  const frame = (time) => {
    const passed = Math.min(50, time - (last || time));
    last = time;
    if (alone) goal = Math.min(stops[4], goal + (stops[4] / TRIP) * passed * (stuckSince && !freed ? 0 : 1));

    const aim = freed ? goal : Math.min(goal, stops[3]);
    pos += (aim - pos) * (1 - Math.exp(-passed / 55));
    if (Math.abs(aim - pos) < 0.4) pos = aim;

    if (!freed && pos >= stops[3] - 0.5) {
      stuckSince ||= time;
      if (time - stuckSince > STUCK) freed = true;
    }
    const stuck = Boolean(stuckSince) && !freed;
    box.classList.toggle("stopped", stuck);
    draw();

    if (alone && pos >= stops[4]) alone = false;
    if (alone || stuck || pos !== (freed ? goal : Math.min(goal, stops[3]))) requestAnimationFrame(frame);
    else last = 0;
  };

  const go = (to) => {
    goal = Math.max(0, Math.min(stops[4], to));
    if (!last) {
      last = performance.now();
      requestAnimationFrame(frame);
    }
  };
  const take = () => {
    if (!touched) count("timeline-dragged");
    touched = true;
    alone = false;
    box.classList.remove("ready");
  };
  const along = (e) => {
    const r = svg.getBoundingClientRect();
    return down ? e.clientY - r.top - origin[1] : e.clientX - r.left - origin[0];
  };

  let held = null; // distance between finger and dot while dragging
  const grab = (e, distance) => {
    take();
    held = distance;
    grip.setPointerCapture(e.pointerId);
    box.classList.add("held");
  };
  grip.addEventListener("pointerdown", (e) => grab(e, along(e) - pos));
  grip.addEventListener("pointermove", (e) => {
    if (held !== null) go(along(e) - held);
  });
  const drop = () => {
    held = null;
    box.classList.remove("held");
  };
  grip.addEventListener("pointerup", drop);
  grip.addEventListener("pointercancel", drop);

  // Beside the dot: a mouse can press and keep dragging, a finger only taps, so
  // that swiping over the line still scrolls the page.
  strip.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    e.preventDefault();
    grab(e, 0);
    go(along(e));
  });
  strip.addEventListener("click", (e) => {
    take();
    go(along(e));
  });

  grip.addEventListener("keydown", (e) => {
    const next = stops.find((x) => x > goal + 2) ?? stops[4];
    const back = stops.findLast((x) => x < goal - 2) ?? 0;
    const to = {
      ArrowRight: next,
      ArrowDown: next,
      ArrowLeft: back,
      ArrowUp: back,
      Home: 0,
      End: stops[4],
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    take();
    go(to);
  });

  const view = new IntersectionObserver(
    ([e]) => {
      const seen = e.intersectionRatio >= 0.85 || e.intersectionRect.height >= innerHeight * 0.6;
      if (!seen) return;
      view.disconnect();
      box.classList.add("ready"); // a small nudge shows that the dot can move
      setTimeout(() => {
        if (touched) return;
        alone = true;
        count("timeline-ran-alone");
        go(goal);
      }, IDLE);
    },
    { threshold: [0.2, 0.4, 0.6, 0.85] },
  );

  measure();
  draw();
  view.observe(years);

  new ResizeObserver(() => {
    const before = stops[4];
    measure();
    const scale = stops[4] / before;
    pos *= scale;
    goal *= scale;
    far *= scale;
    draw();
  }).observe(years);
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
