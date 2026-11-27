import{i as e,n as t,r as n,t as r}from"./three--bQWv0zZ.js";import{t as i}from"./meshopt-DDLmvpjg.js";import{B as a,C as o,Dt as s,G as c,N as l,S as u,_ as d,f,ft as p,ht as m,i as h,it as g,l as _,mt as v,n as y,r as b,s as x,t as S,u as ee,v as C,wt as w}from"./bvh-DVSifzml.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var T=`uz-schluessel-v1`,E=null,D=null,O=null;async function k(){return O||=await(await fetch(`zugang.json`,{cache:`no-cache`})).json(),O}function te(e){return btoa(String.fromCharCode(...new Uint8Array(e)))}function A(e){return Uint8Array.from(atob(e),e=>e.charCodeAt(0))}async function j(e){let t=new Uint8Array(e);if(t[0]!==85||t[1]!==90||t[2]!==69||t[3]!==49)throw Error(`Unbekanntes Dateiformat`);return crypto.subtle.decrypt({name:`AES-GCM`,iv:t.slice(4,16)},E,t.slice(16))}async function ne(){let e=await k(),t=await(await fetch(e.index,{cache:`no-cache`})).arrayBuffer();D=JSON.parse(new TextDecoder().decode(await j(t)))}async function M(e,t=!1){let n=await k(),r=await crypto.subtle.importKey(`raw`,new TextEncoder().encode(e),`PBKDF2`,!1,[`deriveKey`]);E=await crypto.subtle.deriveKey({name:`PBKDF2`,hash:`SHA-256`,salt:A(n.salt),iterations:n.runden},r,{name:`AES-GCM`,length:256},!0,[`decrypt`]);try{await ne()}catch{return E=null,!1}if(t)try{let e=await crypto.subtle.exportKey(`raw`,E);localStorage.setItem(T,JSON.stringify({salt:n.salt,k:te(e)}))}catch{}return!0}async function re(){let e;try{e=JSON.parse(localStorage.getItem(T)||`null`)}catch{e=null}if(!e)return!1;let t=await k();if(e.salt!==t.salt)return ie(),!1;E=await crypto.subtle.importKey(`raw`,A(e.k),`AES-GCM`,!1,[`decrypt`]);try{return await ne(),!0}catch{return ie(),!1}}function ie(){E=null,D=null;try{localStorage.removeItem(T)}catch{}}function N(){return D?Object.keys(D.dateien):[]}async function ae(e,t){if(!D)throw Error(`Nicht angemeldet`);let n=D.dateien[e];if(!n)throw Error(`Datei fehlt: ${e}`);let r=await fetch(`d/${n.id}.bin`),i=Number(r.headers.get(`content-length`))||n.bytes;if(!r.body||!t)return j(await r.arrayBuffer());let a=r.body.getReader(),o=[],s=0;for(;;){let{done:e,value:n}=await a.read();if(e)break;o.push(n),s+=n.length,t(s,i)}let c=new Uint8Array(s),l=0;for(let e of o)c.set(e,l),l+=e.length;return j(c.buffer)}async function oe(e,t=`application/octet-stream`,n){return URL.createObjectURL(new Blob([await ae(e,n)],{type:t}))}async function se(e){return JSON.parse(new TextDecoder().decode(await ae(e)))}function ce(e){return D?.dateien[e]?.bytes??0}var le=new Map;function ue(e){let t=String(e||``).toLowerCase();return t.endsWith(`.webp`)?`image/webp`:t.endsWith(`.jpg`)||t.endsWith(`.jpeg`)?`image/jpeg`:t.endsWith(`.png`)?`image/png`:t.endsWith(`.avif`)?`image/avif`:`application/octet-stream`}async function de(e){let t=`daten/${e}`;return N().includes(t)?se(t):null}async function fe(e){if(!e||typeof e!=`string`)return null;if(le.has(e))return le.get(e);if(!N().includes(e))return le.set(e,null),null;let t=await oe(e,ue(e));return le.set(e,t),t}function P(e,t=20,n=`0 0 24 24`){return`<svg width="${t}" height="${t}" viewBox="${n}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}var F={haus:(e=22)=>P(`<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/>`,e),auge:(e=18)=>P(`<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>`,e),augeZu:(e=18)=>P(`<path d="M3 3l18 18"/><path d="M10.6 10.6a2.5 2.5 0 0 0 3.4 3.4"/><path d="M9.5 5.6A10.7 10.7 0 0 1 12 5.5c6.2 0 10 6.5 10 6.5a17.5 17.5 0 0 1-3.3 4.1"/><path d="M6.3 6.3C3.7 8.1 2 12 2 12s3.8 6.5 10 6.5c1.3 0 2.5-.3 3.6-.7"/>`,e),schloss:(e=22)=>P(`<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>`,e),aussen:(e=18)=>P(`<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>`,e),gehen:(e=18)=>P(`<circle cx="13" cy="4.5" r="2"/><path d="M10.5 21l1.8-6.5L9 12l2.3-4.2a1.7 1.7 0 0 1 2.4-.6l2.5 1.7 2.8.4"/><path d="M14.5 15l3 6"/><path d="M7.5 16.5L5.5 21"/>`,e),ebenen:(e=18)=>P(`<path d="M12 3L2 8l10 5 10-5-10-5Z"/><path d="M2 13l10 5 10-5"/><path d="M2 18l10 5 10-5"/>`,e),puppenhaus:(e=18)=>P(`<path d="M4 9l8-4 8 4v9l-8 4-8-4V9Z"/><path d="M12 5v17"/><path d="M4 9l8 4 8-4"/>`,e),zimmer:(e=18)=>P(`<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 11h10"/><path d="M13 4v16"/><path d="M13 13h8"/>`,e),vollbild:(e=19)=>P(`<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>`,e),vollbildAus:(e=19)=>P(`<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>`,e),hilfe:(e=19)=>P(`<circle cx="12" cy="12" r="9.5"/><path d="M9.5 9.2a2.7 2.7 0 0 1 5.1 1c0 1.8-2.6 2.2-2.6 3.8"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>`,e),einstellungen:(e=19)=>P(`<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>`,e),menue:(e=19)=>P(`<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h12"/>`,e),schliessen:(e=19)=>P(`<path d="M6 6l12 12"/><path d="M18 6L6 18"/>`,e),zurueck:(e=18)=>P(`<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>`,e),abmelden:(e=18)=>P(`<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>`,e),sonne:(e=19)=>P(`<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2"/><path d="M12 19.3v2.2"/><path d="M4.9 4.9l1.6 1.6"/><path d="M17.5 17.5l1.6 1.6"/><path d="M2.5 12h2.2"/><path d="M19.3 12h2.2"/><path d="M4.9 19.1l1.6-1.6"/><path d="M17.5 6.5l1.6-1.6"/>`,e),abspielen:(e=15)=>P(`<polygon points="7,5 19,12 7,19" fill="currentColor" stroke="none"/>`,e),pause:(e=15)=>P(`<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>`,e),wuerfel:(e=18)=>P(`<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12L4 7.5"/>`,e),palette:(e=18)=>P(`<path d="M12 3a9 9 0 1 0 0 18h1.2a2.3 2.3 0 0 0 1.6-3.9 2.2 2.2 0 0 1 1.6-3.7H18a3 3 0 0 0 3-3A7.5 7.5 0 0 0 12 3Z"/><circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="7.5" r="1" fill="currentColor" stroke="none"/>`,e),einkauf:(e=18)=>P(`<path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/>`,e),extern:(e=15)=>P(`<path d="M14 4h6v6"/><path d="M10 14L20 4"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>`,e),kopieren:(e=14)=>P(`<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,e),haken:(e=14)=>P(`<path d="M5 12.5l4.5 4.5L19 7.5"/>`,e),download:(e=16)=>P(`<path d="M12 4v11"/><path d="M7.5 11.5L12 16l4.5-4.5"/><path d="M4 20h16"/>`,e),pfeilUnten:(e=18)=>P(`<path d="M6 9l6 6 6-6"/>`,e),bild:(e=24)=>P(`<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-4.5L5 20"/>`,e),warnung:(e=14)=>P(`<path d="M12 3.5L21 19H3L12 3.5Z"/><path d="M12 10v4"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/>`,e),kompassNadel:()=>`
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <polygon points="20,5 24,20 20,17.5 16,20" fill="#b24b3f"/>
      <polygon points="20,35 24,20 20,22.5 16,20" fill="#8b918c" opacity="0.55"/>
      <circle cx="20" cy="20" r="2.2" fill="#232624"/>
      <text x="20" y="12.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#ffffff" font-family="sans-serif">N</text>
    </svg>
  `};function I(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}function L(e){if(typeof e!=`string`)return null;let t=e.trim();if(!t)return null;try{let e=new URL(t);return e.protocol===`https:`?e.href:null}catch{return null}}function R(e){if(typeof e!=`string`)return null;let t=e.trim();return/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(t)?t:null}var pe=new Intl.NumberFormat(`de-DE`,{minimumFractionDigits:0,maximumFractionDigits:0}),me=new Intl.NumberFormat(`de-DE`,{minimumFractionDigits:2,maximumFractionDigits:2});function z(e){let t=Number(e);if(!Number.isFinite(t))return`—`;let n=Math.round(t*100)/100;return`${Math.abs(n-Math.round(n))>.001?me.format(n):pe.format(n)} €`}function he(e){if(typeof e!=`string`)return``;let t=e.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);return t?`${t[3]}.${t[2]}.${t[1]}`:e.trim()}function ge(e,t=null){let n=Array.from(e.querySelectorAll(`[data-lazy-bild]`));if(!n.length)return()=>{};let r=!1,i=async e=>{if(e.dataset.lazyStatus===`laedt`||e.dataset.lazyStatus===`fertig`)return;e.dataset.lazyStatus=`laedt`;let t=e.dataset.lazyBild,n=e.dataset.lazyAlt||``;if(!t)e.classList.add(`bild-fehlt`),e.dataset.lazyStatus=`fertig`;else try{let i=await fe(t);if(r)return;if(!i){e.classList.add(`bild-fehlt`),e.dataset.lazyStatus=`fertig`;return}let a=document.createElement(`img`);a.className=`lazy-img`,a.alt=n,a.decoding=`async`,a.addEventListener(`load`,()=>{r||e.classList.add(`bild-geladen`)}),a.addEventListener(`error`,()=>{r||(a.remove(),e.classList.add(`bild-fehlt`))}),a.src=i,e.appendChild(a),e.dataset.lazyStatus=`fertig`}catch{r||(e.classList.add(`bild-fehlt`),e.dataset.lazyStatus=`fertig`)}};if(typeof IntersectionObserver!=`function`){for(let e of n)i(e);return()=>{r=!0}}let a=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(a.unobserve(t.target),i(t.target))},{root:t,rootMargin:`220px 0px`});for(let e of n)a.observe(e);return()=>{r=!0,a.disconnect()}}var _e=`uz_einkauf_auswahl_v1`,ve={guenstig:`Günstig`,mittel:`Mittel`,premium:`Premium`,gemischt:`Gemischt`};function ye(){try{let e=JSON.parse(localStorage.getItem(_e)||`null`);if(e&&typeof e==`object`)return{modus:typeof e.modus==`string`?e.modus:`mittel`,einzeln:e.einzeln&&typeof e.einzeln==`object`?{...e.einzeln}:{}}}catch{}return{modus:`mittel`,einzeln:{}}}function be(e){try{localStorage.setItem(_e,JSON.stringify(e))}catch{}}function B(e){return ve[e]||e}function xe(e,t,n){return`${e}::${t}::${n?.bezeichnung||``}`}function Se(e){let t=String(e??``);return/^[=+\-@\t\r]/.test(t)&&(t=`'${t}`),/[;"\r\n]/.test(t)?`"${t.replaceAll(`"`,`""`)}"`:t}function Ce(e){let t=null,n=!1,r=!1,i=!1,a=ye(),o=a.modus===`gemischt`?`mittel`:a.modus,s=new Set,c=!1;function l(){return Array.isArray(t?.stufen)&&t.stufen.length?t.stufen:[`guenstig`,`mittel`,`premium`]}function u(e,t,n){let r=n?.optionen&&typeof n.optionen==`object`?n.optionen:{},i=l(),s=xe(e,t,n),c=a.modus===`gemischt`?a.einzeln[s]||o:a.modus;return r[c]||(c=i.find(e=>!!r[e])||Object.keys(r)[0]||``),{schluessel:s,stufe:c,option:c?r[c]:null}}function d(e,t){let n=Math.max(1,Number(e?.menge)||1),r=Number(t?.preis_eur);return Number.isFinite(r)?r*n:0}function f(){let e=Array.isArray(t?.raeume)?t.raeume:[],n=[[`Raum`,`Kategorie`,`Bezeichnung`,`Menge`,`Maße`,`Stufe`,`Produkt`,`Shop`,`Einzelpreis (EUR)`,`Gesamtpreis (EUR)`,`Link`,`Link geprüft`,`Geprüft am`]],r=0;for(let t of e){let e=t?.name||`Bereich`;(Array.isArray(t?.artikel)?t.artikel:[]).forEach((t,i)=>{let a=Math.max(1,Number(t?.menge)||1),{stufe:o,option:s}=u(e,i,t),c=Number(s?.preis_eur),l=Number.isFinite(c)?c*a:0;r+=l;let d=L(s?.link)||``,f=s?.link_ok===!1?`Link prüfen`:d?`OK`:``;n.push([e,t?.kategorie||``,t?.bezeichnung||``,String(a),t?.masse||``,B(o),s?.produkt||``,s?.shop||``,Number.isFinite(c)?c.toFixed(2).replace(`.`,`,`):``,Number.isFinite(c)?l.toFixed(2).replace(`.`,`,`):``,d,f,s?.geprueft_am||``])})}n.push([`Gesamtsumme`,``,``,``,``,B(a.modus),``,``,``,r.toFixed(2).replace(`.`,`,`),``,``,t?.stand||``]);let i=`﻿`+n.map(e=>e.map(Se).join(`;`)).join(`\r
`),o=new Blob([i],{type:`text/csv;charset=utf-8`}),s=URL.createObjectURL(o),c=document.createElement(`a`);c.href=s,c.download=`einkaufsliste_${a.modus}.csv`,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}function p(){e.innerHTML=`
      <div class="seite-zustand">
        <div class="seite-zustand-karte glass">
          <div class="spinner dunkel" aria-hidden="true"></div>
          <p class="seite-zustand-text">Einkaufsliste wird geladen …</p>
        </div>
      </div>
    `}function m(t=`Die Einkaufsliste entsteht beim Einrichten.`){e.innerHTML=`
      <div class="seite-zustand">
        <div class="seite-zustand-karte glass">
          <div class="seite-zustand-icon">${F.einkauf(26)}</div>
          <h1 class="seite-zustand-titel">Einkaufsliste</h1>
          <p class="seite-zustand-text">${I(t)}</p>
        </div>
      </div>
    `}function h(){let n=Array.isArray(t?.raeume)?t.raeume:[];if(!n.length){m();return}let r=l();if(a.modus!==`gemischt`&&!r.includes(a.modus)&&(a.modus=r.includes(`mittel`)?`mittel`:r[0],o=a.modus),!c){for(let e of n)s.add(e?.name||`Bereich`);c=!0}let i=0,p=0,g=n.map(e=>{let t=e?.name||`Bereich`,n=Array.isArray(e?.artikel)?e.artikel:[],o=s.has(t),c=0,l=n.map((e,n)=>{let i=Math.max(1,Number(e?.menge)||1),{schluessel:o,stufe:s,option:l}=u(t,n,e),f=d(e,l);c+=f,p+=1;let m=L(l?.link),h=l?.link_ok===!1,g=i>1&&Number.isFinite(Number(l?.preis_eur))?`${i} × ${z(l.preis_eur)}`:``,_=he(l?.geprueft_am),v=a.modus===`gemischt`?`
            <div class="artikel-stufen-waehler" role="radiogroup" aria-label="Preisstufe für ${I(e?.bezeichnung||`Artikel`)}">
              ${r.map(t=>{let n=!!e?.optionen?.[t],r=t===s;return`
                  <button
                    type="button"
                    class="mini-stufe-btn${r?` aktiv`:``}"
                    data-artikel-schluessel="${I(o)}"
                    data-artikel-stufe="${I(t)}"
                    role="radio"
                    aria-checked="${String(r)}"
                    ${n?``:`disabled`}
                  >${I(B(t))}</button>
                `}).join(``)}
            </div>
          `:``;return`
          <div class="einkauf-artikel">
            <div class="artikel-haupt">
              <div class="artikel-kopf">
                ${e?.kategorie?`<span class="kategorie-chip">${I(e.kategorie)}</span>`:``}
                <h3 class="artikel-titel">
                  ${I(e?.bezeichnung||`Artikel`)}
                  ${i>1?`<span class="artikel-menge">× ${i}</span>`:``}
                </h3>
              </div>
              ${e?.masse?`<div class="artikel-masse">Maße: ${I(e.masse)}</div>`:``}
              ${v}
            </div>

            <div class="artikel-produkt">
              <div class="produkt-name">${I(l?.produkt||`Keine Option hinterlegt`)}</div>
              <div class="produkt-meta">
                ${l?.shop?`<span>${I(l.shop)}</span>`:``}
                ${_?`<span class="produkt-geprueft">Stand ${I(_)}</span>`:``}
              </div>
            </div>

            <div class="artikel-preis-aktion">
              <div class="preis-block">
                <span class="preis-summe">${l?.preis_eur==null?`—`:I(z(f))}</span>
                ${g?`<span class="preis-einzel">${I(g)}</span>`:``}
              </div>
              <div class="link-block">
                ${m?`
                  <a class="link-pill${h?` warnung`:``}" href="${I(m)}" target="_blank" rel="noopener noreferrer">
                    <span>Zum Shop</span>
                    ${F.extern(14)}
                  </a>
                `:`<span class="kein-link">—</span>`}
                ${h?`
                  <span class="link-pruefen-hinweis" title="Dieser Link konnte zuletzt nicht automatisch bestätigt werden">
                    ${F.warnung(13)}
                    <span>Link prüfen</span>
                  </span>
                `:``}
              </div>
            </div>
          </div>
        `}).join(``);return i+=c,`
        <section class="einkauf-raum glass${o?` offen`:``}" data-raum-accordion="${I(t)}">
          <button type="button" class="raum-accordion-kopf" data-raum-toggle="${I(t)}" aria-expanded="${String(o)}">
            <span class="raum-accordion-links">
              <span class="raum-accordion-pfeil" aria-hidden="true">${F.pfeilUnten(18)}</span>
              <span class="raum-accordion-name">${I(t)}</span>
              <span class="raum-accordion-anzahl">${n.length} ${n.length,`Artikel`}</span>
            </span>
            <span class="raum-accordion-summe">${I(z(c))}</span>
          </button>
          <div class="raum-accordion-inhalt${o?``:` hidden`}">
            ${l}
          </div>
        </section>
      `}).join(``),_=he(t?.stand),v=t?.hinweis?`${t.hinweis}${_?` (Stand ${_})`:``}`:`Preise sind Schätzungen${_?`, Stand ${_}`:``}.`,y=[...r,`gemischt`];e.innerHTML=`
      <div class="seite-innen">
        <header class="einkauf-kopf glass">
          <div class="einkauf-kopf-oben">
            <div>
              <h1 class="seite-titel">Einkaufsliste</h1>
              <p class="einkauf-meta">${n.length} Bereiche · ${p} Artikel · Auswahl: ${I(B(a.modus))}</p>
            </div>
            <div class="gesamtsumme-box">
              <span class="gesamtsumme-label">Gesamtsumme</span>
              <span class="gesamtsumme-wert">${I(z(i))}</span>
            </div>
          </div>

          <div class="einkauf-hinweis" role="note">
            <span>${I(v)}</span>
          </div>

          <div class="einkauf-steuerung">
            <div class="segment-control einkauf-filter" role="tablist" aria-label="Preisstufe wählen">
              ${y.map(e=>{let t=a.modus===e;return`
                  <button
                    type="button"
                    class="segment-btn${t?` aktiv`:``}"
                    data-filter-modus="${I(e)}"
                    role="tab"
                    aria-selected="${String(t)}"
                  >${I(B(e))}</button>
                `}).join(``)}
            </div>

            <button type="button" class="pill-btn csv-btn" data-aktion="csv-export">
              ${F.download(16)}
              <span>Als CSV herunterladen</span>
            </button>
          </div>
        </header>

        <div class="einkauf-raeume">
          ${g}
        </div>
      </div>
    `;for(let t of e.querySelectorAll(`[data-filter-modus]`))t.addEventListener(`click`,()=>{let e=t.dataset.filterModus;e&&e!==a.modus&&(e!==`gemischt`&&(o=e),a={...a,modus:e},be(a),h())});for(let t of e.querySelectorAll(`[data-artikel-schluessel]`))t.addEventListener(`click`,()=>{let e=t.dataset.artikelSchluessel,n=t.dataset.artikelStufe;e&&n&&(a={modus:`gemischt`,einzeln:{...a.einzeln,[e]:n}},be(a),h())});for(let t of e.querySelectorAll(`[data-raum-toggle]`))t.addEventListener(`click`,()=>{let e=t.dataset.raumToggle;s.has(e)?s.delete(e):s.add(e);let n=t.closest(`[data-raum-accordion]`),r=n?.querySelector(`.raum-accordion-inhalt`),i=s.has(e);n?.classList.toggle(`offen`,i),t.setAttribute(`aria-expanded`,String(i)),r?.classList.toggle(`hidden`,!i)});e.querySelector(`[data-aktion="csv-export"]`)?.addEventListener(`click`,f)}function g(){r?p():i?m(`Die Einkaufsliste konnte gerade nicht geladen werden.`):!t||!Array.isArray(t.raeume)||!t.raeume.length?m():h()}return{async oeffnen(){if(!n&&!r){r=!0,i=!1,p();try{t=await de(`einkaufsliste.json`),n=!0}catch(e){console.error(`Fehler beim Laden der Einkaufsliste:`,e),i=!0}finally{r=!1}}g()},schliessen(){}}}var we=[`quer`,`hoch`,`mittel`,`weit`];async function Te(e){if(navigator.clipboard?.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}function Ee(e,t,n=``,r=null){let i=r?` style="--platzhalter-ton:${r};"`:``;return`
    <div class="lazy-bild-slot ${n}" data-lazy-bild="${I(e||``)}" data-lazy-alt="${I(t||``)}"${i}>
      <div class="lazy-bild-platzhalter" aria-hidden="true">
        ${F.bild(26)}
        <span>${I(t?`Vorschau`:`Bildplatzhalter`)}</span>
      </div>
    </div>
  `}function De(e,t){let n=null,r=!1,i=!1,a=!1,o=null,s=()=>{};function c(){s(),s=()=>{}}function l(){t&&(t.scrollTop=0)}function u(){c(),e.innerHTML=`
      <div class="seite-zustand">
        <div class="seite-zustand-karte glass">
          <div class="spinner dunkel" aria-hidden="true"></div>
          <p class="seite-zustand-text">Stilkonzepte werden geladen …</p>
        </div>
      </div>
    `}function d(t=`Die Stilkonzepte kommen nach dem Interview.`){c(),e.innerHTML=`
      <div class="seite-zustand">
        <div class="seite-zustand-karte glass">
          <div class="seite-zustand-icon">${F.palette(26)}</div>
          <h1 class="seite-zustand-titel">Stilkonzepte</h1>
          <p class="seite-zustand-text">${I(t)}</p>
        </div>
      </div>
    `}function f(){c();let r=Array.isArray(n?.konzepte)?n.konzepte:[];if(!r.length){d();return}let i=he(n?.stand),a=r.map(e=>{let t=Array.isArray(e.bilder)?e.bilder[0]:null,n=Array.isArray(e.farben)?e.farben:[],r=n.map(e=>R(e?.hex)).find(Boolean)||null,i=n.map(e=>{let t=R(e?.hex);return t?`<span class="stil-farbsegment" style="background:${t};" title="${I(e?.name||t)}"></span>`:``}).join(``);return`
        <article class="stil-karte glass" data-konzept-id="${I(e.id)}" tabindex="0" role="button" aria-label="${I(e.name)} öffnen">
          <div class="stil-karte-bild">
            ${Ee(t?.datei,t?.beschreibung||e.name,`format-karte`,r)}
            ${e.kosten?`<span class="stil-kosten-pill">${I(e.kosten)}</span>`:``}
          </div>
          ${i?`<div class="stil-farbleiste" aria-label="Farbpalette">${i}</div>`:``}
          <div class="stil-karte-koerper">
            <h2 class="stil-karte-name">${I(e.name)}</h2>
            ${e.untertitel?`<p class="stil-karte-untertitel">${I(e.untertitel)}</p>`:``}
            <span class="stil-karte-link">Konzept ansehen</span>
          </div>
        </article>
      `}).join(``);e.innerHTML=`
      <div class="seite-innen">
        <header class="seite-kopf">
          <div class="seite-kopf-zeile">
            <h1 class="seite-titel">Stilkonzepte</h1>
            ${i?`<span class="stand-pill">Stand ${I(i)}</span>`:``}
          </div>
          ${n?.einleitung?`<p class="seite-einleitung">${I(n.einleitung)}</p>`:``}
        </header>
        <div class="stil-grid">
          ${a}
        </div>
      </div>
    `;for(let t of e.querySelectorAll(`[data-konzept-id]`)){let e=()=>{o=t.dataset.konzeptId,p(),l()};t.addEventListener(`click`,e),t.addEventListener(`keydown`,t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),e())})}s=ge(e,t)}function p(){c();let r=(Array.isArray(n?.konzepte)?n.konzepte:[]).find(e=>String(e.id)===String(o));if(!r){o=null,f();return}let i=Array.isArray(r.bilder)?r.bilder:[],a=Array.isArray(r.farben)?r.farben:[],u=Array.isArray(r.materialien)?r.materialien:[],d=Array.isArray(r.beispielmoebel)?r.beispielmoebel:[],p=Array.isArray(r.vorteile)?r.vorteile:[],m=Array.isArray(r.nachteile)?r.nachteile:[],h=Array.isArray(r.quellen)?r.quellen:[],g=a.map(e=>R(e?.hex)).find(Boolean)||null,_=i.length?`
        <section class="stil-abschnitt">
          <h2 class="abschnitt-titel">Moodboard</h2>
          <div class="moodboard-masonry">
            ${i.map((e,t)=>{let n=we[t%we.length],i=[e?.quelle,e?.lizenz].filter(Boolean).map(I);return`
                <figure class="moodboard-eintrag glass">
                  ${Ee(e?.datei,e?.beschreibung||r.name,`format-${n}`,g)}
                  ${e?.beschreibung||i.length?`
                    <figcaption class="moodboard-caption">
                      ${e?.beschreibung?`<span class="moodboard-beschreibung">${I(e.beschreibung)}</span>`:``}
                      ${i.length?`<span class="moodboard-meta">${i.join(` · `)}</span>`:``}
                    </figcaption>
                  `:``}
                </figure>
              `}).join(``)}
          </div>
        </section>
      `:``,v=a.length?`
        <section class="stil-abschnitt">
          <div class="abschnitt-kopf">
            <h2 class="abschnitt-titel">Farbpalette</h2>
            <span class="abschnitt-hinweis">Klicken zum Kopieren</span>
          </div>
          <div class="farben-grid">
            ${a.map(e=>{let t=R(e?.hex)||`#E6E2DA`,n=(R(e?.hex)||String(e?.hex||``)).toUpperCase();return`
                <button type="button" class="farbfeld-karte glass" data-kopier-hex="${I(n)}" title="Farbcode ${I(n)} kopieren">
                  <span class="farbfeld-vorschau" style="background:${t};"></span>
                  <span class="farbfeld-info">
                    <span class="farbfeld-name">${I(e?.name||`Farbe`)}</span>
                    ${e?.rolle?`<span class="farbfeld-rolle">${I(e.rolle)}</span>`:``}
                    <span class="farbfeld-hex">
                      <span data-hex-text>${I(n)}</span>
                      <span class="farbfeld-kopier-icon" data-hex-icon>${F.kopieren(13)}</span>
                    </span>
                  </span>
                </button>
              `}).join(``)}
          </div>
        </section>
      `:``,y=u.length?`
        <section class="stil-abschnitt">
          <h2 class="abschnitt-titel">Materialien</h2>
          <div class="material-chips">
            ${u.map(e=>`<span class="material-chip">${I(e)}</span>`).join(``)}
          </div>
        </section>
      `:``,b=d.length?`
        <section class="stil-abschnitt">
          <h2 class="abschnitt-titel">Beispielmöbel</h2>
          <div class="moebel-grid">
            ${d.map(e=>{let t=L(e?.link);return`
                <article class="moebel-karte glass">
                  <div class="moebel-bild">
                    ${Ee(e?.bild,e?.name||`Beispielmöbel`,`format-moebel`,g)}
                  </div>
                  <div class="moebel-koerper">
                    <h3 class="moebel-name">${I(e?.name||`Möbelstück`)}</h3>
                    <div class="moebel-fuss">
                      <span class="moebel-preis">${e?.preis_eur==null?`—`:I(z(e.preis_eur))}</span>
                      ${t?`
                        <a class="link-pill" href="${I(t)}" target="_blank" rel="noopener noreferrer">
                          <span>Ansehen</span>
                          ${F.extern(14)}
                        </a>
                      `:``}
                    </div>
                  </div>
                </article>
              `}).join(``)}
          </div>
        </section>
      `:``,x=p.length||m.length?`
        <section class="stil-abschnitt">
          <h2 class="abschnitt-titel">Einordnung</h2>
          <div class="pro-contra-grid">
            <div class="pro-contra-karte glass pro">
              <h3 class="pro-contra-titel">Vorteile</h3>
              <ul class="pro-contra-liste">
                ${p.map(e=>`<li>${I(e)}</li>`).join(``)}
              </ul>
            </div>
            <div class="pro-contra-karte glass contra">
              <h3 class="pro-contra-titel">Nachteile</h3>
              <ul class="pro-contra-liste">
                ${m.map(e=>`<li>${I(e)}</li>`).join(``)}
              </ul>
            </div>
          </div>
        </section>
      `:``,S=[{titel:`Pflege`,wert:r.pflege},{titel:`Langlebigkeit`,wert:r.langlebigkeit},{titel:`Kosten`,wert:r.kosten}].filter(e=>e.wert),ee=S.length?`
        <section class="stil-abschnitt">
          <div class="info-kacheln-grid">
            ${S.map(e=>`
              <div class="info-kachel glass">
                <span class="info-kachel-label">${I(e.titel)}</span>
                <p class="info-kachel-wert">${I(e.wert)}</p>
              </div>
            `).join(``)}
          </div>
        </section>
      `:``,C=h.length?`
        <footer class="stil-quellen">
          <h2 class="quellen-titel">Quellen</h2>
          <ul class="quellen-liste">
            ${h.map(e=>{let t=L(e?.url),n=I(e?.titel||e?.url||`Quelle`);return t?`<li><a href="${I(t)}" target="_blank" rel="noopener noreferrer">${n} ${F.extern(12)}</a></li>`:`<li><span>${n}</span></li>`}).join(``)}
          </ul>
        </footer>
      `:``;e.innerHTML=`
      <div class="seite-innen">
        <div class="detail-navi">
          <button type="button" class="pill-btn glass" data-aktion="konzept-zurueck">
            ${F.zurueck(17)}
            <span>Alle Konzepte</span>
          </button>
        </div>

        <header class="detail-kopf glass">
          <div class="seite-kopf-zeile">
            <h1 class="seite-titel">${I(r.name)}</h1>
            ${r.kosten?`<span class="stand-pill">${I(r.kosten)}</span>`:``}
          </div>
          ${r.untertitel?`<p class="detail-untertitel">${I(r.untertitel)}</p>`:``}
          ${r.warum_passend?`<p class="detail-warum">${I(r.warum_passend)}</p>`:``}
        </header>

        ${_}
        ${v}
        ${y}
        ${b}
        ${x}
        ${ee}
        ${C}
      </div>
    `,e.querySelector(`[data-aktion="konzept-zurueck"]`)?.addEventListener(`click`,()=>{o=null,f(),l()});for(let t of e.querySelectorAll(`[data-kopier-hex]`)){let e=null;t.addEventListener(`click`,async()=>{let n=t.dataset.kopierHex;if(!n||!await Te(n))return;let r=t.querySelector(`[data-hex-text]`),i=t.querySelector(`[data-hex-icon]`);t.classList.add(`kopiert`),r&&(r.textContent=`Kopiert!`),i&&(i.innerHTML=F.haken(13)),clearTimeout(e),e=setTimeout(()=>{t.classList.remove(`kopiert`),r&&(r.textContent=n),i&&(i.innerHTML=F.kopieren(13))},1500)})}s=ge(e,t)}function m(){i?u():a?d(`Die Stilkonzepte konnten gerade nicht geladen werden.`):!n||!Array.isArray(n.konzepte)||!n.konzepte.length?d():o?p():f()}return{async oeffnen(){if(!r&&!i){i=!0,a=!1,u();try{n=await de(`konzepte.json`),r=!0}catch(e){console.error(`Fehler beim Laden der Stilkonzepte:`,e),a=!0}finally{i=!1}}m()},schliessen(){c()},hatDetailOffen(){return!!o},zurueckZurUebersicht(){return o?(o=null,f(),l(),!0):!1}}}function Oe(e){if(!e||typeof e!=`object`)return[];let t=e.raeume;return Array.isArray(t)?t:[]}function ke(){if(typeof window>`u`)return!1;let e=window.matchMedia?.(`(pointer: coarse)`)?.matches??!1,t=window.innerWidth<=820,n=`ontouchstart`in window||navigator.maxTouchPoints>0;return e||n&&t}function Ae(e,t=null){let n=e,r={gruppe:``,lightmap:``,kollision:!1,begehbar:!1},i=!1,a=!1,o=!1,s=!1;for(;n;){let e=n.userData;if(e&&typeof e==`object`&&(!i&&typeof e.gruppe==`string`&&e.gruppe&&(r.gruppe=e.gruppe,i=!0),!a&&typeof e.lightmap==`string`&&e.lightmap&&(r.lightmap=e.lightmap,a=!0),!o&&typeof e.kollision==`boolean`&&(r.kollision=e.kollision,o=!0),!s&&typeof e.begehbar==`boolean`&&(r.begehbar=e.begehbar,s=!0)),n===t)break;n=n.parent}return r}function je(e,t,n){if(!Array.isArray(n)||n.length<3)return!1;let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];if(!Array.isArray(o)||!Array.isArray(s))continue;let c=Number(o[0]),l=Number(o[1]),u=Number(s[0]),d=Number(s[1]);l>t!=d>t&&e<(u-c)*(t-l)/(d-l||1e-9)+c&&(r=!r)}return r}function Me(e,t,n){if(!Array.isArray(n))return null;for(let r of n)if(je(e,t,r?.umriss_three_xz))return r;return null}function Ne(e){if(!Array.isArray(e)||e.length===0)return null;let t=0,n=0,r=0;for(let i of e)Array.isArray(i)&&i.length>=2&&(t+=Number(i[0])||0,n+=Number(i[1])||0,r++);return r?[t/r,n/r]:null}function Pe(e){let t=Number(e);return!Number.isFinite(t)||t<=0?``:`${t.toLocaleString(`de-DE`,{minimumFractionDigits:1,maximumFractionDigits:1})} m²`}function Fe(e){return(Math.max(0,Number(e)||0)/1048576).toLocaleString(`de-DE`,{minimumFractionDigits:1,maximumFractionDigits:1})}function Ie(e){return e===`vorher`?`Vorher (leer)`:e===`nachher`?`Nachher`:String(e).split(/[_-]+/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(` `)}function Le(e){let t=document.createElement(`div`);t.className=`lade-backdrop hidden`,t.innerHTML=`
    <div class="lade-karte" role="status" aria-live="polite">
      <div class="lade-pulser">${F.haus(26)}</div>
      <h2 class="lade-titel">Ansicht wird geladen</h2>
      <p class="lade-status">Vorbereitung …</p>
      <div class="lade-balken-spur">
        <div class="lade-balken-fuellung"></div>
      </div>
      <div class="lade-meta">
        <span class="lade-bytes">0,0 von 0,0 MB</span>
        <span class="lade-prozent">0 %</span>
      </div>
    </div>
  `,e.appendChild(t);let n=t.querySelector(`.lade-titel`),r=t.querySelector(`.lade-status`),i=t.querySelector(`.lade-balken-fuellung`),a=t.querySelector(`.lade-bytes`),o=t.querySelector(`.lade-prozent`),s=null;return{zeigen(e=`Ansicht wird geladen`){clearTimeout(s),n.textContent=e,r.textContent=`Vorbereitung …`,i.style.width=`0%`,a.textContent=`0,0 von 0,0 MB`,o.textContent=`0 %`,t.classList.remove(`hidden`,`ausblenden`)},aktualisieren({geladen:e=0,gesamt:t=1,status:n=`Daten werden geladen …`}){let s=Math.min(1,Math.max(0,e/Math.max(1,t))),c=Math.round(s*100);i.style.width=`${c}%`,o.textContent=`${c} %`,t>1024?a.textContent=`${Fe(e)} von ${Fe(t)} MB`:a.textContent=``,n&&(r.textContent=n)},verbergen(){t.classList.add(`ausblenden`),clearTimeout(s),s=setTimeout(()=>{t.classList.add(`hidden`)},460)},zeigeFehler(e){r.textContent=e,r.style.color=`var(--danger)`}}}var V=Math.PI/180,H=180/Math.PI,Re=new Map;function ze(e){let t=e||`UTC`;if(Re.has(t))return Re.get(t);let n;try{n=new Intl.DateTimeFormat(`en-CA`,{timeZone:t,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`})}catch{n=new Intl.DateTimeFormat(`en-CA`,{timeZone:`UTC`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`})}return Re.set(t,n),n}function Be(e,t){let n=ze(t).formatToParts(new Date(e)),r={};for(let e of n)e.type!==`literal`&&(r[e.type]=Number(e.value));return{jahr:r.year,monat:r.month,tag:r.day,stunde:(r.hour||0)%24,minute:r.minute||0,sekunde:r.second||0}}function Ve(e,t){let n=Be(e,t);return Date.UTC(n.jahr,n.monat-1,n.tag,n.stunde,n.minute,n.sekunde)-Math.floor(e/1e3)*1e3}function He(e,t,n){let r=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e||``)),i=new Date,a=r?Number(r[1]):i.getUTCFullYear(),o=r?Number(r[2]):i.getUTCMonth()+1,s=r?Number(r[3]):i.getUTCDate(),c=Math.max(0,Math.min(1440,Number(t)||0)),l=Math.round(c*60),u=Math.floor(l/3600),d=Math.floor(l%3600/60),f=l%60,p=Date.UTC(a,o-1,s,u,d,f),m=Ve(p-Ve(p,n),n);return new Date(p-m)}function Ue(e){let t=Be(Date.now(),e);return{datumStr:`${String(t.jahr).padStart(4,`0`)}-${String(t.monat).padStart(2,`0`)}-${String(t.tag).padStart(2,`0`)}`,minuten:t.stunde*60+t.minute}}function We(e){return Ue(e).datumStr}function Ge(e){let t=Math.max(0,Math.min(1440,Math.round(Number(e)||0))),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function Ke(e){let t=((e instanceof Date?e.getTime():Number(e))/864e5+2440587.5-2451545)/36525,n=((280.46646+t*(36000.76983+3032e-7*t))%360+360)%360,r=(357.52911+t*(35999.05029-1537e-7*t))*V,i=.016708634-t*(42037e-9+1.267e-7*t),a=n+(Math.sin(r)*(1.914602-t*(.004817+14e-6*t))+Math.sin(2*r)*(.019993-101e-6*t)+Math.sin(3*r)*289e-6),o=125.04-1934.136*t,s=a-.00569-.00478*Math.sin(o*V),c=(23+(26+(21.448-t*(46.815+t*(59e-5-t*.001813)))/60)/60+.00256*Math.cos(o*V))*V,l=Math.sin(c)*Math.sin(s*V),u=Math.asin(Math.max(-1,Math.min(1,l))),d=Math.tan(c/2),f=d*d,p=n*V;return{dec:u,zeitgleichung:4*H*(f*Math.sin(2*p)-2*i*Math.sin(r)+4*i*f*Math.sin(r)*Math.cos(2*p)-.5*f*f*Math.sin(4*p)-1.25*i*i*Math.sin(2*r))}}function qe(e,t,n){let r=e instanceof Date?e:new Date(e),{dec:i,zeitgleichung:a}=Ke(r),o=(((r.getUTCHours()*60+r.getUTCMinutes()+r.getUTCSeconds()/60+r.getUTCMilliseconds()/6e4+a+4*n)%1440+1440)%1440/4-180)*V,s=t*V,c=Math.sin(s),l=Math.cos(s),u=Math.sin(i),d=Math.cos(i),f=Math.cos(o),p=Math.sin(o),m=Math.max(-1,Math.min(1,c*u+l*d*f)),h=90-Math.acos(m)*H,g=l*u-c*d*f,_=-d*p;return{azimutGrad:(Math.atan2(_,g)*H+360)%360,hoeheGrad:h}}function Je(e,t,n,r){let i=He(e,720,r),a=t*V,o=Math.cos(90.833*V);function s(e){let t=i,s=null;for(let r=0;r<2;r++){let{dec:r,zeitgleichung:c}=Ke(t),l=(o-Math.sin(a)*Math.sin(r))/(Math.cos(a)*Math.cos(r));if(!Number.isFinite(l)||l>1||l<-1)return null;let u=Math.acos(l)*H,d=720-4*n-c+(e?-4*u:4*u);s=Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())+d*6e4,t=new Date(s)}let c=Be(s,r);return Ge(c.stunde*60+c.minute)}return{aufgang:s(!0),untergang:s(!1)}}function Ye(e,t,n=null){let r=Array.isArray(n?.nord)?n.nord:[0,0,1],i=Array.isArray(n?.ost)?n.ost:[-1,0,0],a=Math.hypot(Number(r[0])||0,Number(r[1])||0,Number(r[2])||0)||1,o=Math.hypot(Number(i[0])||0,Number(i[1])||0,Number(i[2])||0)||1,s=(Number(r[0])||0)/a,c=(Number(r[1])||0)/a,l=(Number(r[2])||0)/a,u=(Number(i[0])||0)/o,d=(Number(i[1])||0)/o,f=(Number(i[2])||0)/o,p=e*V,m=t*V,h=Math.cos(m),g=Math.sin(m),_=Math.cos(p),v=Math.sin(p),y=h*(_*s+v*u),b=h*(_*c+v*d)+g,x=h*(_*l+v*f),S=Math.hypot(y,b,x)||1;return[y/S,b/S,x/S]}function Xe(e,t){let n=document.createElement(`div`);n.className=`joystick-zone hidden`,n.setAttribute(`aria-label`,`Bewegungssteuerung`);let r=document.createElement(`div`);r.className=`joystick-knopf`,n.appendChild(r),e.appendChild(n);let i=null,a=0,o=0;function s(e,n){let i=e-a,s=n-o,c=Math.hypot(i,s);if(c>36){let e=36/c;i*=e,s*=e}r.style.transform=`translate3d(${i}px, ${s}px, 0)`,t(i/36,-s/36)}function c(){i=null,r.style.transform=`translate3d(0, 0, 0)`,t(0,0)}n.addEventListener(`pointerdown`,e=>{if(i!==null)return;e.preventDefault(),e.stopPropagation(),i=e.pointerId,n.setPointerCapture?.(e.pointerId);let t=n.getBoundingClientRect();a=t.left+t.width/2,o=t.top+t.height/2,s(e.clientX,e.clientY)}),n.addEventListener(`pointermove`,e=>{e.pointerId===i&&(e.preventDefault(),e.stopPropagation(),s(e.clientX,e.clientY))});let l=e=>{e.pointerId===i&&(e.preventDefault(),e.stopPropagation(),c())};return n.addEventListener(`pointerup`,l),n.addEventListener(`pointercancel`,l),{setzeSichtbar(e){n.classList.toggle(`hidden`,!e),e||c()},entfernen(){c(),n.remove()}}}function Ze(e,t){let n=ke(),r=`3d`,i=`aussen`,a=!1,o=!0,s=null,c=null,l={},u={gruppen:{},puppenhaus:!1},d={datumStr:``,uhrzeitMin:900,tageslaufAktiv:!1,lichtModus:`realistisch`,helligkeitBlenden:0,hatHausOffen:!0,aufgang:null,untergang:null},f=[],p=[],m=``;e.innerHTML=`
    <main class="seiten-ansicht hidden" data-element="seiten-ansicht" aria-live="polite">
      <div class="seiten-inhalt" data-element="seiten-inhalt"></div>
    </main>

    <header class="hud-oben">
      <div class="hud-oben-links">
        <button type="button" class="icon-btn glass desktop-nur" data-aktion="panel-toggle" title="Seitenleiste ein-/ausblenden" aria-label="Seitenleiste umschalten">
          ${F.menue(19)}
        </button>
        <nav class="segment-control glass ansicht-nav desktop-nur" data-element="ansicht-nav" role="tablist" aria-label="Bereiche">
          <button type="button" class="segment-btn aktiv" data-ansicht-ziel="3d" role="tab" aria-selected="true">
            ${F.wuerfel(15)}<span>3D</span>
          </button>
          <button type="button" class="segment-btn" data-ansicht-ziel="stil" role="tab" aria-selected="false">
            ${F.palette(15)}<span>Stil</span>
          </button>
          <button type="button" class="segment-btn" data-ansicht-ziel="einkauf" role="tab" aria-selected="false">
            ${F.einkauf(15)}<span>Einkauf</span>
          </button>
        </nav>
        <div class="segment-control glass" data-element="varianten" role="tablist" aria-label="Varianten"></div>
      </div>

      <div class="hud-oben-mitte">
        <div class="raum-anzeige glass hidden" data-element="raum-anzeige" aria-live="polite">
          <span class="raum-anzeige-punkt"></span>
          <span data-element="raum-anzeige-name"></span>
          <span class="raum-anzeige-flaeche" data-element="raum-anzeige-flaeche"></span>
        </div>
        <div class="ego-hinweis hidden" data-element="ego-hinweis">
          Klicken zum Umsehen · Esc zum Beenden
        </div>
      </div>

      <div class="hud-oben-rechts">
        <div class="segment-control glass mobil-nur mobil-seiten-nav" role="navigation" aria-label="Seiten">
          <button type="button" class="segment-btn" data-ansicht-ziel="stil">
            ${F.palette(15)}<span>Stil</span>
          </button>
          <button type="button" class="segment-btn" data-ansicht-ziel="einkauf">
            ${F.einkauf(15)}<span>Einkauf</span>
          </button>
        </div>
        <button type="button" class="pill-btn akzent glass hidden" data-aktion="zurueck-aussen">
          ${F.zurueck(17)}
          <span>Zurück zur Außenansicht</span>
        </button>
        <button type="button" class="icon-btn glass desktop-nur" data-aktion="vollbild" title="Vollbild" aria-label="Vollbild umschalten">
          ${F.vollbild(19)}
        </button>
        <button type="button" class="icon-btn glass desktop-nur" data-aktion="hilfe" title="Hilfe & Tastenkürzel" aria-label="Hilfe öffnen">
          ${F.hilfe(19)}
        </button>
        <button type="button" class="icon-btn glass desktop-nur" data-aktion="einstellungen" title="Einstellungen" aria-label="Einstellungen öffnen">
          ${F.einstellungen(19)}
        </button>
      </div>
    </header>

    <div class="fadenkreuz hidden" data-element="fadenkreuz"></div>

    <aside class="seitenpanel glass" data-element="seitenpanel" aria-label="Steuerung">
      <section class="panel-abschnitt">
        <h2 class="panel-ueberschrift">Ansicht</h2>
        <div class="modus-schalter">
          <button type="button" class="modus-btn aktiv" data-aktion="modus-aussen">
            ${F.aussen(17)}<span>Außen</span>
          </button>
          <button type="button" class="modus-btn" data-aktion="modus-ego">
            ${F.gehen(17)}<span>Begehen</span>
          </button>
        </div>
      </section>

      <section class="panel-abschnitt" data-element="desktop-ebenen-abschnitt">
        <h2 class="panel-ueberschrift">Ebenen</h2>
        <div class="ebenen-liste" data-element="desktop-ebenen"></div>
        <button type="button" class="puppenhaus-btn" data-aktion="puppenhaus">
          ${F.puppenhaus(17)}<span>Puppenhaus</span>
        </button>
      </section>

      <section class="panel-abschnitt" data-element="desktop-licht-abschnitt">
        <h2 class="panel-ueberschrift">
          <span>Licht &amp; Zeit</span>
          <span class="licht-zeit-anzeige" data-licht-zeit>15:00</span>
        </h2>
        <div data-element="desktop-licht"></div>
      </section>

      <section class="panel-abschnitt dehnbar">
        <h2 class="panel-ueberschrift">
          <span>Bereiche</span>
          <span data-element="zimmer-anzahl"></span>
        </h2>
        <div class="raum-liste" data-element="desktop-zimmer"></div>
      </section>
    </aside>

    <button type="button" class="kompass glass" data-aktion="kompass" title="Nach Norden ausrichten" aria-label="Kompass: Nach Norden ausrichten">
      <div class="kompass-rose" data-element="kompass-rose">${F.kompassNadel()}</div>
    </button>

    <nav class="mobil-leiste glass" aria-label="Navigation">
      <button type="button" class="mobil-tab mobil-3d-tab aktiv" data-aktion="mobil-modus">
        <span data-element="mobil-modus-icon">${F.gehen(19)}</span>
        <span data-element="mobil-modus-label">Begehen</span>
      </button>
      <button type="button" class="mobil-tab mobil-3d-tab" data-aktion="sheet-ebenen">
        ${F.ebenen(19)}<span>Ebenen</span>
      </button>
      <button type="button" class="mobil-tab mobil-3d-tab" data-aktion="sheet-licht">
        ${F.sonne(19)}<span>Licht</span>
      </button>
      <button type="button" class="mobil-tab mobil-3d-tab" data-aktion="sheet-zimmer">
        ${F.zimmer(19)}<span>Bereiche</span>
      </button>
      <button type="button" class="mobil-tab mobil-3d-tab" data-aktion="puppenhaus">
        ${F.puppenhaus(19)}<span>Schnitt</span>
      </button>
      <button type="button" class="mobil-tab mobil-seite-tab" data-ansicht-ziel="3d">
        ${F.wuerfel(19)}<span>3D</span>
      </button>
      <button type="button" class="mobil-tab mobil-seite-tab" data-ansicht-ziel="stil">
        ${F.palette(19)}<span>Stil</span>
      </button>
      <button type="button" class="mobil-tab mobil-seite-tab" data-ansicht-ziel="einkauf">
        ${F.einkauf(19)}<span>Einkauf</span>
      </button>
      <button type="button" class="mobil-tab" data-aktion="sheet-mehr">
        ${F.einstellungen(19)}<span>Mehr</span>
      </button>
    </nav>

    <div class="bottom-sheet-backdrop hidden" data-element="sheet-backdrop"></div>
    <section class="bottom-sheet geschlossen" data-element="bottom-sheet" aria-hidden="true">
      <div class="sheet-griff"></div>
      <div class="sheet-kopf">
        <h2 class="sheet-titel" data-element="sheet-titel"></h2>
        <button type="button" class="icon-btn" data-aktion="sheet-schliessen" aria-label="Schließen">
          ${F.schliessen(19)}
        </button>
      </div>
      <div class="sheet-inhalt" data-element="sheet-inhalt"></div>
    </section>

    <div class="modal-backdrop hidden" data-element="modal-backdrop">
      <div class="modal-karte" role="dialog" aria-modal="true" data-element="modal-karte"></div>
    </div>
  `;let h={seitenAnsicht:e.querySelector(`[data-element="seiten-ansicht"]`),seitenInhalt:e.querySelector(`[data-element="seiten-inhalt"]`),varianten:e.querySelector(`[data-element="varianten"]`),raumAnzeige:e.querySelector(`[data-element="raum-anzeige"]`),raumAnzeigeName:e.querySelector(`[data-element="raum-anzeige-name"]`),raumAnzeigeFlaeche:e.querySelector(`[data-element="raum-anzeige-flaeche"]`),egoHinweis:e.querySelector(`[data-element="ego-hinweis"]`),fadenkreuz:e.querySelector(`[data-element="fadenkreuz"]`),zurueckBtn:e.querySelector(`[data-aktion="zurueck-aussen"]`),vollbildBtn:e.querySelector(`[data-aktion="vollbild"]`),seitenpanel:e.querySelector(`[data-element="seitenpanel"]`),modusAussenBtn:e.querySelector(`[data-aktion="modus-aussen"]`),modusEgoBtn:e.querySelector(`[data-aktion="modus-ego"]`),desktopEbenenAbschnitt:e.querySelector(`[data-element="desktop-ebenen-abschnitt"]`),desktopEbenen:e.querySelector(`[data-element="desktop-ebenen"]`),desktopLicht:e.querySelector(`[data-element="desktop-licht"]`),desktopZimmer:e.querySelector(`[data-element="desktop-zimmer"]`),zimmerAnzahl:e.querySelector(`[data-element="zimmer-anzahl"]`),kompassRose:e.querySelector(`[data-element="kompass-rose"]`),mobilModusBtn:e.querySelector(`[data-aktion="mobil-modus"]`),mobilModusIcon:e.querySelector(`[data-element="mobil-modus-icon"]`),mobilModusLabel:e.querySelector(`[data-element="mobil-modus-label"]`),sheetBackdrop:e.querySelector(`[data-element="sheet-backdrop"]`),bottomSheet:e.querySelector(`[data-element="bottom-sheet"]`),sheetTitel:e.querySelector(`[data-element="sheet-titel"]`),sheetInhalt:e.querySelector(`[data-element="sheet-inhalt"]`),modalBackdrop:e.querySelector(`[data-element="modal-backdrop"]`),modalKarte:e.querySelector(`[data-element="modal-karte"]`)},g=Xe(e,(e,n)=>{t.onJoystick?.(e,n)});function _(){h.varianten.innerHTML=``;for(let e of p){let n=document.createElement(`button`);n.type=`button`,n.className=`segment-btn${e===m?` aktiv`:``}`,n.setAttribute(`role`,`tab`),n.setAttribute(`aria-selected`,String(e===m)),n.textContent=Ie(e),n.addEventListener(`click`,()=>{e!==m&&t.onVarianteWaehlen?.(e)}),h.varianten.appendChild(n)}if(p.length<=1){let e=document.createElement(`button`);e.type=`button`,e.className=`segment-btn`,e.disabled=!0,e.title=`Eingerichtete Variante kommt bald`,e.innerHTML=`<span>Eingerichtet</span><span class="segment-badge">kommt bald</span>`,h.varianten.appendChild(e)}}function v(e){e.innerHTML=``;let n=Object.entries(l||{});if(!n.length)e.innerHTML=`<div class="leer-hinweis">Keine umschaltbaren Ebenen</div>`;else for(let[r,i]of n){let n=u.gruppen[r]!==!1,a=document.createElement(`button`);a.type=`button`,a.className=`ebene-zeile`,a.setAttribute(`aria-pressed`,String(n)),a.innerHTML=`<span>${Qe(i)}</span><span class="schalter-spur" aria-hidden="true"></span>`,a.addEventListener(`click`,()=>{let e=u.gruppen[r]!==!1;t.onGruppeSchalten?.(r,!e)}),e.appendChild(a)}}function y(e,n=!1){if(e.innerHTML=``,!f.length)e.innerHTML=`<div class="leer-hinweis">Keine Bereiche hinterlegt</div>`;else for(let r of f){let i=r?.name||r?.kuerzel||`Bereich`,a=Pe(r?.flaeche_m2),o=document.createElement(`button`);o.type=`button`,o.className=`raum-eintrag${i===c?` aktiv`:``}`,o.innerHTML=`
        <span class="raum-eintrag-name">${Qe(i)}</span>
        <span class="raum-eintrag-flaeche">${Qe(a)}</span>
      `,o.addEventListener(`click`,()=>{t.onRaumWaehlen?.(r),n&&D()}),e.appendChild(o)}}function b(){let t=Object.keys(l||{}).length>0;h.desktopEbenenAbschnitt.classList.toggle(`hidden`,!t),v(h.desktopEbenen);let n=e.querySelectorAll(`[data-aktion="puppenhaus"]`);for(let e of n)e.classList.toggle(`aktiv`,!!u.puppenhaus);s===`ebenen`&&T(`ebenen`)}function x(){h.zimmerAnzahl.textContent=f.length?String(f.length):``,y(h.desktopZimmer,!1),s===`zimmer`&&T(`zimmer`)}function S(e,n=!1){e.innerHTML=`
      <div class="licht-steuerung">
        ${n?`
          <div class="licht-zeit-kopf">
            <span>Uhrzeit</span>
            <span class="licht-zeit-anzeige" data-licht-zeit>15:00</span>
          </div>
        `:``}
        <input
          type="range"
          class="zeit-regler"
          min="0"
          max="1440"
          step="5"
          value="900"
          aria-label="Uhrzeit"
          data-licht-regler
        >
        <div class="sonnen-info" data-licht-sonnenzeiten>Aufgang — · Untergang —</div>
        <div class="licht-zeile">
          <input type="date" class="datum-eingabe" aria-label="Datum" data-licht-datum>
          <button type="button" class="licht-btn" data-licht-jetzt>Jetzt</button>
          <button
            type="button"
            class="licht-btn licht-play-btn"
            data-licht-play
            aria-label="Tagesverlauf abspielen"
            title="Tagesverlauf abspielen / pausieren"
          >${F.abspielen(15)}</button>
        </div>
        <div class="licht-modus-zeile">
          <span class="licht-label">Licht</span>
          <div class="licht-segment" role="radiogroup" aria-label="Lichtmodus">
            <button type="button" class="licht-segment-btn aktiv" data-licht-modus="realistisch" role="radio" aria-checked="true">Realistisch</button>
            <button type="button" class="licht-segment-btn" data-licht-modus="hell" role="radio" aria-checked="false">Hell</button>
          </div>
        </div>
        <div class="licht-helligkeit">
          <div class="licht-zeit-kopf">
            <span>Helligkeit</span>
            <span class="licht-zeit-anzeige" data-licht-helligkeit-wert>0,0 EV</span>
          </div>
          <input
            type="range"
            class="zeit-regler"
            min="-2"
            max="2"
            step="0.1"
            value="0"
            aria-label="Helligkeit in Blenden"
            data-licht-helligkeit
          >
        </div>
      </div>
    `;let r=e.querySelector(`[data-licht-regler]`),i=e.querySelector(`[data-licht-datum]`),a=e.querySelector(`[data-licht-jetzt]`),o=e.querySelector(`[data-licht-play]`),s=e.querySelectorAll(`[data-licht-modus]`),c=e.querySelector(`[data-licht-helligkeit]`);r.addEventListener(`input`,e=>{t.onUhrzeitChange?.(Number(e.target.value),!1)}),r.addEventListener(`change`,e=>{t.onUhrzeitChange?.(Number(e.target.value),!0)}),i.addEventListener(`change`,e=>{e.target.value&&t.onDatumChange?.(e.target.value)}),a.addEventListener(`click`,()=>t.onJetztKlick?.()),o.addEventListener(`click`,()=>t.onTageslaufToggle?.());for(let e of s)e.addEventListener(`click`,()=>{t.onLichtModusChange?.(e.dataset.lichtModus)});c.addEventListener(`input`,e=>{t.onHelligkeitChange?.(Number(e.target.value))})}function ee(e){let t=Math.round((Number(e)||0)*10)/10;return Math.abs(t)<.05?`0,0 EV`:`${t>0?`+`:`−`}${Math.abs(t).toFixed(1).replace(`.`,`,`)} EV`}function C(){let t=d,n=Ge(t.uhrzeitMin),r=String(Math.round(Math.max(0,Math.min(1440,t.uhrzeitMin))/5)*5),i=`Aufgang ${t.aufgang||`—`} · Untergang ${t.untergang||`—`}`,a=t.lichtModus===`hell`?`hell`:`realistisch`,o=String(Math.round((Number(t.helligkeitBlenden)||0)*10)/10),s=ee(t.helligkeitBlenden);for(let t of e.querySelectorAll(`[data-licht-zeit]`))t.textContent=n;for(let t of e.querySelectorAll(`[data-licht-regler]`))t.value!==r&&(t.value=r);for(let t of e.querySelectorAll(`[data-licht-sonnenzeiten]`))t.textContent=i;for(let n of e.querySelectorAll(`[data-licht-datum]`))t.datumStr&&n.value!==t.datumStr&&(n.value=t.datumStr);for(let n of e.querySelectorAll(`[data-licht-play]`)){let e=!!t.tageslaufAktiv;n.classList.toggle(`aktiv`,e),n.setAttribute(`aria-pressed`,String(e)),n.setAttribute(`aria-label`,e?`Tagesverlauf pausieren`:`Tagesverlauf abspielen`),n.innerHTML=e?F.pause(15):F.abspielen(15)}for(let t of e.querySelectorAll(`[data-licht-modus]`)){let e=t.dataset.lichtModus===a;t.classList.toggle(`aktiv`,e),t.setAttribute(`aria-checked`,String(e))}for(let t of e.querySelectorAll(`[data-licht-helligkeit]`))t.value!==o&&(t.value=o);for(let t of e.querySelectorAll(`[data-licht-helligkeit-wert]`))t.textContent=s}S(h.desktopLicht,!1),C();function w(){let e=i===`ego`;h.modusAussenBtn.classList.toggle(`aktiv`,!e),h.modusEgoBtn.classList.toggle(`aktiv`,e),h.zurueckBtn.classList.toggle(`hidden`,!e),h.egoHinweis.classList.toggle(`hidden`,!e||n||a),h.fadenkreuz.classList.toggle(`hidden`,!e||!a),g.setzeSichtbar(e&&n),e||h.raumAnzeige.classList.add(`hidden`),h.mobilModusBtn.classList.toggle(`aktiv`,e),h.mobilModusIcon.innerHTML=e?F.aussen(19):F.gehen(19),h.mobilModusLabel.textContent=e?`Außen`:`Begehen`}function T(e){if(h.sheetInhalt.innerHTML=``,e===`ebenen`){h.sheetTitel.textContent=`Ebenen ein-/ausblenden`;let e=document.createElement(`div`);e.className=`ebenen-liste`,v(e),h.sheetInhalt.appendChild(e);let n=document.createElement(`button`);n.type=`button`,n.className=`puppenhaus-btn${u.puppenhaus?` aktiv`:``}`,n.innerHTML=`${F.puppenhaus(17)}<span>Puppenhaus-Ansicht</span>`,n.addEventListener(`click`,()=>{t.onPuppenhaus?.(),D()}),h.sheetInhalt.appendChild(n)}else if(e===`licht`){h.sheetTitel.textContent=`Licht & Zeit`;let e=document.createElement(`div`);S(e,!0),h.sheetInhalt.appendChild(e),C()}else if(e===`zimmer`){h.sheetTitel.textContent=`Bereiche begehen`;let e=document.createElement(`div`);e.className=`raum-liste`,y(e,!0),h.sheetInhalt.appendChild(e)}else if(e===`mehr`){h.sheetTitel.textContent=`Menü & Optionen`,h.sheetInhalt.innerHTML=`
        <div class="ebenen-liste" style="gap: 8px;">
          <div class="sheet-ansichten-grid">
            <button type="button" class="puppenhaus-btn${r===`3d`?` aktiv`:``}" style="margin-top:0;" data-sheet-ansicht="3d">
              ${F.wuerfel(17)}<span>3D</span>
            </button>
            <button type="button" class="puppenhaus-btn${r===`stil`?` aktiv`:``}" style="margin-top:0;" data-sheet-ansicht="stil">
              ${F.palette(17)}<span>Stil</span>
            </button>
            <button type="button" class="puppenhaus-btn${r===`einkauf`?` aktiv`:``}" style="margin-top:0;" data-sheet-ansicht="einkauf">
              ${F.einkauf(17)}<span>Einkauf</span>
            </button>
          </div>
          <button type="button" class="puppenhaus-btn" style="margin-top:4px;" data-sheet-aktion="hilfe">
            ${F.hilfe(18)}<span>Bedienung & Hilfe</span>
          </button>
          <button type="button" class="puppenhaus-btn" style="margin-top:0;" data-sheet-aktion="vollbild">
            ${F.vollbild(18)}<span>Vollbild umschalten</span>
          </button>
          <p class="einstellung-info" style="margin: 8px 2px 4px;">
            Qualitätsstufe: Automatisch (${n?`Mobil · optimiert`:`Desktop · hoch`})
          </p>
          <button type="button" class="gefahr-btn" data-sheet-aktion="abmelden">
            ${F.abmelden(18)}<span>Abmelden</span>
          </button>
        </div>
      `;for(let e of h.sheetInhalt.querySelectorAll(`[data-sheet-ansicht]`))e.addEventListener(`click`,()=>{let t=e.dataset.sheetAnsicht;D(),t&&M(t)});h.sheetInhalt.querySelector(`[data-sheet-aktion="hilfe"]`)?.addEventListener(`click`,()=>{D(),k()}),h.sheetInhalt.querySelector(`[data-sheet-aktion="vollbild"]`)?.addEventListener(`click`,()=>{D(),A()}),h.sheetInhalt.querySelector(`[data-sheet-aktion="abmelden"]`)?.addEventListener(`click`,()=>{t.onAbmelden?.()})}}function E(e){s===e?D():(s=e,T(e),h.sheetBackdrop.classList.remove(`hidden`),h.bottomSheet.classList.remove(`geschlossen`),h.bottomSheet.setAttribute(`aria-hidden`,`false`))}function D(){s=null,h.sheetBackdrop.classList.add(`hidden`),h.bottomSheet.classList.add(`geschlossen`),h.bottomSheet.setAttribute(`aria-hidden`,`true`)}function O(){h.modalBackdrop.classList.add(`hidden`),h.modalKarte.innerHTML=``}function k(){h.modalKarte.innerHTML=`
      <div class="modal-kopf">
        <h2 class="modal-titel">Steuerung & Hilfe</h2>
        <button type="button" class="icon-btn" data-modal-schliessen aria-label="Schließen">${F.schliessen(19)}</button>
      </div>
      <div class="hilfe-liste">
        <div class="hilfe-zeile"><span>Außenansicht drehen</span><span class="taste">Linke Maus / 1 Finger</span></div>
        <div class="hilfe-zeile"><span>Zoomen & Verschieben</span><span class="taste">Mausrad / 2 Finger</span></div>
        <div class="hilfe-zeile"><span>Begehen: Laufen</span><span class="taste">WASD / Pfeiltasten / Joystick</span></div>
        <div class="hilfe-zeile"><span>Begehen: Schneller laufen</span><span class="taste">Umschalt (Shift)</span></div>
        <div class="hilfe-zeile"><span>Begehen: Umsehen</span><span class="taste">Klick + Maus / Wischen</span></div>
        <div class="hilfe-zeile"><span>Mauszeiger freigeben</span><span class="taste">Esc</span></div>
        <div class="hilfe-zeile"><span>Puppenhaus-Ansicht</span><span class="taste">P</span></div>
        <div class="hilfe-zeile"><span>Vollbild umschalten</span><span class="taste">F</span></div>
      </div>
    `,h.modalKarte.querySelector(`[data-modal-schliessen]`)?.addEventListener(`click`,O),h.modalBackdrop.classList.remove(`hidden`)}function te(){h.modalKarte.innerHTML=`
      <div class="modal-kopf">
        <h2 class="modal-titel">Einstellungen</h2>
        <button type="button" class="icon-btn" data-modal-schliessen aria-label="Schließen">${F.schliessen(19)}</button>
      </div>
      <p class="einstellung-info">
        Darstellungsqualität wird automatisch an das Gerät angepasst
        (<strong>${n?`Mobil · optimiert`:`Desktop · hoch`}</strong>).
      </p>
      <p class="einstellung-info">
        Wenn du dich abmeldest, wird der lokal gespeicherte Zugangsschlüssel entfernt und die Seite neu geladen.
      </p>
      <button type="button" class="gefahr-btn" data-modal-abmelden>
        ${F.abmelden(18)}<span>Abmelden</span>
      </button>
    `,h.modalKarte.querySelector(`[data-modal-schliessen]`)?.addEventListener(`click`,O),h.modalKarte.querySelector(`[data-modal-abmelden]`)?.addEventListener(`click`,()=>{t.onAbmelden?.()}),h.modalBackdrop.classList.remove(`hidden`)}function A(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}function j(){let e=!!document.fullscreenElement;h.vollbildBtn.innerHTML=e?F.vollbildAus(19):F.vollbild(19)}function ne(){let t=r!==`3d`;e.classList.toggle(`ansicht-seite`,t),h.seitenAnsicht.classList.toggle(`hidden`,!t);for(let t of e.querySelectorAll(`[data-ansicht-ziel]`)){let e=t.dataset.ansichtZiel===r;t.classList.toggle(`aktiv`,e),t.getAttribute(`role`)===`tab`?t.setAttribute(`aria-selected`,String(e)):t.setAttribute(`aria-current`,e?`page`:`false`)}t?g.setzeSichtbar(!1):w()}function M(e){if(![`3d`,`stil`,`einkauf`].includes(e))return;D();let n=e!==r;r=e,n&&(h.seitenAnsicht.scrollTop=0),ne(),t.onAnsichtChange?.(r,{erneutGeklickt:!n})}for(let t of e.querySelectorAll(`[data-ansicht-ziel]`))t.addEventListener(`click`,()=>{M(t.dataset.ansichtZiel)});return e.querySelector(`[data-aktion="panel-toggle"]`)?.addEventListener(`click`,()=>{o=!o,h.seitenpanel.classList.toggle(`eingeklappt`,!o)}),h.modusAussenBtn.addEventListener(`click`,()=>t.onZurueckAussen?.()),h.modusEgoBtn.addEventListener(`click`,()=>t.onStarteEgo?.()),h.zurueckBtn.addEventListener(`click`,()=>t.onZurueckAussen?.()),h.vollbildBtn.addEventListener(`click`,A),e.querySelector(`[data-aktion="hilfe"]`)?.addEventListener(`click`,k),e.querySelector(`[data-aktion="einstellungen"]`)?.addEventListener(`click`,te),e.querySelector(`[data-aktion="kompass"]`)?.addEventListener(`click`,()=>t.onKompassKlick?.()),e.querySelectorAll(`[data-aktion="puppenhaus"]`).forEach(e=>{e.addEventListener(`click`,()=>t.onPuppenhaus?.())}),h.mobilModusBtn.addEventListener(`click`,()=>{D(),i===`ego`?t.onZurueckAussen?.():t.onStarteEgo?.()}),e.querySelector(`[data-aktion="sheet-ebenen"]`)?.addEventListener(`click`,()=>E(`ebenen`)),e.querySelector(`[data-aktion="sheet-licht"]`)?.addEventListener(`click`,()=>E(`licht`)),e.querySelector(`[data-aktion="sheet-zimmer"]`)?.addEventListener(`click`,()=>E(`zimmer`)),e.querySelector(`[data-aktion="sheet-mehr"]`)?.addEventListener(`click`,()=>E(`mehr`)),e.querySelector(`[data-aktion="sheet-schliessen"]`)?.addEventListener(`click`,D),h.sheetBackdrop.addEventListener(`click`,D),h.modalBackdrop.addEventListener(`click`,e=>{e.target===h.modalBackdrop&&O()}),document.addEventListener(`fullscreenchange`,j),window.addEventListener(`keydown`,e=>{if(!(e.target&&[`INPUT`,`TEXTAREA`].includes(e.target.tagName))){if(e.key===`Escape`){if(!h.modalBackdrop.classList.contains(`hidden`)){O();return}if(r!==`3d`){t.onSeiteEscape?.();return}}a||(e.code===`KeyP`&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&r===`3d`?t.onPuppenhaus?.():e.code===`KeyF`&&!e.ctrlKey&&!e.metaKey&&!e.altKey?A():e.key!==`?`&&e.code!==`KeyH`||e.ctrlKey||e.metaKey||(h.modalBackdrop.classList.contains(`hidden`)?k():O()))}}),{holeSeitenContainer(){return{inhalt:h.seitenInhalt,scrollRoot:h.seitenAnsicht}},setzeAnsicht(e){M(e)},setzeDaten(e,t,n,r){p=e||[],m=t||``,l=n?.gruppen_umschaltbar||{},u=r||{gruppen:{},puppenhaus:!1},f=Oe(n),_(),b(),x(),w()},setzeGruppenZustand(e){u=e||{gruppen:{},puppenhaus:!1},b()},setzeLichtZustand(e){e&&(d={...d,...e},C())},setzeModus(e){i=e,i!==`ego`&&(c=null,a=!1),w(),x()},setzePointerLock(e){a=!!e,w()},setzeAktuellenRaum(e){if(c=e?.name||null,i===`ego`&&e?.name){h.raumAnzeigeName.textContent=e.name;let t=Pe(e.flaeche_m2);h.raumAnzeigeFlaeche.textContent=t?`· ${t}`:``,h.raumAnzeige.classList.remove(`hidden`)}else h.raumAnzeige.classList.add(`hidden`);x()},setzeKompassWinkel(e){h.kompassRose.style.transform=`rotate(${e.toFixed(1)}deg)`}}}function Qe(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function $e(e,t){let n=document.createElement(`div`);n.className=`zugang-backdrop`,n.innerHTML=`
    <div class="zugang-karte" role="dialog" aria-labelledby="zugang-titel">
      <div class="zugang-marke">${F.haus(24)}</div>
      <h1 id="zugang-titel" class="zugang-titel">Geschützte 3D-Ansicht</h1>
      <p class="zugang-untertitel">Bitte Passwort eingeben, um das Modell zu öffnen.</p>
      <form class="zugang-form" novalidate>
        <div class="feld-gruppe">
          <label class="feld-label" for="zugang-passwort">Passwort</label>
          <div class="passwort-zeile">
            <input
              id="zugang-passwort"
              class="feld-eingabe"
              type="password"
              autocomplete="current-password"
              placeholder="Passwort eingeben"
              required
            >
            <button type="button" class="passwort-toggle" aria-label="Passwort anzeigen">
              ${F.auge(18)}
            </button>
          </div>
        </div>
        <label class="checkbox-zeile">
          <input id="zugang-merken" type="checkbox" checked>
          <span>Auf diesem Gerät merken</span>
        </label>
        <p class="fehler-hinweis" role="alert" aria-live="polite"></p>
        <button type="submit" class="primaer-btn">
          <span class="btn-text">Öffnen</span>
        </button>
      </form>
    </div>
  `,e.appendChild(n);let r=n.querySelector(`.zugang-karte`),i=n.querySelector(`.zugang-form`),a=n.querySelector(`#zugang-passwort`),o=n.querySelector(`#zugang-merken`),s=n.querySelector(`.passwort-toggle`),c=n.querySelector(`.fehler-hinweis`),l=n.querySelector(`.primaer-btn`),u=!1,d=!1;s.addEventListener(`click`,()=>{u=!u,a.type=u?`text`:`password`,s.innerHTML=u?F.augeZu(18):F.auge(18),s.setAttribute(`aria-label`,u?`Passwort verbergen`:`Passwort anzeigen`)}),a.addEventListener(`input`,()=>{a.classList.remove(`fehler`),c.textContent=``});function f(e){c.textContent=e,a.classList.add(`fehler`),r.classList.remove(`schuetteln`),r.offsetWidth,r.classList.add(`schuetteln`),a.focus(),a.select()}function p(e){d=e,l.disabled=e,a.disabled=e,o.disabled=e,l.innerHTML=e?`<span class="spinner" aria-hidden="true"></span><span>Schlüssel wird geprüft …</span>`:`<span class="btn-text">Öffnen</span>`}return i.addEventListener(`submit`,async e=>{if(e.preventDefault(),d)return;let r=a.value;if(!r)f(`Bitte gib zuerst ein Passwort ein.`);else{c.textContent=``,p(!0),await new Promise(e=>requestAnimationFrame(e));try{await M(r,o.checked)?(n.classList.add(`ausblenden`),setTimeout(()=>n.remove(),420),t()):(p(!1),f(`Das Passwort stimmt leider nicht. Bitte erneut versuchen.`))}catch{p(!1),f(`Zugangsdaten konnten nicht geladen werden. Bitte Verbindung prüfen.`)}}}),setTimeout(()=>a.focus(),60),{entfernen(){n.remove()}}}var et=.012,tt=.9,U=50,nt=3,rt=new f(16774890),it=new f(16764832),at=new f(16745528),ot=new f,st=16185599,ct=14208962,lt=.45,ut=.8;function W(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function dt(e){return W(-6,10,e)}function ft(e){return(.03+.97*e)*(1+.4*e)}function pt(e){let t=new d(16774890,nt);t.position.set(0,U,0),t.target.position.set(0,0,0),t.castShadow=!0;let n=e?2048:4096;return t.shadow.mapSize.set(n,n),t.shadow.camera.left=-13,t.shadow.camera.right=13,t.shadow.camera.top=13,t.shadow.camera.bottom=-13,t.shadow.camera.near=25,t.shadow.camera.far=80,t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-15e-5,t.shadow.normalBias=e?.025:.015,t.shadow.radius=e?1.8:2.5,t}function mt(e,t,n){if(!e||!t)return;let r=nt*W(-2,8,n);e.intensity=r,e.visible=r>.001;let i=Math.max(.015,t[1]),a=Math.hypot(t[0],i,t[2])||1;e.position.set(t[0]/a*U,i/a*U,t[2]/a*U),e.target.position.set(0,0,0);let o=W(0,12,n),s=W(10,30,n);ot.copy(at).lerp(it,o).lerp(rt,s),e.color.copy(ot)}function ht(e,t){let n=e.material.uniforms;n.turbidity.value=2.6,n.rayleigh.value=1.8,n.mieCoefficient.value=.005,n.mieDirectionalG.value=.8,n.cloudCoverage.value=.35,n.cloudDensity.value=.35,n.cloudElevation.value=.5,n.showSunDisc.value=+!!t}var gt=class{constructor(e,n){this.scene=e,this.renderer=n,this.sky=new t,this.sky.scale.setScalar(1e4),this.sky.frustumCulled=!1,this.sky.renderOrder=999,ht(this.sky,!0),this.scene.background=null,this.scene.add(this.sky),this._envSzene=new m,this._envSky=new t,this._envSky.scale.setScalar(10),this._envSky.frustumCulled=!1,ht(this._envSky,!1),this._envSzene.add(this._envSky),this._pmrem=new y(n),this._envRT=null,this._letzteEnvMs=0,this._envTimer=null,this._onEnvMap=null}holeEnvTex(){return this._envRT?this._envRT.texture:null}setzeSonnenRichtung(e,{sofort:t=!1,onEnvMap:n=null}={}){if(!e)return;n&&(this._onEnvMap=n);let r=e[0]*45e4,i=e[1]*45e4,a=e[2]*45e4;this.sky.material.uniforms.sunPosition.value.set(r,i,a),this._envSky.material.uniforms.sunPosition.value.set(r,i,a);let o=performance.now();if(t||!this._envRT||o-this._letzteEnvMs>=200)this._envTimer&&=(clearTimeout(this._envTimer),null),this._berechneEnvMap();else if(!this._envTimer){let e=Math.max(16,200-(o-this._letzteEnvMs));this._envTimer=setTimeout(()=>{this._envTimer=null,this._berechneEnvMap()},e)}}_berechneEnvMap(){this._letzteEnvMs=performance.now();let e=this._envRT,t=this._pmrem.fromScene(this._envSzene,0,.1,100);this._envRT=t,this.scene.environment=t.texture,this.scene.environmentIntensity=tt,this.scene.environmentRotation.set(0,0,0),this._onEnvMap&&this._onEnvMap(t.texture),e&&e.dispose()}zerstoeren(){this._envTimer&&=(clearTimeout(this._envTimer),null),this._envRT&&=(this._envRT.dispose(),null),this.scene.remove(this.sky),this.sky.geometry.dispose(),this.sky.material.dispose(),this._envSky.geometry.dispose(),this._envSky.material.dispose(),this._pmrem.dispose()}};function _t(e){return e?!!(e.isMeshPhysicalMaterial&&e.transmission>.05||e.transparent&&e.opacity<.85):!1}function vt(e,t,n){!t&&!n?(e.onBeforeCompile=()=>{},e.customProgramCacheKey=()=>`lm-dir-lin`):(e.onBeforeCompile=e=>{t&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_begin>`,`#undef RE_Direct
#include <lights_fragment_begin>`)),n&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_maps>`,b.lights_fragment_maps.replace(`lightMapTexel.rgb * lightMapIntensity`,`pow( lightMapTexel.rgb, vec3( 4.0 ) ) * vec3( 1.0, 0.96, 0.9 ) * lightMapIntensity`)))},e.customProgramCacheKey=()=>`lm-${t?`nodir`:`dir`}-${n?`pow4`:`lin`}`)}function yt(e,t,n,r,i=null){let a=new Set,o=new Map,s=new Map,c=[],l=new Set,u=new Set(Object.keys(n?.gruppen_umschaltbar||{})),d=n?.lightmaps||{},f=n?.sonne_in_lightmap!==!1;function p(e,n,p,m){if(!e)return e;let h=!!(n&&t[n]&&p),g=!!(e.isMeshPhysicalMaterial&&e.transmission>.05),_=r&&g,v=u.has(m),y=`${e.uuid}|${h?n:`none`}|${_?`mg`:`fg`}|${v?m:``}`;if(o.has(y))return o.get(y);let b=h||_||v,x=b?e.clone():e;if(b&&a.add(x),h){let e=t[n],r=Number(d?.[n]?.intensitaet),i=(Number.isFinite(r)?r:1)*Math.PI,a=d?.[n]?.kodierung===`pow4`;x.lightMap=e,x.lightMapIntensity=i,vt(x,f,a),c.push({mat:x,lmTyp:n,aktiverTyp:n,ohneDirektlicht:f,pow4:a,basisIntensitaet:i})}return`envMap`in x&&(i&&(x.envMap=i),x.envMapRotation?.set(0,0,0),x.envMapIntensity=h?et:tt,l.add(x)),_&&(x.transmission=0,x.transparent=!0,x.opacity=.25,x.depthWrite=!1,`roughness`in x&&(x.roughness=Math.min(x.roughness??.1,.15))),v&&(x.userData._origTransparent=!!x.transparent,x.userData._origOpacity=x.opacity??1,x.userData._origDepthWrite=x.depthWrite??!0,s.has(m)||s.set(m,new Set),s.get(m).add(x)),x.needsUpdate=!0,o.set(y,x),x}return e.traverse(n=>{if(!n.isMesh)return;let r=Ae(n,e),i=!!n.geometry?.attributes?.uv1,a=!!(r.lightmap&&t[r.lightmap]&&i);n.material=Array.isArray(n.material)?n.material.map(e=>p(e,r.lightmap,i,r.gruppe)):p(n.material,r.lightmap,i,r.gruppe);let o=Array.isArray(n.material)?n.material:[n.material],s=o.length>0&&o.every(e=>_t(e));f&&a?(n.castShadow=!1,n.receiveShadow=!1):(n.castShadow=!s,n.receiveShadow=!0)}),{geklonteMaterialien:a,gruppenMaterialien:s,lightmapMaterialien:c,umgebungsMaterialien:l}}function bt(e,t){if(e&&t)for(let n of e){let e=!n.envMap;n.envMap=t,e&&(n.needsUpdate=!0)}}function xt(e,t,n,r,i){if(!e||!e.length)return;let a=n?.lightmaps||{},o=ft(r),s=!!t?.haus_offen;for(let n of e){let e=n.lmTyp===`haus`&&i&&s?`haus_offen`:n.lmTyp;if(e!==n.aktiverTyp&&t[e]){let r=a?.[e],i=Number(r?.intensitaet),o=r?.kodierung===`pow4`;n.mat.lightMap=t[e],n.basisIntensitaet=(Number.isFinite(i)?i:1)*Math.PI,n.aktiverTyp=e,o!==n.pow4&&(n.pow4=o,vt(n.mat,n.ohneDirektlicht,o),n.mat.needsUpdate=!0)}n.mat.lightMapIntensity=n.basisIntensitaet*o}}function St(){return new o(st,ct,0)}function Ct(e,t,n=1){if(!e)return;if(!t){e.intensity=0;return}let r=c.clamp(n,0,1);e.intensity=c.lerp(ut,lt,r)}function wt(e){return e?(e.channel=1,e.flipY=!1,e.colorSpace=e.isDataTexture?a:``,e.needsUpdate=!0,e):null}function Tt(){let e=N(),t=[],n=new Set;for(let r of e)if(r.endsWith(`/haus.glb`)){let e=r.slice(0,-9);e&&!n.has(e)&&(n.add(e),t.push(e))}return t}function G(e){return N().includes(e)}async function Et(t,r){let a=(e,t,n)=>{typeof r==`function`&&r({geladen:e,gesamt:t,status:n})},o=`${t}/szene.json`,s=`${t}/haus.glb`,c={};G(o)&&(a(0,ce(s)||1,`Szenendaten werden geladen …`),c=await se(o));let l=[];if(G(s))l.push({typ:`glb`,schluessel:`haus`,pfad:s,mime:`model/gltf-binary`});else throw Error(`3D-Modell für Variante „${t}“ nicht gefunden.`);let d=c?.hdri?.datei;if(d){let e=`${t}/${d}`;G(e)&&l.push({typ:`hdri`,schluessel:`umgebung`,pfad:e,mime:`application/octet-stream`})}let f=c?.lightmaps||{};for(let[e,n]of Object.entries(f)){let r=n?.datei;if(!r)continue;let i=`${t}/${r}`;G(i)&&l.push({typ:`lightmap`,schluessel:e,pfad:i,mime:i.endsWith(`.webp`)?`image/webp`:`application/octet-stream`})}let p=l.reduce((e,t)=>e+(ce(t.pfad)||0),0)||1,m=new Map,h=(e=`3D-Daten werden geladen …`)=>{let t=0;for(let e of m.values())t+=e;a(Math.min(t,p),p,e)};h(`Daten werden entschlüsselt …`);let g=new e;g.setMeshoptDecoder(i);let _=new n;_.setDataType(u);let v=null,y=null,b={};return await Promise.all(l.map(async e=>{let t=ce(e.pfad)||0,n=await oe(e.pfad,e.mime,(n,r)=>{m.set(e.pfad,Math.min(n,r||t||n)),h(`Daten werden geladen …`)});m.set(e.pfad,t||m.get(e.pfad)||0),h(`Szene wird aufbereitet …`);try{if(e.typ===`glb`)v=await g.loadAsync(n);else if(e.typ===`hdri`)y=await _.loadAsync(n);else if(e.typ===`lightmap`){let t=e.pfad.endsWith(`.webp`)?await new w().loadAsync(n):await _.loadAsync(n);b[e.schluessel]=wt(t)}}finally{URL.revokeObjectURL(n)}})),a(p,p,`Fertig`),{variante:t,szeneDaten:c,modell:v.scene,umgebungTex:y,lightmaps:b}}var K=.25,Dt=.3,Ot=2.4,kt=4.3,At=15,jt=4;function Mt(e){if(!e.length)return null;let t=0;for(let n of e){let e=n.geometry,r=e?.attributes?.position;if(!r)continue;let i=e.index?e.index.count:r.count;t+=Math.floor(i/3)}if(t===0)return null;let n=new Float32Array(t*9),r=new s,i=0;for(let t of e){let e=t.geometry,a=e?.attributes?.position;if(!a)continue;let o=e.index,s=t.matrixWorld,c=Math.floor((o?o.count:a.count)/3)*3;for(let e=0;e<c;e++){let t=o?o.getX(e):e;r.set(a.getX(t),a.getY(t),a.getZ(t)).applyMatrix4(s),n[i++]=r.x,n[i++]=r.y,n[i++]=r.z}}let a=new ee;return a.setAttribute(`position`,new _(n.subarray(0,i),3)),a}var Nt=class{constructor(e,t,n={}){this.camera=e,this.domElement=t,this.istMobil=!!n.istMobil,this.onPointerLockChange=n.onPointerLockChange||null,this.aktiv=!1,this.pointerGesperrt=!1,this.augenhoehe=1.65,this.fussPos=new s(0,0,0),this.vertikalGeschw=0,this.yaw=0,this.pitch=0,this.tasten=new Set,this.joystickX=0,this.joystickY=0,this._mausZiehen=!1,this._letzteMausX=0,this._letzteMausY=0,this._blickTouchId=null,this._letzteTouchX=0,this._letzteTouchY=0,this.kollisionsGeom=null,this.kollisionsBvh=null,this.begehbarGeom=null,this.begehbarBvh=null,this.ueberdachtGeom=null,this.ueberdachtBvh=null,this._vorne=new s,this._rechts=new s,this._bewegung=new s,this._euler=new C(0,0,0,`YXZ`),this._kapselBox=new x,this._kapselSegment=new l,this._triPunkt=new s,this._kapselPunkt=new s,this._delta=new s,this._ray=new p,this._ereignisseBinden()}setzeWelt(e,t){this.bereinigen();let n=Number(t?.augenhoehe_m);if(this.augenhoehe=Number.isFinite(n)&&n>.5?n:1.65,!e)return;e.updateMatrixWorld(!0);let r=[],i=[],a=[];e.traverse(t=>{if(!t.isMesh||!t.geometry?.attributes?.position)return;let n=Ae(t,e);n.kollision&&n.gruppe!==`EG_Decken`&&n.gruppe!==`Dach`&&r.push(t),n.begehbar&&i.push(t),(n.gruppe===`EG_Decken`||n.gruppe===`Dach`||n.gruppe===`DG`)&&a.push(t)}),this.kollisionsGeom=Mt(r),this.kollisionsGeom&&(this.kollisionsBvh=new S(this.kollisionsGeom)),this.begehbarGeom=Mt(i),this.begehbarGeom&&(this.begehbarBvh=new S(this.begehbarGeom)),this.ueberdachtGeom=Mt(a),this.ueberdachtGeom&&(this.ueberdachtBvh=new S(this.ueberdachtGeom))}setzeStart(e,t=null){this.fussPos.copy(e),this.vertikalGeschw=0;let n=this._ermittleBodenHoehe(this.fussPos.x,this.fussPos.z,this.fussPos.y+1.2,4);n!==null&&(this.fussPos.y=n);let r=t?.umriss_three_xz?this._raumUeberblick(this.fussPos,t.umriss_three_xz):null;r&&(this.fussPos.x=r.x,this.fussPos.z=r.z);let i=r?.richtung||this._berechneBesteBlickrichtung(this.fussPos,t);this.yaw=Math.atan2(-i.x,-i.z),this.pitch=0,this._wendeKameraAn()}uebernehmeKamera(){this.fussPos.set(this.camera.position.x,this.camera.position.y-this.augenhoehe,this.camera.position.z),this._euler.setFromQuaternion(this.camera.quaternion,`YXZ`),this.yaw=this._euler.y,this.pitch=c.clamp(this._euler.x,-Math.PI*.46,Math.PI*.46),this.vertikalGeschw=0}aktivieren(){this.aktiv=!0,this.tasten.clear(),this.joystickX=0,this.joystickY=0,this._wendeKameraAn()}deaktivieren(){this.aktiv=!1,this.tasten.clear(),this.joystickX=0,this.joystickY=0,this._mausZiehen=!1,this._blickTouchId=null,document.pointerLockElement===this.domElement&&document.exitPointerLock?.()}setzeJoystick(e,t){this.joystickX=c.clamp(e,-1,1),this.joystickY=c.clamp(t,-1,1)}istUeberdacht(){return this.ueberdachtBvh?(this._ray.origin.set(this.fussPos.x,this.fussPos.y+this.augenhoehe,this.fussPos.z),this._ray.direction.set(0,1,0),this.ueberdachtBvh.raycastFirst(this._ray,2,.05,8)!==null):!1}_abstandZumRand(e,t,n,r,i){let a=1/0;for(let o=0;o<i.length-1;o++){let[s,c]=i[o],[l,u]=i[o+1],d=l-s,f=u-c,p=n*f-r*d;if(Math.abs(p)<1e-9)continue;let m=((s-e)*f-(c-t)*d)/p,h=((s-e)*r-(c-t)*n)/p;m>1e-4&&h>=0&&h<=1&&(a=Math.min(a,m))}return a}_raumUeberblick(e,t){if(!Array.isArray(t)||t.length<4)return null;let n=null;for(let r=0;r<32;r++){let i=r/32*Math.PI*2,a=Math.sin(i),o=Math.cos(i),s=this._abstandZumRand(e.x,e.z,a,o,t),c=this._abstandZumRand(e.x,e.z,-a,-o,t);if(!Number.isFinite(s)||!Number.isFinite(c))continue;let l=Math.max(0,Math.min(1.5,c-.6)),u=s+l;(!n||u>n.sicht)&&(n={sicht:u,dx:a,dz:o,schritt:l})}return n?{x:e.x-n.dx*n.schritt,z:e.z-n.dz*n.schritt,richtung:new s(n.dx,0,n.dz)}:null}_berechneBesteBlickrichtung(e,t){let n=e.y+this.augenhoehe,r=new s(0,0,-1),i=Ne(t?.umriss_three_xz);if(i){let t=i[0]-e.x,a=i[1]-e.z,o=Math.hypot(t,a);if(o>.6){if(r.set(t/o,0,a/o),!this.kollisionsBvh)return r;this._ray.origin.set(e.x,n,e.z),this._ray.direction.copy(r);let i=this.kollisionsBvh.raycastFirst(this._ray,2,.1,o+.5);if(!i||i.distance>Math.min(o*.9,1.5))return r}}if(!this.kollisionsBvh)return r;let a=-1,o=0;for(let t=0;t<16;t++){let r=t/16*Math.PI*2,i=Math.sin(r),s=Math.cos(r);this._ray.origin.set(e.x,n,e.z),this._ray.direction.set(i,0,s);let c=this.kollisionsBvh.raycastFirst(this._ray,2,.1,25),l=c?c.distance:25;l>a&&(a=l,o=r)}return r.set(Math.sin(o),0,Math.cos(o)),r}_ermittleBodenHoehe(e,t,n,r=6){if(!this.begehbarBvh)return null;this._ray.origin.set(e,n,t),this._ray.direction.set(0,-1,0);let i=this.begehbarBvh.raycastFirst(this._ray,2,0,r);return i?i.point.y:null}_loeseKapselKollision(){if(!this.kollisionsBvh)return;let e=this.fussPos.y+Dt+.04+K,t=this.fussPos.y+this.augenhoehe+.06-K;this._kapselSegment.start.set(this.fussPos.x,e,this.fussPos.z),this._kapselSegment.end.set(this.fussPos.x,Math.max(e+.1,t),this.fussPos.z),this._kapselBox.makeEmpty(),this._kapselBox.expandByPoint(this._kapselSegment.start),this._kapselBox.expandByPoint(this._kapselSegment.end),this._kapselBox.min.addScalar(-.25),this._kapselBox.max.addScalar(K);let n=this._triPunkt,r=this._kapselPunkt,i=this._delta,a=this._kapselSegment,o=this._kapselBox;this.kollisionsBvh.shapecast({intersectsBounds:e=>e.intersectsBox(o),intersectsTriangle:e=>{let t=e.closestPointToSegment(a,n,r);if(t<K){i.subVectors(r,n),i.y=0;let e=i.length();if(e>1e-6){let n=K-t;i.multiplyScalar(n/e),a.start.add(i),a.end.add(i),o.min.add(i),o.max.add(i)}}return!1}}),this.fussPos.x=a.start.x,this.fussPos.z=a.start.z}aktualisieren(e){if(!this.aktiv)return;let t=this.joystickY,n=this.joystickX;(this.tasten.has(`KeyW`)||this.tasten.has(`ArrowUp`))&&(t+=1),(this.tasten.has(`KeyS`)||this.tasten.has(`ArrowDown`))&&--t,(this.tasten.has(`KeyD`)||this.tasten.has(`ArrowRight`))&&(n+=1),(this.tasten.has(`KeyA`)||this.tasten.has(`ArrowLeft`))&&--n;let r=this.tasten.has(`ShiftLeft`)||this.tasten.has(`ShiftRight`)?kt:Ot;this._vorne.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this._rechts.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),this._bewegung.set(0,0,0),this._bewegung.addScaledVector(this._vorne,t),this._bewegung.addScaledVector(this._rechts,n);let i=this._bewegung.length();i>1&&this._bewegung.divideScalar(i);let a=e/jt;for(let e=0;e<jt;e++)i>.001&&this.fussPos.addScaledVector(this._bewegung,r*a),this._loeseKapselKollision();let o=this._ermittleBodenHoehe(this.fussPos.x,this.fussPos.z,this.fussPos.y+Dt+.05,6);if(o!==null){let t=o-this.fussPos.y;if(t>=-.05&&t<=.35){let t=1-Math.exp(-18*e);this.fussPos.y=c.lerp(this.fussPos.y,o,t),this.vertikalGeschw=0}else t<-.05&&(this.vertikalGeschw-=At*e,this.fussPos.y+=this.vertikalGeschw*e,this.fussPos.y<=o&&(this.fussPos.y=o,this.vertikalGeschw=0))}this._wendeKameraAn()}_wendeKameraAn(){this.camera.position.set(this.fussPos.x,this.fussPos.y+this.augenhoehe,this.fussPos.z),this._euler.set(this.pitch,this.yaw,0,`YXZ`),this.camera.quaternion.setFromEuler(this._euler)}_dreheBlick(e,t,n){this.yaw-=e*n,this.pitch=c.clamp(this.pitch-t*n,-Math.PI*.45,Math.PI*.45)}_ereignisseBinden(){this._onKeyDown=e=>{this.aktiv&&(e.target&&[`INPUT`,`TEXTAREA`].includes(e.target.tagName)||[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&(this.tasten.add(e.code),e.code.startsWith(`Arrow`)&&e.preventDefault()))},this._onKeyUp=e=>{this.tasten.delete(e.code)},this._onBlur=()=>{this.tasten.clear(),this._mausZiehen=!1},this._onPointerLockChange=()=>{this.pointerGesperrt=document.pointerLockElement===this.domElement,this.onPointerLockChange?.(this.pointerGesperrt)},this._onMouseDown=e=>{if(this.aktiv&&!this.istMobil&&e.button===0){if(!this.pointerGesperrt&&this.domElement.requestPointerLock)try{let e=this.domElement.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}this._mausZiehen=!0,this._letzteMausX=e.clientX,this._letzteMausY=e.clientY}},this._onMouseMove=e=>{if(this.aktiv&&!this.istMobil){if(this.pointerGesperrt)this._dreheBlick(e.movementX||0,e.movementY||0,.0022);else if(this._mausZiehen){let t=e.clientX-this._letzteMausX,n=e.clientY-this._letzteMausY;this._letzteMausX=e.clientX,this._letzteMausY=e.clientY,this._dreheBlick(t,n,.0032)}}},this._onMouseUp=()=>{this._mausZiehen=!1},this._onTouchStart=e=>{if(!this.aktiv||this._blickTouchId!==null)return;let t=e.changedTouches[0];t&&(this._blickTouchId=t.identifier,this._letzteTouchX=t.clientX,this._letzteTouchY=t.clientY)},this._onTouchMove=e=>{if(this.aktiv&&this._blickTouchId!==null){for(let t of e.changedTouches)if(t.identifier===this._blickTouchId){e.preventDefault();let n=t.clientX-this._letzteTouchX,r=t.clientY-this._letzteTouchY;this._letzteTouchX=t.clientX,this._letzteTouchY=t.clientY,this._dreheBlick(n,r,.0042);break}}},this._onTouchEnd=e=>{if(this._blickTouchId!==null){for(let t of e.changedTouches)if(t.identifier===this._blickTouchId){this._blickTouchId=null;break}}},window.addEventListener(`keydown`,this._onKeyDown),window.addEventListener(`keyup`,this._onKeyUp),window.addEventListener(`blur`,this._onBlur),window.addEventListener(`mousemove`,this._onMouseMove),window.addEventListener(`mouseup`,this._onMouseUp),document.addEventListener(`pointerlockchange`,this._onPointerLockChange),this.domElement.addEventListener(`mousedown`,this._onMouseDown),this.domElement.addEventListener(`touchstart`,this._onTouchStart,{passive:!0}),this.domElement.addEventListener(`touchmove`,this._onTouchMove,{passive:!1}),this.domElement.addEventListener(`touchend`,this._onTouchEnd,{passive:!0}),this.domElement.addEventListener(`touchcancel`,this._onTouchEnd,{passive:!0})}bereinigen(){this.kollisionsGeom?.dispose?.(),this.kollisionsGeom=null,this.kollisionsBvh=null,this.begehbarGeom?.dispose?.(),this.begehbarGeom=null,this.begehbarBvh=null,this.ueberdachtGeom?.dispose?.(),this.ueberdachtGeom=null,this.ueberdachtBvh=null}zerstoeren(){this.deaktivieren(),window.removeEventListener(`keydown`,this._onKeyDown),window.removeEventListener(`keyup`,this._onKeyUp),window.removeEventListener(`blur`,this._onBlur),window.removeEventListener(`mousemove`,this._onMouseMove),window.removeEventListener(`mouseup`,this._onMouseUp),document.removeEventListener(`pointerlockchange`,this._onPointerLockChange),this.domElement.removeEventListener(`mousedown`,this._onMouseDown),this.domElement.removeEventListener(`touchstart`,this._onTouchStart),this.domElement.removeEventListener(`touchmove`,this._onTouchMove),this.domElement.removeEventListener(`touchend`,this._onTouchEnd),this.domElement.removeEventListener(`touchcancel`,this._onTouchEnd),this.bereinigen()}},q=1,Pt=1.3,Ft=2,It=1.15,Lt=900,Rt=30,zt=.8,Bt=-2,Vt=2,Ht=`uz_licht_modus`,Ut=`uz_helligkeit_blenden`;function Wt(){try{return localStorage.getItem(Ht)===`hell`?`hell`:`realistisch`}catch{return`realistisch`}}function Gt(e){try{localStorage.setItem(Ht,e)}catch{}}function Kt(){try{let e=localStorage.getItem(Ut);if(e===null)return 0;let t=Number(e);return Number.isFinite(t)?c.clamp(t,Bt,Vt):0}catch{return 0}}function qt(e){try{localStorage.setItem(Ut,String(e))}catch{}}var Jt=class{constructor(e,t={}){this.container=e,this.callbacks=t,this.istMobil=ke(),this.renderer=new h({antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.istMobil?1.5:2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight),this.renderer.toneMapping=6,this.renderer.toneMappingExposure=q,this.renderer.outputColorSpace=v,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,e.appendChild(this.renderer.domElement),this.scene=new m,this.himmel=new gt(this.scene,this.renderer),this.aufhellLicht=St(),this.scene.add(this.aufhellLicht),this.camera=new g(this.istMobil?56:48,(e.clientWidth||window.innerWidth)/Math.max(1,e.clientHeight||window.innerHeight),.08,250),this.orbit=new r(this.camera,this.renderer.domElement),this.orbit.enableDamping=!0,this.orbit.dampingFactor=.065,this.orbit.minDistance=5,this.orbit.maxDistance=60,this.orbit.maxPolarAngle=c.degToRad(85),this.orbit.minPolarAngle=c.degToRad(6),this.orbit.screenSpacePanning=!1,this.modus=`aussen`,this.szeneDaten=null,this.zimmerListe=[],this.modell=null,this.sonne=null,this.lightmaps={},this.geklonteMaterialien=new Set,this.gruppenMeshes=new Map,this.gruppenMaterialien=new Map,this.lightmapMaterialien=[],this.umgebungsMaterialien=new Set,this.gruppenSichtbar=new Map,this.gruppenOpacity=new Map,this.puppenhausAktiv=!1,this.datumStr=null,this.uhrzeitMin=Lt,this.tageslaufAktiv=!1,this.lichtModus=Wt(),this.helligkeitBlenden=Kt(),this._tageslichtFaktor=1,this._sonnenzeiten={aufgang:null,untergang:null},this._letzteUiZeitMin=-1,this.kameraFlug=null,this.ego=new Nt(this.camera,this.renderer.domElement,{istMobil:this.istMobil,onPointerLockChange:e=>this.callbacks.onPointerLockChange?.(e)}),this._camFwd=new s,this._nordVektor=new s(0,0,1),this._aktuellerRaumName=null,this._letzterKompassWinkel=null,this._autoBelichtung=q,this._zielBelichtung=q,this.renderer.toneMappingExposure=this._autoBelichtung*2**this.helligkeitBlenden,this._letzteZeit=performance.now(),this._rafId=0,this._pausiert=!1,this._onOrbitStart=()=>{this.modus===`aussen`&&(this.kameraFlug=null)},this.orbit.addEventListener(`start`,this._onOrbitStart),this._onResize=()=>this.groesseAnpassen(),window.addEventListener(`resize`,this._onResize),this._schleife()}setzeVariante(e,t=!1){let n=this.camera.position.clone(),r=this.camera.quaternion.clone(),i=this.orbit.target.clone(),a=this.modus,o=new Map(this.gruppenSichtbar),s=this.puppenhausAktiv;this._bereinigeAktuelleSzene(),e.umgebungTex?.dispose?.(),this.szeneDaten=e.szeneDaten||{},this.zimmerListe=Oe(this.szeneDaten),this.modell=e.modell,this.lightmaps=e.lightmaps||{};let c=this.szeneDaten?.himmelsrichtung_three?.nord;Array.isArray(c)&&c.length>=3?(this._nordVektor.set(Number(c[0])||0,0,Number(c[2])||0),this._nordVektor.lengthSq()<1e-5?this._nordVektor.set(0,0,1):this._nordVektor.normalize()):this._nordVektor.set(0,0,1);let l=this._holeZeitzone();t&&this.datumStr||(this.datumStr=We(l),this.uhrzeitMin=Lt,this.tageslaufAktiv=!1),this.sonne=pt(this.istMobil),this.scene.add(this.sonne),this.scene.add(this.sonne.target);let{geklonteMaterialien:u,gruppenMaterialien:d,lightmapMaterialien:f,umgebungsMaterialien:p}=yt(this.modell,this.lightmaps,this.szeneDaten,this.istMobil,this.himmel.holeEnvTex());this.geklonteMaterialien=u,this.gruppenMaterialien=d,this.lightmapMaterialien=f,this.umgebungsMaterialien=p,this.gruppenMeshes.clear(),this.modell.traverse(e=>{if(!e.isMesh)return;let t=Ae(e,this.modell);t.gruppe&&(this.gruppenMeshes.has(t.gruppe)||this.gruppenMeshes.set(t.gruppe,[]),this.gruppenMeshes.get(t.gruppe).push(e))}),this.scene.add(this.modell),this.modell.updateMatrixWorld(!0),this.ego.setzeWelt(this.modell,this.szeneDaten),this.gruppenSichtbar.clear(),this.gruppenOpacity.clear();let m=this.szeneDaten?.gruppen_umschaltbar||{};for(let e of Object.keys(m)){let n=t&&o.has(e)?o.get(e):!0;this.gruppenSichtbar.set(e,n),this.gruppenOpacity.set(e,+!!n),this._wendeGruppenOpacityAn(e,+!!n)}this.puppenhausAktiv=t?s:!1,this._aktualisiereSonnenzeiten(),this._aktualisiereLichtNachZeit(!0),this._meldeLichtZustand(),t?(this.camera.position.copy(n),this.camera.quaternion.copy(r),this.orbit.target.copy(i),a===`ego`?(this.modus=`ego`,this.orbit.enabled=!1,this.ego.uebernehmeKamera(),this.ego.aktivieren()):(this.modus=`aussen`,this.orbit.enabled=!0,this.orbit.update())):this._setzeStartAussen(!1),this._aktuellerRaumName=null,this._letzterKompassWinkel=null}_holeStandort(){let e=this.szeneDaten?.standort||{};return{breite:Number.isFinite(Number(e.breite))?Number(e.breite):0,laenge:Number.isFinite(Number(e.laenge))?Number(e.laenge):0,zeitzone:typeof e.zeitzone==`string`&&e.zeitzone?e.zeitzone:`Europe/Berlin`}}_holeZeitzone(){return this._holeStandort().zeitzone}_aktualisiereSonnenzeiten(){if(!this.datumStr)return;let{breite:e,laenge:t,zeitzone:n}=this._holeStandort();this._sonnenzeiten=Je(this.datumStr,e,t,n)}_aktualisiereLichtNachZeit(e=!1){if(!this.datumStr)return;let{breite:t,laenge:n,zeitzone:r}=this._holeStandort(),{azimutGrad:i,hoeheGrad:a}=qe(He(this.datumStr,this.uhrzeitMin,r),t,n),o=Ye(i,a,this.szeneDaten?.himmelsrichtung_three);mt(this.sonne,o,a),this.himmel.setzeSonnenRichtung(o,{sofort:e,onEnvMap:e=>bt(this.umgebungsMaterialien,e)}),this._tageslichtFaktor=dt(a),this._wendeLichtModusAn()}_istHellModus(){return this.lichtModus===`hell`}_effektiverTageslichtFaktor(){return this._istHellModus()?Math.max(zt,this._tageslichtFaktor):this._tageslichtFaktor}_wendeLichtModusAn(){let e=this._istHellModus(),t=this._effektiverTageslichtFaktor();xt(this.lightmapMaterialien,this.lightmaps,this.szeneDaten,t,e),Ct(this.aufhellLicht,e,this._tageslichtFaktor)}_meldeLichtZustand(){this._letzteUiZeitMin=Math.round(this.uhrzeitMin),this.callbacks.onLichtChange?.(this.holeLichtZustand())}holeLichtZustand(){return{datumStr:this.datumStr||We(this._holeZeitzone()),uhrzeitMin:this.uhrzeitMin,tageslaufAktiv:this.tageslaufAktiv,lichtModus:this.lichtModus,helligkeitBlenden:this.helligkeitBlenden,hatHausOffen:!!this.lightmaps?.haus_offen,aufgang:this._sonnenzeiten.aufgang,untergang:this._sonnenzeiten.untergang}}setzeDatum(e){/^\d{4}-\d{2}-\d{2}$/.test(String(e||``))&&(this.datumStr=e,this._aktualisiereSonnenzeiten(),this._aktualisiereLichtNachZeit(!0),this._meldeLichtZustand())}setzeUhrzeit(e,t=!1){this.uhrzeitMin=c.clamp(Number(e)||0,0,1440),this._aktualisiereLichtNachZeit(t),this._meldeLichtZustand()}setzeJetzt(){let{datumStr:e,minuten:t}=Ue(this._holeZeitzone());this.tageslaufAktiv=!1,this.datumStr=e,this.uhrzeitMin=t,this._aktualisiereSonnenzeiten(),this._aktualisiereLichtNachZeit(!0),this._meldeLichtZustand()}schalteTageslauf(){this.tageslaufAktiv=!this.tageslaufAktiv,this.tageslaufAktiv||this._aktualisiereLichtNachZeit(!0),this._meldeLichtZustand()}setzeLichtModus(e){let t=e===`hell`?`hell`:`realistisch`;t!==this.lichtModus&&(this.lichtModus=t,Gt(t),this._wendeLichtModusAn(),this._meldeLichtZustand())}setzeHelligkeit(e){let t=Number(e);if(!Number.isFinite(t))return;let n=Math.round(c.clamp(t,Bt,Vt)*10)/10;this.helligkeitBlenden=n,qt(n),this.renderer.toneMappingExposure=this._autoBelichtung*2**this.helligkeitBlenden,this._meldeLichtZustand()}_setzeStartAussen(e=!0){let t=this.szeneDaten?.start_aussen||{},n=Array.isArray(t.position)?t.position:[-14,10,20],r=Array.isArray(t.ziel)?t.ziel:[0,1,0],i=new s(Number(n[0])||-14,Number(n[1])||10,Number(n[2])||20),a=new s(Number(r[0])||0,Number(r[1])||1,Number(r[2])||0);e?this.fliegeZuOrbit(i,a,.85):(this.kameraFlug=null,this.camera.position.copy(i),this.orbit.target.copy(a),this.orbit.update())}setzeGruppeSichtbar(e,t){this.gruppenSichtbar.has(e)&&(this.gruppenSichtbar.set(e,!!t),this._pruefePuppenhausStatus(),this.callbacks.onGruppenChange?.(this.holeGruppenZustand()))}schaltePuppenhaus(){let e=Object.keys(this.szeneDaten?.gruppen_umschaltbar||{});if(!e.length)return;let t=!this.puppenhausAktiv;this.puppenhausAktiv=t;for(let n of e)this.gruppenSichtbar.set(n,!t);t?(this.modus===`ego`&&this.zurueckZurAussenansicht(!1),this.fliegeZuOrbit(new s(-10,16.5,13.5),new s(0,.8,0),.9)):this.modus===`aussen`&&this._setzeStartAussen(!0),this.callbacks.onGruppenChange?.(this.holeGruppenZustand())}_pruefePuppenhausStatus(){let e=Object.keys(this.szeneDaten?.gruppen_umschaltbar||{});this.puppenhausAktiv=e.length?e.every(e=>this.gruppenSichtbar.get(e)===!1):!1}holeGruppenZustand(){let e={};for(let[t,n]of this.gruppenSichtbar.entries())e[t]=n;return{gruppen:e,puppenhaus:this.puppenhausAktiv}}starteEgo(e=null){let t=e;!t&&this.zimmerListe.length>0&&(t=this.zimmerListe[0]);let n;n=t&&Array.isArray(t.start)&&t.start.length>=3?new s(Number(t.start[0])||0,Number(t.start[1])||0,Number(t.start[2])||0):new s(0,0,0),this.kameraFlug=null,this.modus=`ego`,this.orbit.enabled=!1,this.ego.setzeStart(n,t),this.ego.aktivieren(),this._aktuellerRaumName=null,this.callbacks.onModusChange?.(`ego`)}zurueckZurAussenansicht(e=!0){let t=this.modus===`ego`,n=t?this.camera.position.clone().add(this.camera.getWorldDirection(new s).multiplyScalar(4)):null;t&&this.ego.deaktivieren(),this.modus=`aussen`,this.orbit.enabled=!0,this._aktuellerRaumName=null,this.callbacks.onRaumChange?.(null),this.callbacks.onModusChange?.(`aussen`),e&&(n&&this.orbit.target.copy(n),this._setzeStartAussen(!0))}richteNachNordenAus(){if(this.modus!==`aussen`)return;let e=this.camera.position.distanceTo(this.orbit.target),t=Math.max(4,this.camera.position.y-this.orbit.target.y),n=Math.sqrt(Math.max(1,e*e-t*t)),r=this.orbit.target.clone().addScaledVector(this._nordVektor,-n);r.y=this.orbit.target.y+t,this.fliegeZuOrbit(r,this.orbit.target.clone(),.65)}fliegeZuOrbit(e,t,n=.8){let r=this.modus===`aussen`?this.orbit.target.clone():this.camera.position.clone().add(this.camera.getWorldDirection(new s).multiplyScalar(4));this.kameraFlug={startPos:this.camera.position.clone(),zielPos:e.clone(),startZiel:r,zielZiel:t.clone(),verstrichen:0,dauer:Math.max(.1,n)}}setzeJoystick(e,t){this.ego.setzeJoystick(e,t)}groesseAnpassen(){if(this._pausiert)return;let e=this.container.clientWidth||window.innerWidth,t=Math.max(1,this.container.clientHeight||window.innerHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}setzePausiert(e){let t=!!e;t!==this._pausiert&&(this._pausiert=t,t?(this._rafId&&=(cancelAnimationFrame(this._rafId),0),document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock?.()):(this._letzteZeit=performance.now(),this.groesseAnpassen(),this._schleife()))}_wendeGruppenOpacityAn(e,t){let n=this.gruppenMeshes.get(e);if(n){let e=t>.01;for(let t of n)t.visible=e}let r=this.gruppenMaterialien.get(e);if(r){let e=t>=.995;for(let n of r){let r=n.userData._origOpacity??1,i=!!n.userData._origTransparent,a=n.userData._origDepthWrite??!0;e?(n.opacity=r,n.transparent=i,n.depthWrite=a):(n.transparent=!0,n.opacity=r*t,n.depthWrite=!1)}}}_aktualisiereGruppenBlenden(e){for(let[t,n]of this.gruppenSichtbar.entries()){let r=this.gruppenOpacity.get(t)??1,i=+!!n;if(Math.abs(r-i)<.002)continue;let a=c.clamp(r+Math.sign(i-r)*e*6,0,1);this.gruppenOpacity.set(t,a),this._wendeGruppenOpacityAn(t,a)}}_aktualisiereKameraFlug(e){if(!this.kameraFlug)return;this.kameraFlug.verstrichen+=e;let t=Math.min(1,this.kameraFlug.verstrichen/this.kameraFlug.dauer),n=t<.5?4*t*t*t:1-(-2*t+2)**3/2;this.camera.position.lerpVectors(this.kameraFlug.startPos,this.kameraFlug.zielPos,n),this.orbit.target.lerpVectors(this.kameraFlug.startZiel,this.kameraFlug.zielZiel,n),this.orbit.update(),t>=1&&(this.kameraFlug=null)}_aktualisiereBelichtung(e,t){let n=c.lerp(1.55,1,this._effektiverTageslichtFaktor());if(this.modus===`ego`){let e=!!t||this.ego.istUeberdacht();this._zielBelichtung=e?Ft:It*n}else{let e=this.puppenhausAktiv?Pt:q;this._zielBelichtung=e*n}let r=1-Math.exp(-3.5*e);this._autoBelichtung=c.lerp(this._autoBelichtung,this._zielBelichtung,r),this.renderer.toneMappingExposure=this._autoBelichtung*2**this.helligkeitBlenden}_aktualisiereKompass(){this.camera.getWorldDirection(this._camFwd);let e=this._camFwd.x,t=this._camFwd.z,n=Math.hypot(e,t);if(n<1e-4)return;e/=n,t/=n;let r=this._nordVektor.x,i=this._nordVektor.z,a=r*e+i*t,o=r*-t+i*e,s=Math.atan2(o,a)*c.RAD2DEG;(this._letzterKompassWinkel===null||Math.abs(s-this._letzterKompassWinkel)>.25)&&(this._letzterKompassWinkel=s,this.callbacks.onKompassChange?.(s))}_schleife(){if(this._pausiert)return;this._rafId=requestAnimationFrame(()=>this._schleife());let e=performance.now(),t=Math.min(.05,Math.max(.001,(e-this._letzteZeit)/1e3));this._letzteZeit=e,this.tageslaufAktiv&&this.datumStr&&(this.uhrzeitMin=(this.uhrzeitMin+t*Rt)%1440,this._aktualisiereLichtNachZeit(!1),Math.round(this.uhrzeitMin)!==this._letzteUiZeitMin&&this._meldeLichtZustand()),this._aktualisiereGruppenBlenden(t);let n=null;if(this.modus===`ego`){this.ego.aktualisieren(t),n=Me(this.camera.position.x,this.camera.position.z,this.zimmerListe);let e=n?.name||null;e!==this._aktuellerRaumName&&(this._aktuellerRaumName=e,this.callbacks.onRaumChange?.(n))}else this.kameraFlug?this._aktualisiereKameraFlug(t):this.orbit.update();this._aktualisiereBelichtung(t,n),this._aktualisiereKompass(),this.renderer.render(this.scene,this.camera)}_bereinigeAktuelleSzene(){for(let e of this.umgebungsMaterialien)e.envMap=null;this.umgebungsMaterialien.clear();for(let e of this.lightmapMaterialien)e.mat.lightMap=null;if(this.lightmapMaterialien=[],this.modell){this.scene.remove(this.modell);let e=new Set;this.modell.traverse(t=>{if(!t.isMesh)return;t.geometry?.dispose?.();let n=Array.isArray(t.material)?t.material:[t.material];for(let t of n)if(t&&!e.has(t)){e.add(t);for(let e of Object.values(t))e&&e.isTexture&&!e.isPMREMTexture&&e.dispose();t.dispose()}}),this.modell=null}for(let e of this.geklonteMaterialien)e.dispose?.();this.geklonteMaterialien.clear();for(let e of Object.values(this.lightmaps))e?.dispose?.();this.lightmaps={},this.sonne&&=(this.scene.remove(this.sonne),this.scene.remove(this.sonne.target),this.sonne.shadow?.dispose?.(),null),this.ego.bereinigen()}zerstoeren(){cancelAnimationFrame(this._rafId),window.removeEventListener(`resize`,this._onResize),this.orbit.removeEventListener(`start`,this._onOrbitStart),this.ego.zerstoeren(),this.orbit.dispose(),this._bereinigeAktuelleSzene(),this.aufhellLicht&&=(this.scene.remove(this.aufhellLicht),null),this.himmel.zerstoeren(),this.renderer.dispose(),this.renderer.domElement?.remove()}},Yt=document.getElementById(`canvas-container`),Xt=document.getElementById(`ui-root`),Zt=document.getElementById(`overlay-root`),J=Le(Zt),Y=null,X=null,Z=null,Qt=null,$t=`3d`,Q=[],$=``,en=!1;function tn(){if(X)return;X=Ze(Xt,{onAnsichtChange:(e,t)=>nn(e,t),onSeiteEscape:()=>{$t===`stil`&&Z?.zurueckZurUebersicht()},onVarianteWaehlen:e=>an(e),onGruppeSchalten:(e,t)=>Y?.setzeGruppeSichtbar(e,t),onPuppenhaus:()=>Y?.schaltePuppenhaus(),onDatumChange:e=>Y?.setzeDatum(e),onUhrzeitChange:(e,t)=>Y?.setzeUhrzeit(e,t),onJetztKlick:()=>Y?.setzeJetzt(),onTageslaufToggle:()=>Y?.schalteTageslauf(),onLichtModusChange:e=>Y?.setzeLichtModus(e),onHelligkeitChange:e=>Y?.setzeHelligkeit(e),onRaumWaehlen:e=>Y?.starteEgo(e),onStarteEgo:()=>Y?.starteEgo(null),onZurueckAussen:()=>Y?.zurueckZurAussenansicht(!0),onKompassKlick:()=>Y?.richteNachNordenAus(),onJoystick:(e,t)=>Y?.setzeJoystick(e,t),onAbmelden:()=>{ie(),window.location.reload()}});let{inhalt:e,scrollRoot:t}=X.holeSeitenContainer();Z=De(e,t),Qt=Ce(e)}function nn(e,{erneutGeklickt:t=!1}={}){$t=e,Y?.setzePausiert(e!==`3d`),e===`3d`?(Z?.schliessen(),Qt?.schliessen()):e===`stil`?(Qt?.schliessen(),t&&Z?.hatDetailOffen()?Z.zurueckZurUebersicht():Z?.oeffnen()):e===`einkauf`&&(Z?.schliessen(),Qt?.oeffnen())}async function rn(){Q=Tt(),Q.length?($=Q.includes(`vorher`)?`vorher`:Q[0],tn(),Y=new Jt(Yt,{onModusChange:e=>X?.setzeModus(e),onPointerLockChange:e=>X?.setzePointerLock(e),onRaumChange:e=>X?.setzeAktuellenRaum(e),onGruppenChange:e=>X?.setzeGruppenZustand(e),onLichtChange:e=>X?.setzeLichtZustand(e),onKompassChange:e=>X?.setzeKompassWinkel(e)}),await an($,!1),$t!==`3d`&&Y.setzePausiert(!0)):(J.zeigen(`Keine Daten gefunden`),J.zeigeFehler(`Im entschlüsselten Datenpaket wurde kein 3D-Modell gefunden.`))}async function an(e,t=!0){if(en||!Y)return;en=!0;let n=t?`Wechsle zu „${Ie(e)}“`:`3D-Ansicht wird geladen`;J.zeigen(n);try{let n=await Et(e,e=>{J.aktualisieren(e)});$=e,Y.setzeVariante(n,t),X.setzeDaten(Q,$,n.szeneDaten,Y.holeGruppenZustand()),X.setzeLichtZustand(Y.holeLichtZustand()),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),J.verbergen()}catch(e){console.error(`Fehler beim Laden der Variante:`,e),J.zeigeFehler(`Die 3D-Daten konnten nicht geladen werden. Bitte Seite neu laden.`)}finally{en=!1}}async function on(){let e=!1;try{e=await re()}catch{e=!1}e?await rn():$e(Zt,()=>{rn()})}on();