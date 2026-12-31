import {
  DEMO,
  FIELDS,
  CUTS,
  LABELS,
  readValue,
  compareFit,
  validValue,
  validChart,
  type Chart,
} from "./engine";
import PANEL from "./panel.html";
import DIAGRAM from "./hood.svg";
import STYLE from "./studio.css";
type Match = ReturnType<typeof compareFit>["best"];
function init(el: HTMLElement) {
  const choices = DEMO;
  if (!choices.every((c) => validChart(c, true))) return;
  const images = {
    relay: "../images/relay-0.webp",
    offset: "../images/offset-0.webp",
  };
  const root = el.attachShadow({ mode: "open" });
  root.innerHTML = "<style>" + STYLE + "</style>" + PANEL;
  const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
    root.querySelector<T>(selector)!;
  const $$ = <T extends HTMLElement = HTMLElement>(selector: string) => [
    ...root.querySelectorAll<T>(selector),
  ];
  const dialog = $<HTMLDialogElement>(".studio > dialog");
  const cap = $("h1"),
    form = $("form"),
    result = $(".result"),
    photo = $(".photo"),
    help = $("#tip");
  let chart =
      choices.find(
        (c) => c.cut === new URLSearchParams(location.search).get("cut"),
      ) || choices[0],
    unit = "in",
    selected = 0,
    showGuide = true,
    back = false;
  let original: (number | null)[] = [null, null, null, null];
  const remember = $<HTMLInputElement>(".remember input");
  const undo = $<HTMLButtonElement>(".undo");
  const tabKey = "fm.comparison.v1";
  const entry = new URLSearchParams(location.search);
  const fromCut = entry.get("cut"),
    fromView = entry.get("view");
  type Draft = { values: string[]; raw: (number | null)[]; unit: string };
  let beforeExample: Draft | null = null;
  function snapshot(): Draft {
    return { values: inputs.map((b) => b.value), raw: original.slice(), unit };
  }
  function saveDraft() {
    try {
      if (remember.checked)
        sessionStorage.setItem(
          tabKey,
          JSON.stringify(beforeExample ?? snapshot()),
        );
      else sessionStorage.removeItem(tabKey);
    } catch {
      remember.checked = false;
      help.textContent =
        "This browser can’t keep measurements. Leave this page open.";
    }
  }
  function restore(d: Draft) {
    if (
      !Array.isArray(d.values) ||
      d.values.length !== 4 ||
      !d.values.every((t) => typeof t === "string" && t.length <= 12) ||
      !Array.isArray(d.raw) ||
      d.raw.length !== 4 ||
      !d.raw.every((t) => t === null || Number.isFinite(t))
    )
      return;
    changeUnits(d.unit === "cm" ? "cm" : "in");
    original = d.raw.slice();
    inputs.forEach((b, i) => (b.value = d.values[i]));
  }
  remember.onchange = saveDraft;
  undo.onclick = () => {
    if (!beforeExample) return;
    const draft = beforeExample;
    beforeExample = null;
    undo.hidden = true;
    clear(false);
    restore(draft);
    saveDraft();
    active(0, true);
  };
  const mult = () => (unit === "in" ? 1 : 2.54);
  const number = (v: number) => String(Math.round(v * mult() * 100) / 100);
  const size = (v: number) => number(v) + " " + unit;
  const drop = () => size(chart.drop);
  const labels = FIELDS.map((v, k) => String.fromCharCode(65 + k));
  const tips = () => [
    "Measure straight across the chest between the underarm seams.",
    `Measure across the belly, ${drop()} below the underarm seams.`,
    "Measure straight across the bottom band without stretching it.",
    "Measure from the high shoulder beside the neck to the front hem.",
  ];
  const marks = $$("[data-mark]");
  const head = () => CUTS[chart.cut][0];
  const productButtons = $(".choices");
  const tone = (b: HTMLElement, value: boolean) =>
    b.setAttribute("aria-pressed", String(value));
  $(".disclosure").textContent =
    "Sample chart only. We’ll verify sizes on physical garments before orders open. Your measurements stay in your browser.";
  FIELDS.forEach((field, k) => {
    const label = document.createElement("label");
    label.innerHTML = `<span class="field"><b aria-hidden="true" class="letter">${labels[k]}</b>${field}</span><span class="box"><input type="text" autocomplete="off" inputmode="decimal" placeholder="0.00" maxlength="12" aria-describedby="tip"><span>in</span></span>`;
    $(".inputs").appendChild(label);
  });
  const inputs = $$<HTMLInputElement>(".inputs input");
  const fieldNames = $$(".inputs label");
  const descriptions = $$(".box span");
  function active(k: number, focus = false) {
    selected = k;
    marks.forEach((b, i) => b.classList.toggle("active", k === i));
    fieldNames.forEach((b, i) => b.classList.toggle("active", k === i));
    help.textContent = tips()[k];
    photo.dataset.axis = String(k);
    photo.style.setProperty("--axis-y", marks[k].style.getPropertyValue("--y"));
    if (focus) inputs[k].focus();
  }
  function displayPhoto() {
    photo.classList.toggle("back", back);
    photo.classList.toggle("plain", !showGuide || back);
    $<HTMLImageElement>(".portrait").src = back
      ? chart.cut === "offset"
        ? "../images/offset-back.svg"
        : "../images/relay-1.webp"
      : images[chart.cut];
    $(".guides").hidden = !showGuide;
    $<HTMLImageElement>(".portrait").alt =
      `${head()} hoodie, ${back ? "back" : "front"} view`;
    tone($(".toggle"), showGuide);
    $(".toggle span").textContent = showGuide ? "Hide guides" : "Show guides";
    $$(".views button").forEach((b, i) => tone(b, Boolean(i) === back));
  }
  $(".toggle").onclick = () => {
    showGuide = !showGuide;
    displayPhoto();
  };
  $$(".views button").forEach(
    (b, i) =>
      (b.onclick = () => {
        back = Boolean(i);
        displayPhoto();
      }),
  );
  function selectChart(c: Chart) {
    const changed = c !== chart;
    const newDrop = c.drop !== chart.drop;
    chart = c;
    if (changed && newDrop) {
      original[1] = null;
      inputs[1].value = "";
      start(false);
      active(1);
      help.textContent = "The measuring point changed. " + tips()[1];
    }
    const u = new URL(location.href);
    u.searchParams.delete("view");
    u.searchParams.set("cut", c.cut);
    const to = new URL("../" + c.cut + ".html", u);
    if (fromCut === c.cut && fromView && /^\d{1,2}$/.test(fromView)) {
      u.searchParams.set("view", fromView);
      to.searchParams.set("view", fromView);
    }
    if (u.href !== location.href) history.replaceState(null, "", u);
    const ret = $<HTMLAnchorElement>("[data-return]");
    ret.href = to.href;
    ret.textContent = "View " + head();
    $(".product").textContent = head();
    $(".type").textContent = CUTS[c.cut][1];
    $$(".choices button").forEach((b, i) => tone(b, choices[i] === c));
    const coords =
      c.cut === "relay"
        ? [
            [23.8, 46.8, 52.4],
            [24.1, 62.3, 51.8],
            [25.7, 81.4, 48.6],
            [62, 25.3, 58.7],
          ]
        : [
            [26, 47.5, 48],
            [27, 63.5, 46],
            [27, 82.5, 46],
            [62.5, 22, 64],
          ];
    coords.forEach(
      ([x, y, w], i) =>
        (marks[i].style.cssText = `--x:${x}%;--y:${y}%;--w:${w}%`),
    );
    displayPhoto();
    active(selected);
    if (!result.hidden) showResult(false);
  }
  choices.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = `<span class="thumb"><img alt=""></span><span><strong>${CUTS[c.cut][0]}</strong><small>${CUTS[c.cut][1]}</small></span>`;
    b.querySelector("img")!.src = images[c.cut];
    b.onclick = () => {
      selectChart(c);
    };
    productButtons.appendChild(b);
  });
  function error(k?: number, message?: string) {
    const a = $(".error");
    a.hidden = message === undefined;
    a.textContent = message || "";
    inputs.forEach((inp, i) =>
      inp.setAttribute("aria-invalid", String(i === k)),
    );
    if (k !== undefined) {
      active(k, true);
      inputs[k].setAttribute("aria-describedby", "tip alert");
    } else inputs.forEach((inp) => inp.setAttribute("aria-describedby", "tip"));
  }
  $(".error").id = "alert";
  inputs.forEach((inp, i) => {
    inp.onfocus = () => {
      active(i);
      if (back) {
        back = false;
        displayPhoto();
      }
    };
    inp.oninput = () => {
      original[i] = null;
      saveDraft();
      error();
    };
  });
  marks.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        if (form.hidden) start(false);
        active(i, true);
      }),
  );
  function changeUnits(to: string) {
    if (unit === to) return;
    for (const [i, b] of inputs.entries()) {
      if (b.value.trim() && !Number.isFinite(readValue(b.value))) {
        dialog.close();
        error(
          i,
          "Check this number before changing units. Try 28.5 or 28 1/2.",
        );
        return;
      }
    }
    const from = mult();
    unit = to;
    inputs.forEach((b, i) => {
      if (b.value.trim()) {
        original[i] ??= readValue(b.value) / from;
        b.value = number(original[i]);
      }
      descriptions[i].textContent = unit;
    });
    $$(".topline .units button").forEach((b) =>
      tone(b, b.textContent?.trim() === unit),
    );
    error();
    active(selected);
    if (!result.hidden) showResult(false);
    if (dialog.open) showModal(dialog.dataset.kind!);
    saveDraft();
  }
  function hookUnits() {
    $$(".units button").forEach((b) => {
      tone(b, b.textContent?.trim() === unit);
      b.onclick = () => changeUnits(b.textContent!.trim());
    });
  }
  function start(focus = true) {
    cap.textContent = "Find your fit";
    $(".studio").classList.remove("show-result");
    form.hidden = false;
    result.hidden = true;
    $(".intro").hidden = false;
    $(".sectionLabel").textContent = "Your measurements";
    error();
    active(selected, focus);
  }
  function clear(focus = true) {
    inputs.forEach((inp, i) => {
      inp.value = "";
      original[i] = null;
    });
    beforeExample = null;
    undo.hidden = true;
    try {
      sessionStorage.removeItem(tabKey);
    } catch {
      /* Ephemeral mode */
    }
    selected = 0;
    showGuide = true;
    back = false;
    displayPhoto();
    start(focus);
    $(".matrix").replaceChildren();
    $(".explain").textContent = "";
    $(".caveat").textContent = "";
  }
  $$(".reset").forEach((b) => (b.onclick = () => clear()));
  $(".example").onclick = () => {
    if (inputs.some((el) => el.value.trim()) && !beforeExample) {
      beforeExample = snapshot();
      undo.hidden = false;
    }
    [24.5, 23.75, 22, 28.125].forEach((v, i) => {
      inputs[i].value = number(v);
      original[i] = v;
    });
    error();
    active(1);
    help.textContent =
      "Example loaded. Find your size, or change any measurement.";
  };
  const noun = ["the chest", "the belly", "the hem", "the front"];
  const relation = (v: number, i: number) =>
    i === 3 ? (v < 0 ? "shorter" : "longer") : v < 0 ? "narrower" : "wider";
  function explain(best: Match, other: Match, state: string) {
    const tighter = best.dif.findIndex((d, i) => i < 3 && d < -0.05);
    const k =
      best.reason ??
      (best.dif[1] < -0.05
        ? 1
        : tighter >= 0
          ? tighter
          : best.dif
              .map(Math.abs)
              .indexOf(Math.max(...best.dif.map(Math.abs))));
    const delta = best.dif[k];
    const how = `${size(Math.abs(delta))} ${relation(delta, k)} ${k === 3 ? "in" : "at"} ${noun[k]}`;
    if (state === "outside") {
      const alongside = other.dif[k];
      const comparison =
        Math.abs(alongside) < 0.01
          ? "matches this measurement"
          : "is " + size(Math.abs(alongside)) + " " + relation(alongside, k);
      return (
        best.size +
        " is " +
        how +
        " than yours. " +
        other.size +
        " " +
        comparison +
        ". Neither size is close across all four measurements."
      );
    }
    if (state === "between") {
      const small = best.i < other.i ? best : other,
        big = small === best ? other : best;
      return `Both sizes are close. ${big.size} gives you ${size(big.flat[1] - small.flat[1])} more width through the belly than ${small.size}. Compare the length below.`;
    }
    if (best.dif[1] < -0.15 && other.i > best.i && other.dif[1] > 0)
      return `${best.size} is ${how} than yours. For more room, ${other.size} adds ${size(other.dif[1])} at the belly compared with yours.`;
    if (Math.abs(delta) < 0.01)
      return "All four flat measurements match your favorite hoodie.";
    return `${best.size} is closest overall. It’s ${how} than your favorite hoodie.`;
  }
  function showResult(scroll = true) {
    const values = inputs.map(
      (b, i) => original[i] ?? readValue(b.value) / mult(),
    );
    const bad = values.findIndex((v, i) => !validValue(v, i));
    if (bad >= 0) {
      const a = FIELDS[bad];
      return error(
        bad,
        !inputs[bad].value.trim()
          ? `Enter the ${a.toLowerCase()} in ${unit === "in" ? "inches" : "centimetres"}.`
          : `Check ${a.toLowerCase()}. Use a flat measurement in ${unit === "in" ? "inches" : "centimetres"}. Enter decimals or fractions like 28 1/2.`,
      );
    }
    original = values.slice();
    error();
    const { state, best, alternate: alt } = compareFit(chart, values);
    $(".studio").classList.add("show-result");
    form.hidden = true;
    result.hidden = false;
    $(".intro").hidden = true;
    cap.textContent =
      state === "match"
        ? `Try ${best.size}`
        : state === "between"
          ? `${LABELS[Math.min(best.i, alt.i)]} or ${LABELS[Math.max(best.i, alt.i)]}?`
          : "No close match";
    $(".sectionLabel").textContent = head() + " comparison";
    $(".explain").textContent = explain(best, alt, state);
    $(".matrix").classList.toggle("outside", state === "outside");
    $(".edit").textContent =
      state === "outside"
        ? "Recheck " + FIELDS[best.reason!].toLowerCase()
        : "Edit measurements";
    if (state === "outside") active(best.reason!);
    const cell = (v: number, h = false) =>
      `<td${h ? ' class="highlight"' : ""}>${number(v)}</td>`;
    $(".matrix").innerHTML =
      `<table aria-label="Flat hoodie dimensions in ${unit}"><thead><tr><th scope="col">Flat (${unit})</th><th scope="col">Yours</th><th scope="col" class="highlight">${best.size}</th><th scope="col">${alt.size}</th></tr></thead><tbody>${FIELDS.map((field, k) => `<tr><th scope="row">${field}</th>${cell(values[k])}${cell(best.flat[k], true)}${cell(alt.flat[k])}</tr>`).join("")}</tbody></table>`;
    const tip =
      state === "outside"
        ? "Check your units. " + tips()[best.reason!]
        : state === "between"
          ? "Compare both sizes before ordering."
          : "Check the belly and front length for a comfortable seated fit.";
    $(".caveat").textContent = tip;
    if (scroll) {
      cap.focus({ preventScroll: true });
      if (
        cap.getBoundingClientRect().top < 0 ||
        cap.getBoundingClientRect().bottom > innerHeight
      )
        cap.scrollIntoView({ block: "start" });
    }
  }
  form.onsubmit = (e) => {
    e.preventDefault();
    showResult();
  };
  $(".edit").onclick = () => start();
  function showModal(kind: string) {
    const guide = kind === "guide";
    dialog.dataset.kind = kind;
    $("#modalTitle").textContent = guide ? "How to measure" : "Size chart";
    const body = $(".body");
    let html = `<div class="topline"><strong>${guide ? "Your favorite hoodie" : head()}</strong>${$(".units").outerHTML}</div>`;
    if (guide) {
      html += `<p>Zip up your hoodie, lay it face up and smooth it flat. Measure a single layer from edge to edge. Don’t double the widths.</p>${DIAGRAM}${tips()
        .map(
          (text, k) =>
            `<div class="choiceRow"><b class="letter">${labels[k]}</b><div><strong>${FIELDS[k]}</strong>${text}</div></div>`,
        )
        .join("")}`;
    } else {
      html += `<p>${"Sample data only. "}Flat garment measurements in ${unit === "in" ? "inches" : "centimetres"}. Measure the belly ${drop()} below the underarms.</p><table><thead><tr>${["Size", "Chest", "Belly", "Hem", "Length"].map((v) => `<th scope="col">${v}</th>`).join("")}</tr></thead><tbody>${chart.sizes.map((row) => `<tr><th scope="row">${row.size}</th>${row.flat.map((v) => `<td>${number(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    }
    body.innerHTML = html;
    hookUnits();
    if (!dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    } else
      body
        .querySelector<HTMLElement>('[aria-pressed="true"]')!
        .focus({ preventScroll: true });
  }
  $$("[data-guide]").forEach((b) => (b.onclick = () => showModal("guide")));
  $$("[data-chart]").forEach((b) => (b.onclick = () => showModal("chart")));
  $(".modalbar button").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  const mobile = matchMedia("(max-width:820px)");
  function placeGuide() {
    if (mobile.matches) {
      $(".topline").before(photo);
      $(".inputs").before($(".hint"));
    } else {
      $("main").prepend(photo);
      $(".inputs").after($(".hint"));
    }
  }
  placeGuide();
  mobile.addEventListener("change", placeGuide);
  hookUnits();
  selectChart(chart);
  try {
    const raw = sessionStorage.getItem(tabKey);
    if (raw) {
      const draft = JSON.parse(raw) as Draft;
      remember.checked = true;
      restore(draft);
      saveDraft();
    }
  } catch {
    remember.checked = false;
  }
  active(0);
}
if (!customElements.get("fm-hoodie-fit"))
  customElements.define(
    "fm-hoodie-fit",
    class extends HTMLElement {
      connectedCallback() {
        if (this.shadowRoot) return;
        try {
          init(this);
        } catch (err) {
          console.warn(
            "Check the garment chart before enabling the fit finder.",
            err,
          );
        }
      }
    },
  );
