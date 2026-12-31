import { writeFileSync, readFileSync } from "node:fs";
import { format } from "prettier";
import {
  pieces,
  media,
  imagePath,
  warning,
  type Piece,
  type View,
} from "./catalog";
const base = "fibre-morte/";
const url = "https://www.deleskie.com/fibre-morte/";
const logo = `<img width="29" height="28" alt="" src="images/spine.svg"/>FIBRE MORTE`;
const cross = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12h16M12 4v16"/></svg>`;
const read = `<a class="thread" href="#archives"><i></i><img src="images/spine.svg" width="30" height="29" alt=""/><i></i><span>Read the story</span></a>`;
const head = (home: boolean) => `
<a class="skip" href="${home ? "#collection" : "#piece"}">Skip to ${home ? "collection" : "piece"}</a>
<header id="top"><a class="wordmark" href="${home ? "#top" : "./"}">${logo}</a>
<nav aria-label="Main"><a href="${home ? "" : "./"}#collection">Collection</a><a href="${home ? "" : "./"}#editions">Editions</a><a href="${home ? "" : "./"}#sanctuary">Sanctuary</a><a href="${home ? "" : "./"}#archives">The Archives</a></nav>
<a class="studio" href="fit/"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 16 16 2l6 6L8 22zM6 12l3 3m1-7 3 3m1-7 3 3"/></svg>Fit Studio</a></header>`;
const footer = `<footer><a class="wordmark" href="./">${logo}</a><a class="under" href="./#exchanges">Exchange terms</a><a href="#top">Back to top</a></footer>`;
const page = (
  body: string,
  p?: Piece,
) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="robots" content="noindex,nofollow"/>
<title>${p ? p.title + " — Fibre Morte" : "Fibre Morte — The collection"}</title>
<meta name="description" content="${p?.study ? warning : p?.text || "The first release, numbered editions and design studies from Fibre Morte."}"/>
<meta property="og:title" content="Fibre Morte · ${p?.title || "Collection 01"}"/><meta property="og:image" content="${url}${p ? imagePath(p.views[0]) : "images/passage.webp"}"/>
<meta property="og:description" content="${p?.study ? warning : "Collection preview. Discover the pieces and their story."}"/>
<meta name="theme-color" content="#101113"/><link rel="icon" href="images/spine.svg" type="image/svg+xml"/><link rel="stylesheet" href="collection.css?v=2"/><script src="collection.js?v=2" defer></script></head>
<body>${head(!p)}<main>${body}</main>${footer}</body></html>`;
const img = (v: View, preload = false) =>
  `<img src="${imagePath(v)}" alt="${v.alt}" ${preload ? 'fetchpriority="high"' : 'loading="lazy"'} style="--magnify:${v.scale ?? 1};--origin:${v.pos ?? "50% 50%"}"/>`;
const link = (p: Piece, n = 0) => `${p.id}.html${n ? "?view=" + n : ""}`;
const buttons = (p: Piece, arr: View[]) =>
  `<div class="views" role="group" aria-label="${p.title} view">${arr.map((v, n) => `<button type="button" data-view="${n}" aria-pressed="${!n}">${v.name}</button>`).join("")}</div>`;
const share = `<button class="share" type="button"><svg width="16" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7H1v10h14V7h-3M8 12V1M4 5l4-4 4 4"/></svg> Share this piece</button><span class="feedback" role="status"></span>`;
const openers = pieces.filter((p) => p.chapter === "Collection 01");
function card(p: Piece) {
  return `<article id="${p.id}" data-id="${p.id}">
 <div class="style"><h3><a data-piece href="${link(p)}">${p.title}</a></h3><span>${p.price}</span></div>
 <a class="plate" data-piece href="${link(p)}" aria-label="Explore ${p.title}">${img(p.views[0])}<span class="plus">${cross}</span></a>
 ${buttons(p, p.views.slice(0, 3))}
 <p class="kind">${p.type}</p><p class="description">${p.text}</p>
 <div class="tools"><a data-piece href="${link(p)}">View piece</a>${p.cut ? `<a data-fit href="fit/?cut=${p.cut}">Compare fit</a>` : ""}</div>
 </article>`;
}
function album(p: Piece, label: string) {
  return `<article id="${p.id}" class="album ${p.id}"><a class="plate" href="${link(p)}" aria-label="Inspect ${p.title}">${img(p.views[0])}<span class="plus">${cross}</span></a><div class="album-copy"><p class="over">${label}</p><h2>${p.title}</h2>
 <p class="edition-price">${p.price} USD &nbsp; / &nbsp; ${p.type}</p><p class="prose">${p.text}</p>
 ${p.study ? `<p class="note">Ballistic design study. ${warning} Commissions are closed.</p>` : ""}
 <a class="under" href="${link(p)}">Explore ${p.title}</a></div></article>`;
}
function home() {
  return `<section class="hero" aria-labelledby="title"><div class="photo">
<img alt="A silver Spine at the hem of a black hoodie in the passage beneath the city" width="1122" height="1402" fetchpriority="high" src="images/passage.webp"/></div>
<div class="hero-text"><p class="over">Collection 01 &nbsp; / &nbsp; Preview</p><h1 id="title">Follow the<br/><em>silver thread.</em></h1>
<p class="intro">Two hoodies and a map tee trace a way out of the city. The first release from Fibre Morte.</p>
<div class="cta"><a href="#collection">Explore the collection</a><a href="#editions">Later editions</a></div></div></section>
<section id="collection" aria-labelledby="collection-title"><p class="over">The first release</p><div class="heading"><h2 id="collection-title">One price. <em>Every size.</em></h2>
<p>All three pieces in XS through 5XL.<br/>Proposed prices in USD. Orders haven’t opened.</p></div>
<div class="pieces">${openers.map(card).join("")}</div><noscript>Open a piece to see more views and details.</noscript>
${read}</section>
<section id="editions" aria-label="First limited edition">${album(pieces[3], "Sacrament 001 &nbsp; / &nbsp; After launch")}</section>
<section id="sanctuary" aria-labelledby="research"><div class="research-top"><div><p class="over">Future studies &nbsp; / &nbsp; 06</p><h2 id="research">Sanctuary</h2></div>
<div><p>Six studies in what lies beneath the fabric, from a tonal tee to a private commission.</p><p class="note">All six are untested concepts with no protective rating. Do not rely on them for protection. Proposed prices in USD. Orders are closed.</p></div></div>
<div class="studies">${pieces
    .slice(4, 9)
    .map(
      (p, i) =>
        `<a class="study" id="${p.id}" href="${link(p)}"><small>0${i + 1}</small><span class="plate">${img(p.views[0])}</span><span class="study-title">${p.title}</span><span class="study-kind">${p.study}</span><span class="amount">${p.price}</span><span class="arrow" aria-hidden="true">↗</span></a>`,
    )
    .join("")}</div>
${album(pieces[9], "Sanctuary 06 &nbsp; / &nbsp; The Key")}</section>
<section class="story" id="archives" aria-labelledby="archive-title">
<div class="sky"><img src="images/city.webp" alt="A railway follows the river beyond the city wall" width="1923" height="818" loading="lazy"/></div>
<div class="chapter"><div><p class="over">The Archives &nbsp; / &nbsp; Founding fiction</p><h2 id="archive-title">The First Coat</h2></div>
<div class="copy"><p>When the city sealed the last gate, a handful of network engineers remembered the old fibre tunnels beneath the railway.</p><p>One of them commissioned a black coat. Under a strip of tape on the back, a tailor stitched a map in silver thread.</p><p>Three bars marked the river, the railway and the wall. A line cut through the last bar. It showed the way out.</p>
<div class="sign"><img src="images/spine.svg" alt="The Spine symbol" width="34" height="32"/>The Spine</div>
<div class="story-actions" data-id="offset"><a class="under" data-return href="offset.html?view=2">See OFFSET</a>${share}</div></div></div></section>
<section id="sizing" class="chapter"><div><p class="over">Fit and exchanges</p><h2>Before you choose</h2></div>
<div class="copy"><h3>Compare a favorite hoodie</h3><p>Lay it flat and measure the chest, belly, hem and front length. Compare the two cuts in inches or centimetres. Fit Studio uses sample numbers until we verify physical garments.</p>
<a href="fit/" class="under">Open Fit Studio</a>
<h3 id="exchanges">Proposed US exchange policy</h3><p>Sales are final for changes of mind and fit preferences. We plan to offer one free exchange for another size of the same piece, subject to stock. Request it within 21 days of delivery. Try it on indoors and keep it unworn, unwashed and tagged.</p>
<p>If the size is sold out, we can’t guarantee a swap. A stockout alone won’t qualify for a fit refund or store credit. Custom commissions are final for preference or fit.</p>
<p>If we send the wrong piece, it arrives damaged, it’s defective or it differs materially from our description or measurements, we’ll cover return shipping and offer a refund or replacement. Your legal rights remain intact.</p>
<p class="fine">This preview accepts no orders. Final terms will appear before checkout when sales open.</p></div></section>`;
}
function product(p: Piece) {
  const all = media(p);
  const gallery = `<div class="gallery">
 <button type="button" class="plate enlarge" aria-label="Enlarge photograph">${img(p.views[0], true)}<span class="plus">${cross}</span></button>
 ${buttons(p, p.views)}
 <div class="gallery-note" aria-live="polite"></div></div>`;
  return `<div id="piece" data-id="${p.id}" class="product-page">
 <a class="trail" href="./#${p.id}">← &nbsp; ${p.chapter} &nbsp; / &nbsp; All pieces</a>
 <div class="product-body">
 <div class="product-heading"><div><p class="over">${p.chapter} &nbsp; / &nbsp; ${p.study ? "Untested study" : "Preview"}</p><h1>${p.title}</h1></div><span>${p.price} USD</span></div>
 ${gallery}<div class="product-text"><p class="kind">${p.study ?? p.type}</p>
 ${p.study ? `<p class="safety">${warning} Orders and commissions are closed.</p>` : ""}
 <p class="prose">${p.text}</p>
 ${
   all.length > p.views.length
     ? `<div class="fit-views"><p>On the body</p><div role="group" aria-label="Illustrated sizes and poses" class="size-views">${["S", "L", "3XL", "5XL"].map((s, i) => `<button data-size="${i}" type="button" aria-pressed="false">${s}</button>`).join("")}</div><div class="poses" role="group" aria-label="Pose">${["Standing", "Seated"].map((s, i) => `<button data-pose="${i}" type="button" aria-pressed="${!i}">${s}</button>`).join("")}</div>
 <p class="note">AI styling studies. Sizes are illustrative until we fit the physical samples.</p></div>`
     : ""
 }
 ${p.cut ? `<a class="primary" data-fit href="fit/?cut=${p.id}">Compare a hoodie you own <span aria-hidden="true">↗</span></a>` : !p.study ? '<p class="note">Tee measurements will follow sample fitting.</p>' : ""}
 <p class="note">${p.study ? "Shared silhouette and hardware studies. The proposed interiors are untested." : "Fashion concept artwork. No protective rating. Orders are closed."} Proposed price in USD.</p>
 <div class="product-links">${share}<a class="under" href="./#archives">Read the story</a>${!p.study ? '<a class="under" href="./#exchanges">Exchange terms</a>' : ""}</div></div></div>
 <noscript>${p.views
   .slice(1)
   .map((v) => `<a href="${imagePath(v)}">${v.name}</a>`)
   .join(" · ")}</noscript></div>
 <dialog class="viewer" aria-labelledby="viewer-name"><div class="viewer-bar"><h2 id="viewer-name">${p.title}</h2><button class="zoom" type="button">Zoom in</button><button type="button" class="close" aria-label="Close viewer">✕</button></div><div class="pan" tabindex="0" aria-label="Photograph"><img alt=""/></div><div class="viewer-bar"><button type="button" class="prev" aria-label="Previous view">←</button><span aria-live="polite" class="count"></span><button type="button" class="next" aria-label="Next view">→</button></div></dialog>`;
}
export async function render() {
  const back = readFileSync(base + "images/offset-1.webp").toString("base64");
  const mark = readFileSync(base + "images/spine.svg", "utf8").match(
    /<path d="([^"]+)"/,
  )![1];
  writeFileSync(
    base + "images/offset-back.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="768" height="1024" viewBox="0 0 768 1024"><image width="768" height="1024" xlink:href="data:image/webp;base64,${back}"/><path transform="translate(288.77 745.98) scale(.2752)" fill="#ebebeb" d="${mark}"/></svg>`,
  );
  for (const p of [undefined, ...pieces]) {
    writeFileSync(
      base + (p?.id ?? "index") + ".html",
      await format(page(p ? product(p) : home(), p), {
        parser: "html",
        printWidth: 86,
      }),
    );
  }
}
