import { imagePath, media, pieces, type View } from "./catalog";
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const compactHeader = matchMedia("(max-width:940px)");
const nav = document.querySelector("header nav")!;
const studio = document.querySelector<HTMLAnchorElement>("header .studio")!;
function alignNavigation() {
  if (compactHeader.matches) nav.before(studio);
  else nav.after(studio);
}
alignNavigation();
compactHeader.addEventListener("change", alignNavigation);
const page = document.querySelector<HTMLElement>("#piece");
const get = <T extends HTMLElement = HTMLElement>(
  q: string,
  root: ParentNode = document,
) => root.querySelector<T>(q)!;
const lastKey = "fm.lastPiece";
function selected() {
  try {
    return JSON.parse(sessionStorage.getItem(lastKey) || "null") as {
      id: string;
      n: number;
    } | null;
  } catch {
    return null;
  }
}
function save(id: string, n: number) {
  try {
    sessionStorage.setItem(lastKey, JSON.stringify({ id, n }));
  } catch {
    /* Private browsing can disable tab storage. */
  }
}
function productUrl(id: string, n: number) {
  const u = new URL(id + ".html", location.href);
  if (n) u.searchParams.set("view", String(n));
  return u;
}
function setPhoto(img: HTMLImageElement, v: View) {
  img.src = imagePath(v);
  img.alt = v.alt;
  img.style.setProperty("--origin", v.pos || "center");
  img.style.setProperty("--magnify", String(v.scale || 1));
}
function shareButton(root: HTMLElement, pieceURL: () => URL) {
  const btn = get<HTMLButtonElement>(".share", root),
    status = get(".feedback", root);
  let reset = 0;
  btn.addEventListener("click", async () => {
    const url = pieceURL().href;
    clearTimeout(reset);
    status.replaceChildren();
    try {
      if (navigator.share && matchMedia("(pointer:coarse)").matches) {
        await navigator.share({ title: "Fibre Morte", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      status.textContent = "Link copied";
      reset = window.setTimeout(() => status.replaceChildren(), 3500);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      const field = document.createElement("input");
      field.readOnly = true;
      field.value = url;
      field.setAttribute("aria-label", "Link to this piece");
      status.replaceChildren(field);
      field.select();
    }
  });
}
function homepage() {
  const cardUpdates = new Map<string, (i: number) => void>();
  const actions = get(".story-actions");
  const last = () => {
    const choice = selected();
    const item = pieces.find((p) => p.id === choice?.id) ?? pieces[0];
    const n = choice?.id === item.id && media(item)[choice.n] ? choice.n : 2;
    return { item, n, url: productUrl(item.id, n) };
  };
  function sync() {
    const { item, n, url } = last();
    const back = get<HTMLAnchorElement>("[data-return]", actions);
    back.href = url.href;
    back.textContent = "See " + item.title;
    if (selected()) cardUpdates.get(item.id)?.(n);
  }
  document.querySelectorAll<HTMLElement>(".pieces article").forEach((el) => {
    const p = pieces.find((x) => x.id === el.dataset.id)!;
    const buttons = el.querySelectorAll<HTMLButtonElement>("[data-view]");
    const views = media(p);
    const extra = document.createElement("span");
    extra.className = "extra-view";
    extra.hidden = true;
    get(".views", el).appendChild(extra);
    const update = (n: number) => {
      if (!views[n]) return;
      extra.hidden = n < buttons.length;
      extra.textContent = extra.hidden
        ? ""
        : views[n].name + (views[n].illustration ? " · AI study" : "");
      const fit = el.querySelector<HTMLAnchorElement>("[data-fit]");
      if (fit) fit.href = "fit/?cut=" + p.id + "&view=" + n;
      setPhoto(get<HTMLImageElement>("img", el), views[n]);
      buttons.forEach((b, i) =>
        b.setAttribute("aria-pressed", String(i === n)),
      );
      el.querySelectorAll<HTMLAnchorElement>("[data-piece]").forEach(
        (a) => (a.href = productUrl(p.id, n).href),
      );
    };
    cardUpdates.set(p.id, update);
    buttons.forEach(
      (b, i) =>
        (b.onclick = () => {
          save(p.id, i);
          if (selected()) sync();
          else update(i);
        }),
    );
  });
  sync();
  window.addEventListener("pageshow", sync);
  shareButton(actions, () => last().url);
  const thread = get(".thread");
  if ("IntersectionObserver" in window && !reduce.matches) {
    const io = new IntersectionObserver((rows) => {
      if (rows[0].isIntersecting) {
        thread.classList.add("drawn");
        io.disconnect();
      }
    });
    thread.classList.add("waiting");
    io.observe(thread);
  }
}
function product(root: HTMLElement) {
  const id = root.dataset.id!;
  const piece = pieces.find((p) => p.id === id)!;
  const photos = media(piece);
  const viewer = get<HTMLDialogElement>(".viewer"),
    pan = get(".pan"),
    big = get<HTMLImageElement>(".pan img"),
    zoom = get<HTMLButtonElement>(".zoom"),
    info = get(".count");
  const enlarge = get<HTMLButtonElement>(".enlarge"),
    hero = get<HTMLImageElement>("img", enlarge);
  const coords = new URL(location.href).searchParams.get("view");
  let index = 0,
    sizeIndex = 0,
    pose = 0;
  const sizes = root.querySelectorAll<HTMLButtonElement>("[data-size]");
  const poses = root.querySelectorAll<HTMLButtonElement>("[data-pose]");
  function resize(large: boolean) {
    pan.classList.toggle("large", large);
    zoom.textContent = large ? "Zoom out" : "Zoom in";
    pan.scrollTo(
      (pan.scrollWidth - pan.clientWidth) / 2,
      (pan.scrollHeight - pan.clientHeight) / 2,
    );
  }
  function renderView() {
    const v = photos[index];
    big.src = imagePath(v);
    big.alt = v.alt;
    info.textContent = `${index + 1} / ${photos.length}   ·   ${v.name}${v.illustration ? " · AI study" : ""}`;
    resize(false);
    pan.style.setProperty("--detail-scale", String(v.scale ?? 1));
    pan.style.setProperty("--detail-center", v.pos ?? "center");
  }
  function change(n: number) {
    if (!Number.isInteger(n) || !photos[n]) return;
    index = n;
    const photo = photos[n];
    if (photo.illustration) {
      sizeIndex = Math.floor((index - piece.views.length) / 2);
      pose = (index - piece.views.length) % 2;
    }
    sizes.forEach((b, i) =>
      b.setAttribute(
        "aria-pressed",
        String(!!photo.illustration && i === sizeIndex),
      ),
    );
    poses.forEach((b, i) => b.setAttribute("aria-pressed", String(i === pose)));
    setPhoto(hero, photo);
    enlarge.setAttribute("aria-label", "Enlarge " + photo.name + " photograph");
    root
      .querySelectorAll<HTMLButtonElement>("[data-view]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(Number(b.dataset.view) === n)),
      );
    const caption = get(".gallery-note");
    caption.textContent = photo.illustration
      ? photo.name + " · AI styling study"
      : photo.alt;
    save(id, n);
    const url = productUrl(id, n);
    if (location.href !== url.href)
      history.replaceState(history.state, "", url);
    const fit = root.querySelector<HTMLAnchorElement>("[data-fit]");
    if (fit) studio.href = fit.href = `fit/?cut=${id}&view=${n}`;
    if (viewer.open) renderView();
  }
  function step(by: number) {
    change((index + by + photos.length) % photos.length);
  }
  change(
    coords !== null && /^\d+$/.test(coords) && photos[Number(coords)]
      ? Number(coords)
      : 0,
  );
  shareButton(root, () => productUrl(id, index));
  function showBody(s: number, k: number) {
    change(piece.views.length + s * 2 + k);
    if (
      matchMedia("(max-width:760px)").matches ||
      enlarge.getBoundingClientRect().bottom < innerHeight * 0.45
    ) {
      viewer.showModal();
      renderView();
      get(".close", viewer).focus();
    }
  }
  sizes.forEach((b, i) => (b.onclick = () => showBody(i, pose)));
  poses.forEach((b, i) => (b.onclick = () => showBody(sizeIndex, i)));
  root
    .querySelectorAll<HTMLButtonElement>("[data-view]")
    .forEach((b) => (b.onclick = () => change(Number(b.dataset.view))));
  enlarge.onclick = () => {
    viewer.showModal();
    renderView();
    get(".close", viewer).focus();
  };
  get(".close", viewer).onclick = () => viewer.close();
  // Native dialog close restores focus to the size, pose or photograph that opened it.
  get(".prev").onclick = () => step(-1);
  get(".next").onclick = () => step(1);
  zoom.onclick = () => resize(!pan.classList.contains("large"));
  pan.onclick = (event) => {
    if (moved) return;
    const pos = big.getBoundingClientRect(),
      x = (event.clientX - pos.x) / pos.width,
      y = (event.clientY - pos.y) / pos.height;
    zoom.click();
    if (pan.classList.contains("large"))
      pan.scrollTo(
        x * big.clientWidth - pan.clientWidth / 2,
        y * big.clientHeight - pan.clientHeight / 2,
      );
  };
  viewer.onkeydown = (event) => {
    if (pan.classList.contains("large")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  };
  let startX = 0,
    startY = 0,
    left = 0,
    top = 0,
    moved = false;
  pan.onpointerdown = (e) => {
    startX = e.clientX;
    startY = e.clientY;
    left = pan.scrollLeft;
    top = pan.scrollTop;
    moved = false;
    if (e.pointerType === "mouse") pan.setPointerCapture(e.pointerId);
  };
  pan.onpointermove = (e) => {
    if (e.buttons !== 1) return;
    const dx = e.clientX - startX,
      dy = e.clientY - startY;
    if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
    if (e.pointerType === "mouse" && pan.classList.contains("large"))
      pan.scrollTo(left - dx, top - dy);
  };
  pan.onpointerup = (e) => {
    const dx = e.clientX - startX;
    if (
      !pan.classList.contains("large") &&
      Math.abs(dx) > 55 &&
      Math.abs(dx) > Math.abs(e.clientY - startY)
    ) {
      moved = true;
      step(dx > 0 ? -1 : 1);
    }
  };
}
if (page) product(page);
else homepage();
