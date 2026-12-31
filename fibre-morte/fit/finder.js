"use strict";(()=>{var B=["XS","S","M","L","XL","2XL","3XL","4XL","5XL"],A=["Chest width","Belly width","Hem width","Front length"],I={relay:["RELAY Carbon","Pullover hoodie"],offset:["OFFSET","Zip-up hoodie"]},ce=[[12,56],[10,56],[9,56],[14,54]],Q=(n,s)=>Number.isFinite(n)&&n>=ce[s][0]&&n<=ce[s][1];function he(n,s=!1){return!n||!Object.hasOwn(I,n.cut)||n.unit!=="in"||typeof n.revision!="string"||!n.revision.trim()||!s&&(n.approved!==!0||n.demo!==!1)||s&&n.demo!==!0||!Number.isFinite(n.drop)||n.drop<2||n.drop>16||!Array.isArray(n.sizes)||n.sizes.length!==B.length?!1:n.sizes.every((l,f)=>{if(!l||l.size!==B[f]||!Array.isArray(l.flat)||l.flat.length!==4||!l.flat.every(Q)||l.flat[3]<=n.drop+5)return!1;if(!f)return!0;let o=n.sizes[f-1].flat;return l.flat.every((c,d)=>d<2?c>o[d]:c>=o[d])})}function G(n){let s=n.trim().replace(",",".");if(/^(?:\d{1,3}(?:\.\d{0,4})?|\.\d{1,4})$/.test(s))return Number(s);let l=s.match(/^(\d{1,3})[ -](\d{1,2})\/(2|4|8|16)$/);return l&&+l[2]<+l[3]?+l[1]+Number(l[2])/Number(l[3]):NaN}function ue(n,s){if(!Array.isArray(s)||s.length!==4||!s.every(Q))throw Error("Check all four measurements.");let l=[1.2,1.55,.7,.95],f=[.75,.5,1,1.25],o=[2,2,2,2],c=n.sizes.map((g,C)=>{let v=g.flat.map((h,w)=>Math.round((h-s[w])*1e4)/1e4),u=v.map((h,w)=>Math.max(-f[w]-h,h-o[w],0)),$=u.every(h=>h===0),L=$?null:u.indexOf(Math.max(...u)),y=v.reduce((h,w,H)=>h+l[H]*w*w*(w<0?[1.65,2,1.15,1.3][H]:1),0);return{...g,dif:v,close:$,reason:L,score:y,i:C}}).sort((g,C)=>g.score-C.score||C.i-g.i),d=c.filter(g=>g.close),M=d[0]||c[0],F=d[1]||c.find(g=>Math.abs(g.i-M.i)===1),R=d.length>1&&Math.abs(d[1].score-M.score)<=.6;return{best:M,alternate:F,state:d.length?R?"between":"match":"outside"}}var me=["relay","offset"].map((n,s)=>({cut:n,unit:"in",revision:"Illustration only",drop:8,demo:!0,approved:!1,sizes:B.map((l,f)=>({size:l,flat:[20+f*1.5-s*.5,19.5+f*1.5-s*.75,17.5+f*1.5-s*.5,25.5+f*.875+s*.5]}))}));var ge=`<div class="studio">
  <header>
    <a href="../" aria-label="Fibre Morte collection" class="brand"
      ><svg aria-hidden="true" viewBox="0 0 120 114">
        <path
          fill="currentColor"
          d="M0 0H120V16H0Z M0 36H120V52H76L68 60V104L60 114L52 104V60L44 52H0Z M0 72H34V88H0Z M86 72H120V88H86Z"
        /></svg
      >FIBRE MORTE</a
    >
    <nav aria-label="Fit tools">
      <button type="button" data-guide>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 16 16 2l6 6L8 22zM6 12l3 3m1-7 3 3m1-7 3 3" /></svg
        >How to measure
      </button>
      <button type="button" data-chart>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="1" />
          <path d="M2 10h20M2 15h20M9 10v10M16 10v10" /></svg
        >Size chart
      </button>
      <button
        type="button"
        class="close"
        data-exit
        aria-label="Close fit finder"
        hidden
      >
        \xD7
      </button>
    </nav>
  </header>
  <main>
    <div class="photo">
      <div class="model">
        <img alt="" class="portrait" />
        <div class="guides">
          <button type="button" data-mark="0" aria-label="Measure chest width">
            <b>A</b>
          </button>
          <button type="button" data-mark="1" aria-label="Measure belly width">
            <b>B</b>
          </button>
          <button type="button" data-mark="2" aria-label="Measure hem width">
            <b>C</b>
          </button>
          <button type="button" data-mark="3" aria-label="Measure front length">
            <b>D</b>
          </button>
        </div>
      </div>
      <button type="button" class="toggle" aria-pressed="true">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          <path class="strike" d="M3 3 21 21" /></svg
        ><span>Hide guides</span>
      </button>
      <div class="caption">
        <div>
          <span class="meta type"></span><strong class="product"></strong>
        </div>
        <div class="views">
          <button type="button" aria-pressed="true">Front</button
          ><button type="button" aria-pressed="false">Back</button>
        </div>
      </div>
    </div>
    <section class="workspace" aria-label="Size finder">
      <div class="content">
        <div class="meta eyebrow">
          <span>Fit studio</span><span class="preview">Sample data</span>
        </div>
        <h1 tabindex="-1">Find your fit</h1>
        <p class="intro">
          Lay your favorite hoodie flat and measure across it without
          stretching. We\u2019ll find the closest size.
        </p>
        <div class="choices" role="group" aria-label="Hoodie style"></div>
        <div class="topline">
          <strong class="sectionLabel">Your measurements</strong>
          <div role="group" class="units" aria-label="Measurement unit">
            <button type="button" aria-pressed="true" aria-label="Inches">
              in</button
            ><button
              type="button"
              aria-pressed="false"
              aria-label="Centimetres"
            >
              cm
            </button>
          </div>
        </div>
        <form novalidate autocomplete="off">
          <div class="inputs"></div>
          <p class="hint">
            <span aria-hidden="true">i</span
            ><span id="tip" aria-live="polite"></span>
          </p>
          <p class="error" role="alert" hidden></p>
          <button class="primary" type="submit">Find my size</button>
          <div class="extra">
            <button type="button" class="example">
              Try example measurements</button
            ><button type="button" class="reset">Clear</button>
          </div>
        </form>
        <div class="result" hidden>
          <p class="explain" aria-live="polite"></p>
          <div class="matrix"></div>
          <p class="caveat"></p>

          <button type="button" class="edit primary">Edit measurements</button>
          <div class="extra">
            <button type="button" data-chart>See full size chart</button
            ><button type="button" class="reset">Start over</button>
          </div>
        </div>
        <button class="undo" hidden type="button">
          Restore my measurements
        </button>
        <label class="remember"
          ><input type="checkbox" /> Keep measurements in this tab</label
        >
        <p class="disclosure"></p>
        <p class="terms">
          <a data-return href="../">View piece</a
          ><a href="../#collection">View collection</a
          ><a href="../#exchanges">Exchange terms</a>
        </p>
      </div>
    </section>
  </main>
  <dialog aria-labelledby="modalTitle">
    <div class="modal">
      <div class="modalbar">
        <h2 id="modalTitle"></h2>
        <button type="button" class="close" aria-label="Close">\xD7</button>
      </div>
      <div class="body"></div>
    </div>
  </dialog>
</div>
`;var xe=`<svg class="hood" viewBox="0 0 370 252" aria-hidden="true">
 <g fill="#292a2b" stroke="#9d9b99" stroke-width="1.5" stroke-linejoin="round">
 <path d="M151 53C143 30 155 3 185 3S227 30 219 53L268 72 342 194 309 211 267 136 268 240H102L103 136 61 211 28 194 102 72Z"/>
 <path fill="none" d="M102 72Q118 93 103 136M268 72Q252 93 267 136M102 223H268M40 179 70 195M330 179 301 195M159 171H211L230 208H140Z"/>
 <path d="M151 53Q185 79 219 53C215 8 155 8 151 53Z" fill="#141516"/></g>
 <g stroke="#ff8950" stroke-width="2" fill="none" stroke-linecap="round"><path d="M102 115H268M102 163H268M102 232H268M220 53V240" stroke-dasharray="4 5"/>
 <path d="M102 109v12M268 109v12M102 157v12M268 157v12M102 226v12M268 226v12M214 53h12M214 240h12"/>
 </g><g fill="#ff8950"><circle cx="100" cy="115" r="12"/><circle cx="100" cy="163" r="12"/><circle cx="100" cy="232" r="12"/><circle cx="220" cy="53" r="12"/></g>
 <g fill="#121314" font-size="15" font-family="monospace" font-weight="bold" text-anchor="middle"><text x="100" y="120">A</text><text x="100" y="168">B</text><text x="100" y="237">C</text><text x="220" y="58">D</text></g></svg>
`;var be=`/* Isolated inside the fit finder's shadow root. */
:host {
  display: block;
  color-scheme: dark;
  --bg: #141516;
  --line: #404144;
  --muted: #b9b9b6;
  --white: #f6f4ed;
  --orange: #ff8950;
  --serif: "Iowan Old Style", "Baskerville", "Times New Roman", serif;
  --mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  --sans: "Helvetica Neue", Helvetica, Arial, sans-serif;
}
* {
  box-sizing: border-box;
}
[hidden] {
  display: none !important;
}
.studio,
dialog {
  font: 400 1rem/1.45 var(--sans);
  color: var(--white);
  background: var(--bg);
  text-align: left;
  letter-spacing: normal;
}
.studio {
  container: fitstudio / inline-size;
  min-height: 100svh;
}
button,
a,
input {
  color: inherit;
  font: inherit;
  -webkit-tap-highlight-color: transparent;
}
button {
  cursor: pointer;
  border: 0;
  border-radius: 0;
  padding: 0;
  background: transparent;
  text-align: inherit;
}
button:focus-visible,
a:focus-visible,
input:focus-visible {
  outline: 2px solid var(--orange);
  outline-offset: 3px;
}
button:hover,
.extra button:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
header,
.brand,
nav,
nav button,
.toggle,
.caption,
.views,
.meta,
.choices button,
.topline,
.units,
.extra,
.modalbar,
.hint,
.controls,
.launcher {
  display: flex;
  align-items: center;
}
header,
.caption,
.topline,
.extra,
.modalbar {
  justify-content: space-between;
}
header {
  height: 78px;
  padding: 0 4.5%;
  border-bottom: 1px solid #353638;
  background: #101112;
}
.brand {
  font: 500 1.28rem/1 var(--sans);
  letter-spacing: 0.25em;
  gap: 15px;
  white-space: nowrap;
}
.brand svg {
  width: 29px;
  color: var(--orange);
}
nav {
  gap: 32px;
}
nav button {
  gap: 10px;
  min-height: 44px;
  font-size: 0.92rem;
}
button svg {
  width: 19px;
  height: 19px;
  stroke: currentColor;
  stroke-width: 1.5;
  fill: none;
  stroke-linejoin: round;
  stroke-linecap: round;
}
main {
  display: grid;
  grid-template-columns: 48% 52%;
  min-height: calc(100svh - 78px);
  max-width: 1840px;
  margin: auto;
}
.photo {
  position: relative;
  background: #776a62;
  min-height: max(600px, min(50cqw, 920px));
  overflow: hidden;
  isolation: isolate;
  container-type: size;
}
.model {
  width: max(100cqw, 75cqh);
  aspect-ratio: 3/4;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  overflow: hidden;
}
.portrait {
  position: absolute;
  width: 200%;
  height: 100%;
  left: 0;
  top: 0;
  display: block;
  max-width: none;
  pointer-events: none;
}
.back .portrait {
  left: -100%;
}
.photo:after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    #0a08081a,
    transparent 20%,
    transparent 74%,
    #060607af 100%
  );
}
.toggle {
  position: absolute;
  top: 26px;
  left: 28px;
  font-size: 0.875rem;
  color: white;
  padding: 9px 15px;
  min-height: 40px;
  border: 1px solid #ffffff4a;
  background: #111214a6;
  border-radius: 3px;
  gap: 10px;
  z-index: 2;
  backdrop-filter: blur(12px);
}
.toggle[aria-pressed="true"] .strike,
.back .guides,
.back .toggle {
  display: none;
}
.caption {
  position: absolute;
  bottom: 21px;
  left: 6%;
  right: 6%;
  z-index: 1;
  align-items: flex-end;
  color: white;
}
.meta {
  font: 500 0.78rem/1.4 var(--mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.caption .meta {
  font-size: 0.75rem;
  letter-spacing: 0.12em;
}
.product {
  font: 400 2.25rem/1 var(--serif);
  display: block;
  margin-top: 6px;
  letter-spacing: -0.02em;
}
.views {
  gap: 20px;
}
.views button {
  padding: 10px 2px 7px;
  font-size: 0.9rem;
  font-weight: 500;
  color: #ccc;
  border-bottom: 2px solid transparent;
}
.views button[aria-pressed="true"] {
  color: white;
  border-color: var(--orange);
}
.guides {
  position: absolute;
  inset: 0;
  --axis: #fffef2;
}
.guides button {
  position: absolute;
  height: 44px;
  top: var(--y);
  left: var(--x);
  width: var(--w);
  transform: translateY(-50%);
  color: #141516;
  overflow: visible;
  z-index: 1;
}
.guides button:before {
  content: "";
  position: absolute;
  top: calc(50% - 1px);
  height: 2px;
  left: 0;
  right: 0;
  background: repeating-linear-gradient(
    90deg,
    var(--axis) 0 6px,
    transparent 6px 11px
  );
  filter: drop-shadow(0 1px 2px #000);
}
.guides button:after {
  content: "";
  position: absolute;
  right: 0;
  width: 2px;
  background: var(--axis);
  top: calc(50% - 7px);
  height: 14px;
}
.guides b,
.letter {
  display: grid;
  place-items: center;
  border-radius: 50%;
  font: 600 0.84rem var(--mono);
  color: var(--bg);
  background: var(--axis, var(--white));
}
.guides b {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translate(-50%, -50%);
  border: 1px solid #12141670;
  width: 29px;
  height: 29px;
  box-shadow: 0 0 0 4px #12141633;
}
.guides button:hover,
.guides .active {
  --axis: var(--orange);
  z-index: 2;
  text-decoration: none;
}
.guides .active b {
  box-shadow: 0 0 0 5px #ff8b493d;
}
.guides [data-mark="3"] {
  height: var(--w);
  width: 32px;
  transform: translateX(-50%);
}
.guides [data-mark="3"]:before {
  left: calc(50% - 1px);
  bottom: 0;
  top: 0;
  width: 2px;
  height: auto;
  background: repeating-linear-gradient(
    180deg,
    var(--axis) 0 6px,
    transparent 6px 11px
  );
}
.guides [data-mark="3"]:after {
  height: 2px;
  width: 14px;
  left: calc(50% - 7px);
  top: 100%;
}
.guides [data-mark="3"] b {
  top: 0;
  left: 50%;
}
.workspace {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(34px, 5vh, 76px) clamp(40px, 5.7cqw, 105px);
}
.content {
  width: 100%;
  max-width: 570px;
}
.eyebrow {
  gap: 12px;
  color: var(--orange);
}
.eyebrow:before {
  content: "";
  width: 29px;
  height: 1px;
  background: var(--orange);
}
.preview {
  color: #bcbab4;
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
.preview:before {
  content: "/";
  color: #777;
}
h1,
h2,
p {
  margin: 0;
}
h1,
h2 {
  font: 400 clamp(3.2rem, 5.5cqw, 5.1rem)/1.03 var(--serif);
  letter-spacing: -0.045em;
  text-wrap: balance;
}
h1 {
  margin: 12px 0 14px;
  outline: none;
}
.intro,
.explain {
  line-height: 1.52;
  color: var(--muted);
  max-width: 50ch;
  text-wrap: pretty;
  font-size: 1.03rem;
}
.choices {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 26px 0 30px;
}
.choices button {
  gap: 13px;
  position: relative;
  min-width: 0;
  min-height: 78px;
  padding: 9px 10px;
  border-radius: 4px;
  border: 1px solid var(--line);
  background: #1a1b1d;
}
.choices button:hover {
  border-color: #aaa;
  text-decoration: none;
}
.choices button[aria-pressed="true"] {
  background: #27201d;
  border-color: var(--orange);
}
.choices button:after {
  content: "";
  height: 12px;
  width: 12px;
  border: 1px solid #888;
  flex: none;
  border-radius: 50%;
  margin-left: auto;
  align-self: center;
  margin-right: 4px;
}
.choices button[aria-pressed="true"]:after {
  background: var(--orange);
  border-color: var(--orange);
  box-shadow: inset 0 0 0 3px #27201d;
}
.thumb {
  width: 46px;
  aspect-ratio: 3/4;
  overflow: hidden;
  flex: none;
  display: block;
  border-radius: 2px;
}
.thumb img {
  width: 200%;
  height: 100%;
  display: block;
}
.choices strong {
  font-size: 0.96rem;
  font-weight: 500;
  display: block;
}
.choices small {
  color: var(--muted);
  display: block;
  font-size: 0.82rem;
  margin-top: 3px;
}
.topline {
  border-top: 1px solid #363637;
  padding: 24px 0 18px;
}
.sectionLabel {
  font-size: 1.05rem;
  font-weight: 500;
  letter-spacing: 0.005em;
}
.units {
  border: 1px solid #4b4b4e;
  padding: 3px;
  border-radius: 4px;
}
.units button {
  min-width: 47px;
  height: 30px;
  text-align: center;
  color: #ddd;
  font-size: 0.92rem;
  border-radius: 2px;
}
.units [aria-pressed="true"] {
  background: var(--white);
  color: var(--bg);
  font-weight: 500;
}
.inputs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 19px 20px;
}
.inputs label {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
  cursor: pointer;
}
.field {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 0.91rem;
}
.letter {
  width: 19px;
  height: 19px;
  font-size: 0.75rem;
  background: transparent;
  color: var(--white);
  border: 1px solid #737477;
}
label.active .letter {
  color: var(--bg);
  background: var(--orange);
  border-color: var(--orange);
}
.box {
  display: flex;
  position: relative;
  align-items: center;
}
input {
  width: 100%;
  min-width: 0;
  height: 50px;
  padding: 0 46px 0 15px;
  color: var(--white);
  background: #1e1f21;
  border: 1px solid #464749;
  border-radius: 3px;
  line-height: 1.2;
  font-size: 1.1rem;
  font-variant-numeric: tabular-nums;
}
input::placeholder {
  color: #999;
  font-size: 0.96rem;
}
input:hover {
  border-color: #aaa;
}
input:focus-visible {
  outline: 0;
  border-color: var(--orange);
  box-shadow: 0 0 0 1px var(--orange);
}
input[aria-invalid="true"] {
  border-color: #ff9977;
}
.box span {
  position: absolute;
  right: 14px;
  color: #b0b1b3;
  font-size: 0.96rem;
  pointer-events: none;
}
.hint {
  gap: 10px;
  align-items: baseline;
  margin: 16px 0 21px;
  min-height: 2.75em;
  color: #c2c1bd;
  font-size: 0.9rem;
  line-height: 1.45;
}
.hint span:first-child {
  border-radius: 50%;
  color: var(--orange);
  border: 1px solid #dc865b;
  width: 16px;
  height: 16px;
  font: 500 0.75rem/15px var(--mono);
  text-align: center;
  flex: none;
}
.error {
  color: #ffab8c;
  margin: -4px 0 14px;
}
.primary,
.launcher {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 55px;
  border-radius: 3px;
  color: #111;
  background: var(--orange);
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
}
.primary:hover,
.launcher:hover {
  background: #ffa16e;
  text-decoration: none;
}
.extra {
  margin: 10px 0 8px;
  gap: 18px;
}
.extra button {
  color: #d0cfcc;
  padding: 8px 0;
  font-size: 0.88rem;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-color: #777;
}
.extra button:hover {
  color: white;
}
.disclosure {
  color: #aaa9a6;
  font-size: 0.8rem;
  line-height: 1.55;
  text-wrap: pretty;
}
.result .primary {
  margin-top: 16px;
}
.result a:not([hidden]) + .edit {
  background: transparent;
  color: var(--white);
  border: 1px solid var(--line);
}
.result .explain {
  color: #e5e2dc;
  min-height: 3em;
}
.caveat {
  color: var(--muted);
  font-size: 0.91rem;
}
.matrix {
  margin: 17px 0;
}
table {
  border-collapse: collapse;
  width: 100%;
  font-size: 0.93rem;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}
th,
td {
  border-bottom: 1px solid #3a3a39;
  text-align: right;
  padding: 13px 6px;
  font-weight: 400;
}
th {
  color: #ccc;
}
th:first-child {
  text-align: left;
  padding-left: 0;
}
tbody th {
  color: var(--white);
}
th:last-child,
td:last-child {
  padding-right: 0;
}
.highlight {
  color: var(--orange);
  font-weight: 600;
}
.matrix .highlight {
  background: #ff90500d;
  text-align: center;
}
dialog {
  position: fixed;
  border: 1px solid #4b4946;
  border-radius: 5px;
  padding: 0;
  max-width: min(620px, 95vw);
  width: 100%;
  max-height: 92dvh;
  overscroll-behavior: contain;
}
dialog::backdrop {
  background: #070809b8;
  backdrop-filter: blur(6px);
}
.modal {
  padding: 0 30px 26px;
}
.modalbar {
  padding: 20px 0 5px;
}
.modalbar {
  gap: 16px;
  margin-bottom: 18px;
  position: sticky;
  top: -1px;
  z-index: 4;
  background: var(--bg);
}
h2 {
  font-size: 2.4rem;
}
.close {
  display: block;
  font-size: 30px;
  line-height: 1;
  min-width: 44px;
  min-height: 44px;
  text-align: center;
}
.close:hover {
  background: #333;
  text-decoration: none;
}
.modal p {
  color: var(--muted);
  margin: 14px 0;
  line-height: 1.5;
}
.modal svg.hood {
  display: block;
  max-height: 220px;
  margin: 15px auto;
  max-width: 100%;
}
.modal .topline {
  padding: 12px 0;
}
.modal .choiceRow {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 14px 0;
  border-top: 1px solid #383837;
}
.choiceRow b {
  flex: none;
  width: 25px;
  height: 25px;
  background: var(--orange);
  color: var(--bg);
}
.choiceRow div {
  font-size: 0.92rem;
  color: #ccc;
}
.choiceRow strong {
  display: block;
  font-size: 1rem;
  color: var(--white);
  margin-bottom: 3px;
}
.modal table td,
.modal table th {
  padding-block: 10px;
}
.shell {
  width: 100%;
  max-width: 1440px;
  max-height: 94dvh;
}
.shell .studio {
  min-height: 0;
}
.shell main {
  min-height: min(80dvh, 900px);
}
.shell header {
  height: 64px;
}
.launcher {
  font: 500 16px var(--sans);
  gap: 12px;
  background: transparent;
  color: inherit;
  border: 1px solid currentColor;
  height: 46px;
}
.launcher:hover {
  background: #333;
  color: #fff;
}
@container fitstudio (max-width:1080px) {
  main {
    grid-template-columns: 45% 55%;
  }
  .workspace {
    padding: 35px 32px;
  }
  .choices {
    gap: 10px;
  }
  .choices button {
    gap: 9px;
  }
  .thumb {
    width: 37px;
  }
  .choices button:after {
    margin-right: 0;
  }
  .choices strong {
    font-size: 0.9rem;
  }
  .product {
    font-size: 1.9rem;
  }
}
@container fitstudio (min-width:821px) and (max-width:940px) {
  .choices button:after {
    display: none;
  }
  .choices .thumb {
    width: 31px;
  }
  .workspace {
    padding: 28px 24px;
  }
  .views {
    gap: 12px;
  }
  .choices button {
    min-height: 62px;
  }
}
@container fitstudio (min-width:821px) and (max-height:850px) {
  .workspace {
    padding-block: 26px;
  }
}
@media (max-height: 880px) and (min-width: 821px) {
  header {
    height: 66px;
  }
  main {
    min-height: calc(100svh - 66px);
  }
  .workspace {
    padding-block: 25px;
  }
  .choices {
    margin-block: 18px;
  }
  .topline {
    padding: 15px 0;
  }
  .hint {
    min-height: 1.6em;
    margin-block: 14px 17px;
  }
  h1 {
    font-size: 3.65rem;
    margin-block: 7px 10px;
  }
  .inputs {
    row-gap: 14px;
  }
  .choices button {
    min-height: 68px;
  }
  .thumb {
    width: 38px;
  }
  .extra {
    margin: 5px 0;
  }
}
@container fitstudio (max-width:820px) {
  header,
  .shell header {
    height: 62px;
    padding: 0 5%;
  }
  main,
  .shell main {
    display: block;
    min-height: 0;
  }
  .brand {
    font-size: 1rem;
    gap: 10px;
    letter-spacing: 0.18em;
  }
  .brand svg {
    width: 23px;
  }
  nav {
    gap: 18px;
  }
  nav button {
    font-size: 0.85rem;
    gap: 7px;
  }
  .photo {
    height: clamp(372px, 116.3cqw, 530px);
    min-height: 0;
  }
  .model {
    width: max(75cqh, min(100cqw, 86cqh));
  }
  .photo {
    background: linear-gradient(90deg, #171615, #776a62 44% 56%, #171615);
  }
  .caption {
    bottom: 10px;
  }
  .caption .meta {
    display: none;
  }
  .product {
    font-size: 1.45rem;
  }
  .views button {
    padding-block: 6px;
  }
  .toggle {
    font-size: 0.8rem;
    top: 13px;
    left: 14px;
    padding: 7px 10px;
    min-height: 34px;
    gap: 6px;
  }
  .toggle svg {
    width: 16px;
  }
  .workspace {
    padding: 26px 6% 30px;
  }
  .eyebrow {
    font-size: 0.75rem;
  }
  h1 {
    font-size: 3rem;
    margin: 9px 0;
  }
  .intro,
  .explain {
    font-size: 1rem;
  }
  .inputs {
    gap: 16px 13px;
  }
  .choices {
    margin: 19px 0;
  }
  .choices button {
    min-height: 62px;
  }
  .topline {
    padding: 16px 0;
  }
  .hint {
    min-height: 2.9em;
    margin: 14px 0;
  }
  .guides b {
    font-size: 0.77rem;
    width: 24px;
    height: 24px;
  }
  .extra button {
    min-height: 44px;
  }
}
@container fitstudio (max-width:580px) {
  .brand {
    font-size: 0.84rem;
    letter-spacing: 0.13em;
    gap: 7px;
  }
  .brand svg {
    width: 20px;
  }
  nav button {
    font-size: 0.81rem;
  }
  nav {
    gap: 14px;
  }
  nav svg {
    display: none;
  }
  .choices button:after {
    display: none;
  }
  .thumb {
    width: 33px;
  }
  .choices button {
    gap: 8px;
    padding: 8px;
  }
  .choices strong {
    font-size: 0.84rem;
  }
  .choices small,
  .field {
    font-size: 0.8rem;
  }
  .modal {
    padding: 0 17px 17px;
  }
  h2 {
    font-size: 1.85rem;
  }
  .modal .choiceRow div {
    font-size: 0.9rem;
  }
  .modal table,
  .matrix table {
    font-size: 0.83rem;
  }
  th,
  td {
    padding-inline: 4px;
  }
  .shell .brand {
    font-size: 0;
    gap: 0;
  }
}
@container fitstudio (max-width:385px) {
  .workspace {
    padding-inline: 15px;
  }
  nav {
    gap: 9px;
  }
  header {
    padding-inline: 12px;
  }
  .brand {
    font-size: 0.75rem;
    letter-spacing: 0.08em;
  }
  .choices button {
    gap: 6px;
  }
  .choices strong {
    font-size: 0.81rem;
  }
  .choices small {
    font-size: 0.76rem;
  }
  .field {
    gap: 6px;
  }
  .thumb {
    width: 26px;
  }
  .modal table,
  .matrix table {
    font-size: 0.77rem;
  }
}
@media (prefers-reduced-motion: no-preference) {
  button,
  .letter,
  input {
    transition:
      background 0.17s,
      border-color 0.17s,
      color 0.17s;
  }
}

.model {
  top: auto;
  bottom: 0;
  transform: translateX(-50%);
}
@container fitstudio (min-width:456px) and (max-width:820px) {
  .model {
    mask-image: linear-gradient(90deg, transparent, #000 15% 85%, transparent);
  }
}
@container fitstudio (max-width:455px) {
  .caption {
    left: 5%;
    right: 5%;
  }
  .caption .product {
    font-size: 1.3rem;
  }
}

a.brand {
  color: inherit;
  text-decoration: none;
}
a.brand:hover {
  color: var(--orange);
}
.terms {
  margin-top: 12px;
  font-size: 0.9rem;
  color: #e0dcd9;
}
.terms a {
  margin-right: 20px;
  text-underline-offset: 4px;
}
@container fitstudio (max-width:456px) {
  .model {
    bottom: -5%;
  }
  .caption {
    bottom: 6px;
  }
  .caption .product {
    font-size: 1.18rem;
  }
}
/* Shared artwork, controls and private-by-default comparison. */
.brand svg {
  color: var(--white);
}
.brand {
  font-size: 1.1rem;
  letter-spacing: 0.24em;
  gap: 14px;
}
.model .portrait,
.thumb img {
  width: 100%;
  left: 0;
}
.views button {
  color: #e3e3df;
  min-height: 44px;
  padding: 8px 3px;
}
.views button[aria-pressed="true"] {
  border-color: var(--white);
}
.remember,
.undo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #cfcecc;
  font-size: 0.91rem;
  min-height: 44px;
  margin: 0 0 4px;
  cursor: pointer;
}
.undo {
  text-decoration: underline;
  text-underline-offset: 4px;
  color: var(--orange);
}
.remember input {
  width: 18px;
  height: 18px;
  accent-color: var(--orange);
  padding: 0;
  margin: 0;
}
.terms {
  display: flex;
  column-gap: 18px;
  flex-wrap: wrap;
}
.terms a {
  display: inline-flex;
  align-items: center;
  margin-right: 0;
  min-height: 40px;
}
.outside .highlight {
  color: inherit;
  font-weight: 400;
  background: transparent;
  text-align: right;
}
.primary {
  background: var(--white);
}
.primary:hover {
  background: white;
}
.photo {
  min-width: 0;
}
@container fitstudio (min-width:821px) {
  .photo {
    position: sticky;
    align-self: start;
    top: 0;
    height: max(590px, calc(100svh - 76px));
    min-height: 0;
  }
  .model {
    width: min(103cqw, 82cqh);
    bottom: 0;
    mask-image: linear-gradient(90deg, transparent, #000 7% 93%, transparent);
  }
  .photo {
    background: linear-gradient(90deg, #24201e, #716659 42% 58%, #24201e);
  }
  .caption {
    bottom: 12px;
  }
  .caption .product {
    font-size: clamp(1.35rem, 2.2vw, 2.3rem);
  }
  .workspace {
    padding-block: clamp(23px, 3.3vh, 56px);
  }
  .choices {
    margin-block: 18px 20px;
  }
  .topline {
    padding-block: 14px;
  }
  .hint {
    min-height: 1.5rem;
    margin-block: 14px;
  }
  .remember {
    margin: 0;
  }
}
@container fitstudio (max-width:820px) {
  .workspace {
    padding-block: 20px;
  }
  .brand {
    font-size: 0.94rem;
    letter-spacing: 0.18em;
    gap: 10px;
  }
  .content {
    max-width: 560px;
  }
  .choices {
    margin-block: 14px;
  }
  .photo {
    height: clamp(142px, 39cqw, 190px);
    min-height: 0;
    background: linear-gradient(100deg, #322c29, #72665c 46% 53%, #322c29);
  }
  .photo .model {
    width: min(100cqw, 425px);
    bottom: auto;
    top: 49%;
    transform: translate(-50%, calc(-1 * var(--axis-y, 50%)));
    mask-image: linear-gradient(90deg, transparent, #000 8% 92%, transparent);
  }
  .photo[data-axis="3"] .model,
  .photo.plain .model {
    width: 75cqh;
    top: 0;
    transform: translateX(-50%);
    mask-image: none;
  }
  .photo .guides button:not(.active) {
    display: none;
  }
  .photo .caption {
    right: 10px;
    bottom: 0;
    left: auto;
    display: block;
  }
  .photo .caption > div:first-child {
    display: none;
  }
  .photo .views {
    gap: 10px;
  }
  .photo .views button {
    font-size: 0.83rem;
  }
  .photo .toggle {
    font-size: 0.76rem;
    top: 7px;
    left: 7px;
    padding: 6px;
  }
  .photo .toggle svg {
    display: none;
  }
  .photo .toggle,
  .photo .views button {
    background: #171819bd;
  }
  .photo .views button {
    padding-inline: 7px;
  }
  .topline {
    padding: 10px 0 5px;
  }
  .hint {
    font-size: 0.86rem;
    min-height: 2.75em;
    margin: 3px 0 11px;
  }
  .show-result .photo {
    display: none;
  }
  .inputs {
    gap: 12px;
  }
  .inputs label {
    gap: 5px;
  }
  .inputs input {
    height: 44px;
    scroll-margin-block: 190px 60px;
  }
  .error {
    margin-top: 14px;
  }
  .primary {
    margin-top: 16px;
    height: 50px;
  }
  .intro,
  .explain {
    font-size: 0.94rem;
  }
  h1 {
    font-size: 2.45rem;
  }
  .units button {
    height: 38px;
  }
  .remember {
    font-size: 0.86rem;
  }
}
@container fitstudio (max-width:580px) {
  .brand {
    font-size: 0.84rem;
    letter-spacing: 0.13em;
    gap: 7px;
  }
  .sectionLabel {
    font-size: 0.94rem;
  }
}
@container fitstudio (max-width:385px) {
  .brand {
    font-size: 0.73rem;
    letter-spacing: 0.08em;
  }
  .brand svg {
    width: 17px;
  }
  .workspace {
    padding-top: 14px;
  }
  .eyebrow {
    font-size: 0.67rem;
  }
  .sectionLabel {
    font-size: 0.86rem;
  }
  .choices {
    gap: 7px;
  }
  .choices strong {
    font-size: 0.77rem;
  }
  .choices small {
    font-size: 0.71rem;
  }
  .photo .toggle {
    font-size: 0.69rem;
  }
}
`;function Ee(n){let s=me;if(!s.every(e=>he(e,!0)))return;let l={relay:"../images/relay-0.webp",offset:"../images/offset-0.webp"},f=n.attachShadow({mode:"open"});f.innerHTML="<style>"+be+"</style>"+ge;let o=e=>f.querySelector(e),c=e=>[...f.querySelectorAll(e)],d=o(".studio > dialog"),M=o("h1"),F=o("form"),R=o(".result"),g=o(".photo"),C=o("#tip"),v=s.find(e=>e.cut===new URLSearchParams(location.search).get("cut"))||s[0],u="in",$=0,L=!0,y=!1,h=[null,null,null,null],w=o(".remember input"),H=o(".undo"),Z="fm.comparison.v1",_=new URLSearchParams(location.search),fe=_.get("cut"),U=_.get("view"),S=null;function ee(){return{values:x.map(e=>e.value),raw:h.slice(),unit:u}}function q(){try{w.checked?sessionStorage.setItem(Z,JSON.stringify(S??ee())):sessionStorage.removeItem(Z)}catch{w.checked=!1,C.textContent="This browser can\u2019t keep measurements. Leave this page open."}}function te(e){!Array.isArray(e.values)||e.values.length!==4||!e.values.every(t=>typeof t=="string"&&t.length<=12)||!Array.isArray(e.raw)||e.raw.length!==4||!e.raw.every(t=>t===null||Number.isFinite(t))||(ne(e.unit==="cm"?"cm":"in"),h=e.raw.slice(),x.forEach((t,a)=>t.value=e.values[a]))}w.onchange=q,H.onclick=()=>{if(!S)return;let e=S;S=null,H.hidden=!0,se(!1),te(e),q(),k(0,!0)};let J=()=>u==="in"?1:2.54,D=e=>String(Math.round(e*J()*100)/100),N=e=>D(e)+" "+u,oe=()=>N(v.drop),ie=A.map((e,t)=>String.fromCharCode(65+t)),X=()=>["Measure straight across the chest between the underarm seams.",`Measure across the belly, ${oe()} below the underarm seams.`,"Measure straight across the bottom band without stretching it.","Measure from the high shoulder beside the neck to the front hem."],j=c("[data-mark]"),V=()=>I[v.cut][0],ve=o(".choices"),O=(e,t)=>e.setAttribute("aria-pressed",String(t));o(".disclosure").textContent="Sample chart only. We\u2019ll verify sizes on physical garments before orders open. Your measurements stay in your browser.",A.forEach((e,t)=>{let a=document.createElement("label");a.innerHTML=`<span class="field"><b aria-hidden="true" class="letter">${ie[t]}</b>${e}</span><span class="box"><input type="text" autocomplete="off" inputmode="decimal" placeholder="0.00" maxlength="12" aria-describedby="tip"><span>in</span></span>`,o(".inputs").appendChild(a)});let x=c(".inputs input"),we=c(".inputs label"),ye=c(".box span");function k(e,t=!1){$=e,j.forEach((a,i)=>a.classList.toggle("active",e===i)),we.forEach((a,i)=>a.classList.toggle("active",e===i)),C.textContent=X()[e],g.dataset.axis=String(e),g.style.setProperty("--axis-y",j[e].style.getPropertyValue("--y")),t&&x[e].focus()}function P(){g.classList.toggle("back",y),g.classList.toggle("plain",!L||y),o(".portrait").src=y?v.cut==="offset"?"../images/offset-back.svg":"../images/relay-1.webp":l[v.cut],o(".guides").hidden=!L,o(".portrait").alt=`${V()} hoodie, ${y?"back":"front"} view`,O(o(".toggle"),L),o(".toggle span").textContent=L?"Hide guides":"Show guides",c(".views button").forEach((e,t)=>O(e,!!t===y))}o(".toggle").onclick=()=>{L=!L,P()},c(".views button").forEach((e,t)=>e.onclick=()=>{y=!!t,P()});function ae(e){let t=e!==v,a=e.drop!==v.drop;v=e,t&&a&&(h[1]=null,x[1].value="",Y(!1),k(1),C.textContent="The measuring point changed. "+X()[1]);let i=new URL(location.href);i.searchParams.delete("view"),i.searchParams.set("cut",e.cut);let r=new URL("../"+e.cut+".html",i);fe===e.cut&&U&&/^\d{1,2}$/.test(U)&&(i.searchParams.set("view",U),r.searchParams.set("view",U)),i.href!==location.href&&history.replaceState(null,"",i);let m=o("[data-return]");m.href=r.href,m.textContent="View "+V(),o(".product").textContent=V(),o(".type").textContent=I[e.cut][1],c(".choices button").forEach((b,p)=>O(b,s[p]===e)),(e.cut==="relay"?[[23.8,46.8,52.4],[24.1,62.3,51.8],[25.7,81.4,48.6],[62,25.3,58.7]]:[[26,47.5,48],[27,63.5,46],[27,82.5,46],[62.5,22,64]]).forEach(([b,p,z],Me)=>j[Me].style.cssText=`--x:${b}%;--y:${p}%;--w:${z}%`),P(),k($),R.hidden||K(!1)}s.forEach(e=>{let t=document.createElement("button");t.type="button",t.innerHTML=`<span class="thumb"><img alt=""></span><span><strong>${I[e.cut][0]}</strong><small>${I[e.cut][1]}</small></span>`,t.querySelector("img").src=l[e.cut],t.onclick=()=>{ae(e)},ve.appendChild(t)});function T(e,t){let a=o(".error");a.hidden=t===void 0,a.textContent=t||"",x.forEach((i,r)=>i.setAttribute("aria-invalid",String(r===e))),e!==void 0?(k(e,!0),x[e].setAttribute("aria-describedby","tip alert")):x.forEach(i=>i.setAttribute("aria-describedby","tip"))}o(".error").id="alert",x.forEach((e,t)=>{e.onfocus=()=>{k(t),y&&(y=!1,P())},e.oninput=()=>{h[t]=null,q(),T()}}),j.forEach((e,t)=>e.onclick=()=>{F.hidden&&Y(!1),k(t,!0)});function ne(e){if(u===e)return;for(let[a,i]of x.entries())if(i.value.trim()&&!Number.isFinite(G(i.value))){d.close(),T(a,"Check this number before changing units. Try 28.5 or 28 1/2.");return}let t=J();u=e,x.forEach((a,i)=>{a.value.trim()&&(h[i]??=G(a.value)/t,a.value=D(h[i])),ye[i].textContent=u}),c(".topline .units button").forEach(a=>O(a,a.textContent?.trim()===u)),T(),k($),R.hidden||K(!1),d.open&&W(d.dataset.kind),q()}function re(){c(".units button").forEach(e=>{O(e,e.textContent?.trim()===u),e.onclick=()=>ne(e.textContent.trim())})}function Y(e=!0){M.textContent="Find your fit",o(".studio").classList.remove("show-result"),F.hidden=!1,R.hidden=!0,o(".intro").hidden=!1,o(".sectionLabel").textContent="Your measurements",T(),k($,e)}function se(e=!0){x.forEach((t,a)=>{t.value="",h[a]=null}),S=null,H.hidden=!0;try{sessionStorage.removeItem(Z)}catch{}$=0,L=!0,y=!1,P(),Y(e),o(".matrix").replaceChildren(),o(".explain").textContent="",o(".caveat").textContent=""}c(".reset").forEach(e=>e.onclick=()=>se()),o(".example").onclick=()=>{x.some(e=>e.value.trim())&&!S&&(S=ee(),H.hidden=!1),[24.5,23.75,22,28.125].forEach((e,t)=>{x[t].value=D(e),h[t]=e}),T(),k(1),C.textContent="Example loaded. Find your size, or change any measurement."};let ke=["the chest","the belly","the hem","the front"],le=(e,t)=>t===3?e<0?"shorter":"longer":e<0?"narrower":"wider";function ze(e,t,a){let i=e.dif.findIndex((b,p)=>p<3&&b<-.05),r=e.reason??(e.dif[1]<-.05?1:i>=0?i:e.dif.map(Math.abs).indexOf(Math.max(...e.dif.map(Math.abs)))),m=e.dif[r],E=`${N(Math.abs(m))} ${le(m,r)} ${r===3?"in":"at"} ${ke[r]}`;if(a==="outside"){let b=t.dif[r],p=Math.abs(b)<.01?"matches this measurement":"is "+N(Math.abs(b))+" "+le(b,r);return e.size+" is "+E+" than yours. "+t.size+" "+p+". Neither size is close across all four measurements."}if(a==="between"){let b=e.i<t.i?e:t,p=b===e?t:e;return`Both sizes are close. ${p.size} gives you ${N(p.flat[1]-b.flat[1])} more width through the belly than ${b.size}. Compare the length below.`}return e.dif[1]<-.15&&t.i>e.i&&t.dif[1]>0?`${e.size} is ${E} than yours. For more room, ${t.size} adds ${N(t.dif[1])} at the belly compared with yours.`:Math.abs(m)<.01?"All four flat measurements match your favorite hoodie.":`${e.size} is closest overall. It\u2019s ${E} than your favorite hoodie.`}function K(e=!0){let t=x.map((p,z)=>h[z]??G(p.value)/J()),a=t.findIndex((p,z)=>!Q(p,z));if(a>=0){let p=A[a];return T(a,x[a].value.trim()?`Check ${p.toLowerCase()}. Use a flat measurement in ${u==="in"?"inches":"centimetres"}. Enter decimals or fractions like 28 1/2.`:`Enter the ${p.toLowerCase()} in ${u==="in"?"inches":"centimetres"}.`)}h=t.slice(),T();let{state:i,best:r,alternate:m}=ue(v,t);o(".studio").classList.add("show-result"),F.hidden=!0,R.hidden=!1,o(".intro").hidden=!0,M.textContent=i==="match"?`Try ${r.size}`:i==="between"?`${B[Math.min(r.i,m.i)]} or ${B[Math.max(r.i,m.i)]}?`:"No close match",o(".sectionLabel").textContent=V()+" comparison",o(".explain").textContent=ze(r,m,i),o(".matrix").classList.toggle("outside",i==="outside"),o(".edit").textContent=i==="outside"?"Recheck "+A[r.reason].toLowerCase():"Edit measurements",i==="outside"&&k(r.reason);let E=(p,z=!1)=>`<td${z?' class="highlight"':""}>${D(p)}</td>`;o(".matrix").innerHTML=`<table aria-label="Flat hoodie dimensions in ${u}"><thead><tr><th scope="col">Flat (${u})</th><th scope="col">Yours</th><th scope="col" class="highlight">${r.size}</th><th scope="col">${m.size}</th></tr></thead><tbody>${A.map((p,z)=>`<tr><th scope="row">${p}</th>${E(t[z])}${E(r.flat[z],!0)}${E(m.flat[z])}</tr>`).join("")}</tbody></table>`;let b=i==="outside"?"Check your units. "+X()[r.reason]:i==="between"?"Compare both sizes before ordering.":"Check the belly and front length for a comfortable seated fit.";o(".caveat").textContent=b,e&&(M.focus({preventScroll:!0}),(M.getBoundingClientRect().top<0||M.getBoundingClientRect().bottom>innerHeight)&&M.scrollIntoView({block:"start"}))}F.onsubmit=e=>{e.preventDefault(),K()},o(".edit").onclick=()=>Y();function W(e){let t=e==="guide";d.dataset.kind=e,o("#modalTitle").textContent=t?"How to measure":"Size chart";let a=o(".body"),i=`<div class="topline"><strong>${t?"Your favorite hoodie":V()}</strong>${o(".units").outerHTML}</div>`;t?i+=`<p>Zip up your hoodie, lay it face up and smooth it flat. Measure a single layer from edge to edge. Don\u2019t double the widths.</p>${xe}${X().map((r,m)=>`<div class="choiceRow"><b class="letter">${ie[m]}</b><div><strong>${A[m]}</strong>${r}</div></div>`).join("")}`:i+=`<p>Sample data only. Flat garment measurements in ${u==="in"?"inches":"centimetres"}. Measure the belly ${oe()} below the underarms.</p><table><thead><tr>${["Size","Chest","Belly","Hem","Length"].map(r=>`<th scope="col">${r}</th>`).join("")}</tr></thead><tbody>${v.sizes.map(r=>`<tr><th scope="row">${r.size}</th>${r.flat.map(m=>`<td>${D(m)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,a.innerHTML=i,re(),d.open?a.querySelector('[aria-pressed="true"]').focus({preventScroll:!0}):(d.showModal(),d.scrollTop=0)}c("[data-guide]").forEach(e=>e.onclick=()=>W("guide")),c("[data-chart]").forEach(e=>e.onclick=()=>W("chart")),o(".modalbar button").onclick=()=>d.close(),d.onclick=e=>{e.target===d&&d.close()};let de=matchMedia("(max-width:820px)");function pe(){de.matches?(o(".topline").before(g),o(".inputs").before(o(".hint"))):(o("main").prepend(g),o(".inputs").after(o(".hint")))}pe(),de.addEventListener("change",pe),re(),ae(v);try{let e=sessionStorage.getItem(Z);if(e){let t=JSON.parse(e);w.checked=!0,te(t),q()}}catch{w.checked=!1}k(0)}customElements.get("fm-hoodie-fit")||customElements.define("fm-hoodie-fit",class extends HTMLElement{connectedCallback(){if(!this.shadowRoot)try{Ee(this)}catch(n){console.warn("Check the garment chart before enabling the fit finder.",n)}}});})();
