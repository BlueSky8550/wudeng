const fs = require("fs");
const path = require("path");

const people = [
  {
    file: "port_zhiwei.svg", kind: "girl", skin: "#f0d2b7", shadow: "#d9b293",
    hair: "#2b211d", hairLight: "#584338", cloth: "#233b37", clothLight: "#415951",
    iris: "#76503b", eye: "#f7eee3", blush: "#bd786d", ornament: "#bd9c61",
    hairBack: `<path d="M206 336C188 172 252 92 350 92s162 80 144 244l-8 180-45-38H259l-45 38z" fill="url(#hair)"/>`,
    hairFront: `<path d="M209 306c8-126 56-194 141-194 84 0 134 68 141 194-20-43-43-67-70-72-13 30-34 47-58 43-21-3-34-22-52-27-26-8-49 10-64 29-11-7-23-1-38 12z" fill="url(#hair)"/><path d="M213 296c-2 72 0 127 17 177l27-9c-13-52-15-106-10-157zM487 296c2 72 0 127-17 177l-27-9c13-52 15-106 10-157z" fill="#211915"/><path d="M267 178c39-39 99-50 150-21M250 232c18-30 38-47 60-56M392 151c32 8 55 26 73 58M280 253c-8 29-7 53 0 75m73-159c22-14 46-17 69-9" fill="none" stroke="#80634e" stroke-width="5" opacity=".54" stroke-linecap="round"/>`,
    ornamentSvg: `<path d="M441 177l67-26" stroke="#cfb16d" stroke-width="5" stroke-linecap="round"/><path d="M506 147l9-13 9 10-3 15z" fill="#8f3940"/><circle cx="512" cy="151" r="4" fill="#e2c47d"/>`,
    outfit: `<path d="M259 574q91 34 182 0l56 69-40 276H243l-40-276z" fill="url(#cloth)"/><path d="M301 558q49 26 98 0l-7 47q-42 24-84 0z" fill="#e7e2d6"/><path d="M302 566l48 48 48-48-13 68-35 22-35-22z" fill="#f3eee2"/><path d="M333 620l17 19 17-19 10 54-27 20-27-20z" fill="#8d3540"/><path d="M258 615q28 25 58 45m126-45q-28 25-58 45" fill="none" stroke="#6b8176" stroke-width="4" opacity=".65"/><path d="M271 792q79 27 158 0m-153 25q74 24 148 0" fill="none" stroke="#6e8178" stroke-width="2" opacity=".36"/><path d="M350 812v104m-8-72h16m-16 29h16" stroke="#cdb77e" stroke-width="2.5"/>`,
    props: `<path d="M304 721l-28 77m120-77 28 77" stroke="#171817" stroke-width="7"/><rect x="283" y="785" width="134" height="90" rx="12" fill="#242320" stroke="#766746" stroke-width="4"/><circle cx="350" cy="830" r="31" fill="#111a1b" stroke="#b09a68" stroke-width="5"/><circle cx="350" cy="830" r="19" fill="#253b3c"/><circle cx="342" cy="821" r="7" fill="#dce8df" opacity=".8"/><rect x="390" y="797" width="16" height="8" rx="2" fill="#d2bd84"/>`,
    extras: ""
  },
  {
    file: "port_yanzhi.svg", kind: "man", skin: "#e9c9aa", shadow: "#c89f7d",
    hair: "#26221f", hairLight: "#51473d", cloth: "#252d35", clothLight: "#404a51",
    iris: "#514337", eye: "#f5eee2", blush: "#ae7465", ornament: "#b69b68",
    hairBack: `<path d="M218 328c-17-142 38-216 132-216s149 74 132 216l-13 93-33-76H264l-33 76z" fill="url(#hair)"/>`,
    hairFront: `<path d="M222 283c15-111 63-158 132-158 71 0 119 48 130 158-24-38-48-59-76-63-22-32-53-37-79-11-34-12-76 9-107 74z" fill="url(#hair)"/><path d="M269 170c39-32 89-39 130-20 27 13 48 38 63 70" fill="none" stroke="#635749" stroke-width="8" opacity=".55" stroke-linecap="round"/>`,
    ornamentSvg: "",
    outfit: `<path d="M263 610l87 119 87-119 53 33-49 90 43 267H216l43-267-49-90z" fill="#e6e2d7"/><path d="M350 726l-24 46 24 30 24-30z" fill="#5c3031"/><path d="M263 641l87 88-38 27-68-87zM437 641l-87 88 38 27 68-87z" fill="#293139"/><path d="M273 889h154" stroke="#586067" stroke-width="3"/>`,
    props: "",
    extras: `<g fill="none" stroke="#b59b68" stroke-width="4"><rect x="256" y="306" width="86" height="51" rx="17" fill="#d7e5df" fill-opacity=".08"/><rect x="358" y="306" width="86" height="51" rx="17" fill="#d7e5df" fill-opacity=".08"/><path d="M342 330q8-7 16 0M256 321l-21-7m209 7 21-7"/></g><path d="M322 401q14-7 28 1 14-8 28-1-12 15-28 10-16 5-28-10z" fill="#59483a"/><path d="M350 596v128" stroke="#b49e6c" stroke-width="2" opacity=".55"/>`
  },
  {
    file: "port_liu.svg", kind: "woman", skin: "#f1d5bc", shadow: "#d7ae91",
    hair: "#211719", hairLight: "#5b3e3d", cloth: "#512833", clothLight: "#81414a",
    iris: "#623c3b", eye: "#faf0e7", blush: "#c77678", ornament: "#d0b477",
    hairBack: `<path d="M204 350c-12-169 47-252 146-252s158 83 146 252l-9 206-41-63H254l-41 63z" fill="url(#hair)"/><ellipse cx="350" cy="122" rx="49" ry="38" fill="#261b1c"/>`,
    hairFront: `<path d="M207 306c8-131 58-194 143-194 88 0 137 67 143 194-26-41-50-63-76-63-22 25-47 31-69 13-27-21-49-20-72 0-23-11-48 5-69 50z" fill="url(#hair)"/><path d="M215 294c-1 67 5 139 20 189l30-8c-17-53-19-108-13-164zM485 294c1 67-5 139-20 189l-30-8c17-53 19-108 13-164z" fill="#1e1516"/><path d="M267 168c42-36 104-42 153-14M247 233c20-29 42-46 66-55" fill="none" stroke="#765151" stroke-width="8" opacity=".55" stroke-linecap="round"/>`,
    ornamentSvg: `<path d="M414 179l76-32" stroke="#c6a85f" stroke-width="5" stroke-linecap="round"/><path d="M490 143l11-12 10 13-10 14z" fill="#a84951"/><circle cx="501" cy="145" r="4" fill="#f3d996"/><circle cx="217" cy="405" r="7" fill="#eee7d7"/><circle cx="483" cy="405" r="7" fill="#eee7d7"/>`,
    outfit: `<path d="M257 609q93 30 186 0l44 64-37 227H250l-37-227z" fill="url(#cloth)"/><path d="M299 597q51 31 102 0v67q-51 25-102 0z" fill="#713541"/><path d="M299 636q51 27 102 0" fill="none" stroke="#d3b46d" stroke-width="3"/><path d="M350 664l-72 78 28 19 57-63 57 63 28-19z" fill="#712f39"/><path d="M272 708q78 23 156 0" fill="none" stroke="#c99775" stroke-width="2" opacity=".5"/><path d="M350 772v105m-8-77h16m-16 29h16" stroke="#c8a960" stroke-width="3"/>`,
    props: "",
    extras: ""
  },
  {
    file: "port_fubo.svg", kind: "elder", skin: "#dfc09e", shadow: "#bd9877",
    hair: "#8d8a82", hairLight: "#c7c1b4", cloth: "#44463f", clothLight: "#68685c",
    iris: "#554438", eye: "#f0e8da", blush: "#a77a64", ornament: "#ad9d76",
    hairBack: `<path d="M207 329c-14-148 40-226 143-226s157 78 143 226l-10 87-39-69H256l-39 69z" fill="url(#hair)"/>`,
    hairFront: `<path d="M220 288c12-108 57-160 130-160s119 52 130 160c-29-40-57-57-84-52-30-29-62-29-91-4-31-7-61 8-85 56z" fill="url(#hair)"/><path d="M240 214q42-55 104-57m15 0q59 7 94 52" fill="none" stroke="#ddd7c9" stroke-width="7" opacity=".55" stroke-linecap="round"/>`,
    ornamentSvg: "",
    outfit: `<path d="M258 604q92 35 184 0l52 67-42 229H248l-42-229z" fill="url(#cloth)"/><path d="M303 594l47 67 47-67 28 26-75 114-75-114z" fill="#56574d"/><path d="M350 708v171m-10-105h20m-20 36h20" stroke="#292923" stroke-width="4"/><path d="M231 841q119 34 238 0" fill="none" stroke="#898678" stroke-width="3" opacity=".5"/>`,
    props: `<path d="M430 704l75-88" stroke="#312d24" stroke-width="5"/><path d="M484 594h37l-4 60h-29z" fill="#39352b" stroke="#8f7850" stroke-width="3"/><path d="M488 594q15-24 29 0" fill="none" stroke="#8f7850" stroke-width="3"/><path d="M502 656v26" stroke="#9e6843" stroke-width="3"/>`,
    extras: `<path d="M306 350q20 13 39 2m10-1q19 11 39-2" stroke="#a27e61" stroke-width="3" fill="none" opacity=".7"/><path d="M311 388q18 11 34 4m10-4q16 7 34-4" stroke="#b18c6f" stroke-width="2" fill="none"/>`
  },
  {
    file: "port_jingren.svg", kind: "doctor", skin: "#e8c7a6", shadow: "#c79e7b",
    hair: "#302922", hairLight: "#5c4c3b", cloth: "#35352f", clothLight: "#514f45",
    iris: "#594331", eye: "#f6eee1", blush: "#ad7764", ornament: "#a99468",
    hairBack: `<path d="M218 321c-12-131 38-203 132-203s144 72 132 203l-14 83-34-62H266l-34 62z" fill="url(#hair)"/>`,
    hairFront: `<path d="M226 280c14-106 57-155 124-155 74 0 117 49 129 155-22-33-47-51-72-49-25-27-51-29-76-8-39-8-76 8-105 57z" fill="url(#hair)"/><path d="M263 176c31-28 86-42 133-21 25 11 43 29 57 53" fill="none" stroke="#75634d" stroke-width="7" opacity=".45" stroke-linecap="round"/>`,
    ornamentSvg: "",
    outfit: `<path d="M258 609q92 26 184 0l53 65-42 226H247l-42-226z" fill="url(#cloth)"/><path d="M303 597l47 69 47-69 39 31-86 143-86-143z" fill="#e2ddd0"/><path d="M332 628l18 42 18-42 12 67-30 38-30-38z" fill="#46524b"/><path d="M256 650l74 47-24 28-60-44m198-31-74 47 24 28 60-44" fill="#33342e"/><path d="M350 748v129" stroke="#85806d" stroke-width="2"/>`,
    props: `<path d="M430 728l57-82" stroke="#2a2823" stroke-width="6"/><rect x="468" y="605" width="72" height="91" rx="10" fill="#302b24" stroke="#83714e" stroke-width="4"/><path d="M481 625h46m-46 14h39" stroke="#b8a77c" stroke-width="3" opacity=".7"/>`,
    extras: `<g fill="none" stroke="#a8946c" stroke-width="4"><circle cx="296" cy="331" r="39" fill="#dce9e5" fill-opacity=".08"/><circle cx="406" cy="331" r="39" fill="#dce9e5" fill-opacity=".08"/><path d="M335 331q15-9 32 0m-110-6-21-6m209 6 21-6"/></g><path d="M320 402q14-7 30 0 16-7 30 0-12 15-30 10-18 5-30-10z" fill="#534638"/>`
  },
  {
    file: "port_yuzan.svg", kind: "mystery", skin: "#ead2bd", shadow: "#c9ab93",
    hair: "#222b2c", hairLight: "#526064", cloth: "#aab9b4", clothLight: "#d2d9cf",
    iris: "#526c68", eye: "#f8f2e9", blush: "#aa827d", ornament: "#9daea7",
    hairBack: `<path d="M205 337c-17-160 47-244 145-244s162 84 145 244l-9 176-44-44H258l-44 44z" fill="url(#hair)"/>`,
    hairFront: `<path d="M210 310c8-127 55-192 140-192s132 65 140 192c-22-39-42-57-62-58l-9 35-20-32-21 35-28-35-27 35-18-35-14 32-19-35c-21 1-41 19-62 58z" fill="url(#hair)"/><path d="M214 301c-4 69 2 129 17 184l29-8c-16-56-18-108-12-164zm272 0c4 69-2 129-17 184l-29-8c16-56 18-108 12-164z" fill="#1a2223"/><path d="M266 175q60-37 119-17m-143 77q16-30 38-47m140-27q25 12 42 39" fill="none" stroke="#607174" stroke-width="7" opacity=".55" stroke-linecap="round"/>`,
    ornamentSvg: "",
    outfit: `<path d="M259 606q91 34 182 0l52 68-42 226H249l-42-226z" fill="url(#cloth)"/><path d="M302 594h96v57q-48 25-96 0z" fill="#c2cbc3"/><path d="M302 640q48 26 96 0m-48 16-74 82 28 18 46-54 46 54 28-18z" fill="none" stroke="#8e9c96" stroke-width="3"/><path d="M350 664l-12 19 12 18 12-18z" fill="#778984"/><path d="M350 739v143m-8-104h16m-16 35h16" stroke="#85948d" stroke-width="3"/>`,
    props: "",
    extras: `<path d="M268 350q25 13 47 3m71-3q23 10 46-3" stroke="#b29480" stroke-width="2" fill="none" opacity=".55"/>`
  }
];

function svg(p) {
  const isElder = p.kind === "elder";
  const face = isElder
    ? `<path d="M232 284c0-91 44-143 118-143s118 52 118 143v73c0 78-49 133-118 141-69-8-118-63-118-141z" fill="url(#skin)"/>`
    : `<path d="M232 279c0-94 45-147 118-147s118 53 118 147l-2 58c-2 47-25 85-54 111-19 17-40 27-62 31-22-4-43-14-62-31-29-26-52-64-54-111z" fill="url(#skin)"/>`;
  const ears = `<ellipse cx="229" cy="337" rx="15" ry="29" fill="url(#skin)"/><ellipse cx="471" cy="337" rx="15" ry="29" fill="url(#skin)"/><path d="M226 329q9 2 7 13m241-13q-9 2-7 13" fill="none" stroke="#b98468" stroke-width="2.5" opacity=".48"/>`;
  const eyes = isElder
    ? `<path d="M267 329q29-21 59 0-30 22-59 0zm107 0q30-21 59 0-30 22-59 0z" fill="url(#eyeWhite)"/><ellipse cx="297" cy="329" rx="11" ry="13" fill="url(#iris)"/><ellipse cx="403" cy="329" rx="11" ry="13" fill="url(#iris)"/><ellipse cx="297" cy="332" rx="4.5" ry="7" fill="#15100d"/><ellipse cx="403" cy="332" rx="4.5" ry="7" fill="#15100d"/><circle cx="301" cy="324" r="3.5" fill="#fff"/><circle cx="407" cy="324" r="3.5" fill="#fff"/><path d="M264 329q31-25 64 0m44 0q31-25 64 0" fill="none" stroke="#625345" stroke-width="4" stroke-linecap="round"/><path d="M269 350q27 8 53 2m52-2q27 6 53-2" fill="none" stroke="#ae876d" stroke-width="2.5" opacity=".42"/>`
    : `<path d="M260 329q32-24 67 0-34 23-67 0zm103 0q35-24 67 0-35 23-67 0z" fill="url(#eyeWhite)"/><ellipse cx="294" cy="329" rx="15" ry="18" fill="url(#iris)"/><ellipse cx="406" cy="329" rx="15" ry="18" fill="url(#iris)"/><ellipse cx="294" cy="333" rx="7" ry="12" fill="#14100d"/><ellipse cx="406" cy="333" rx="7" ry="12" fill="#14100d"/><ellipse cx="289" cy="321" rx="5.5" ry="7" fill="#fff"/><ellipse cx="401" cy="321" rx="5.5" ry="7" fill="#fff"/><circle cx="300" cy="336" r="2.5" fill="#e4ede8" opacity=".8"/><circle cx="412" cy="336" r="2.5" fill="#e4ede8" opacity=".8"/><path d="M258 327q33-27 70 0m33 0q37-27 70 0" fill="none" stroke="#342823" stroke-width="4.5" stroke-linecap="round"/><path d="M266 314l-6-6m70 5 6-7m38 7-6-7m70 8 7-6" stroke="#332722" stroke-width="2.2" stroke-linecap="round"/>`;
  const brows = isElder
    ? `<path d="M270 291q26-11 53-2m54 0q27-9 53 2" fill="none" stroke="#888176" stroke-width="4.5" stroke-linecap="round"/>`
    : `<path d="M266 287q28-13 57-3m54 0q29-10 57 3" fill="none" stroke="#3b2d26" stroke-width="4.5" stroke-linecap="round"/>`;
  const faceMarks = isElder
    ? `<path d="M280 242q70-17 140 0M291 252q58-13 118 0M278 378q19 14 43 7m58-7q24 7 43-7" fill="none" stroke="#ae876d" stroke-width="2.5" opacity=".48"/><path d="M321 404q15-8 29 0 14-8 29 0-13 11-29 8-16 3-29-8z" fill="#9c8b7b"/>`
    : `<ellipse cx="274" cy="368" rx="18" ry="7" fill="${p.blush}" opacity=".11"/><ellipse cx="426" cy="368" rx="18" ry="7" fill="${p.blush}" opacity=".11"/><path d="M350 337c-2 10-7 22-7 31q7 5 14 0" fill="none" stroke="#b8876e" stroke-width="2.4" stroke-linecap="round"/><path d="M347 339q3-5 6 0" fill="none" stroke="#f8e3cf" stroke-width="2" opacity=".7"/>`;
  const mouth = isElder
    ? `<path d="M330 425q20 5 40 0" fill="none" stroke="#966c5a" stroke-width="3.5" stroke-linecap="round"/>`
    : `<path d="M328 410q10-4 22 0 12-4 22 0-10 9-22 8-12 1-22-8z" fill="#a8605d" opacity=".82"/><path d="M337 417q13 4 26 0" fill="none" stroke="#e6a99a" stroke-width="2" opacity=".75"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 1000">
<defs>
 <linearGradient id="skin" x1=".15" y1="0" x2=".8" y2="1"><stop stop-color="${p.skin}"/><stop offset=".58" stop-color="${p.skin}"/><stop offset="1" stop-color="${p.shadow}"/></linearGradient>
 <linearGradient id="hair" x1=".1" y1="0" x2=".8" y2="1"><stop stop-color="${p.hairLight}"/><stop offset=".3" stop-color="${p.hair}"/><stop offset=".72" stop-color="${p.hair}"/><stop offset="1" stop-color="#111416"/></linearGradient>
 <linearGradient id="cloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.clothLight}"/><stop offset=".45" stop-color="${p.cloth}"/><stop offset="1" stop-color="#111718"/></linearGradient>
 <linearGradient id="eyeWhite" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffaf1"/><stop offset="1" stop-color="#d8cfc0"/></linearGradient>
 <radialGradient id="iris" cx=".35" cy=".28" r=".8"><stop stop-color="#c1a17a"/><stop offset=".24" stop-color="${p.iris}"/><stop offset=".75" stop-color="${p.iris}"/><stop offset="1" stop-color="#211713"/></radialGradient>
 <radialGradient id="halo"><stop stop-color="${p.clothLight}" stop-opacity=".18"/><stop offset="1" stop-color="${p.clothLight}" stop-opacity="0"/></radialGradient>
 <filter id="shadow" x="-.3" y="-.2" width="1.6" height="1.6"><feGaussianBlur stdDeviation="17"/></filter>
 <filter id="soft"><feGaussianBlur stdDeviation="30"/></filter>
</defs>
<ellipse cx="350" cy="870" rx="260" ry="110" fill="url(#halo)"/>
<ellipse cx="350" cy="944" rx="230" ry="28" fill="#020606" opacity=".22" filter="url(#soft)"/>
${p.hairBack}
<path d="M107 1000c17-228 102-363 243-363s226 135 243 363z" fill="#030707" opacity=".32" filter="url(#shadow)"/>
<path d="M95 1000c13-215 104-382 255-382s242 167 255 382z" fill="url(#cloth)"/>
<g transform="translate(0,-50)">${p.outfit}</g>
<path d="M311 438v96q39 30 78 0v-96z" fill="url(#skin)"/>
<path d="M311 438h78v38q-39 25-78 0z" fill="${p.shadow}" opacity=".36"/>
${face}
${ears}
<path d="M234 256c10-77 49-117 116-121-55 15-85 52-95 110z" fill="#fff" opacity=".11"/>
<path d="M239 352c7 56 24 91 47 113-28-13-45-39-49-75zM461 352c-7 56-24 91-47 113 28-13 45-39 49-75z" fill="#8e6354" opacity=".075"/>
${p.hairFront}
${p.ornamentSvg}
${brows}
${eyes}
${faceMarks}
${mouth}
${p.extras}
<g transform="translate(0,-50)">${p.props}</g>
<path d="M250 659q-22 104-9 232m209-232q22 104 9 232" fill="none" stroke="#fff" stroke-width="3" opacity=".08"/>
</svg>`;
}

for (const p of people) {
  fs.writeFileSync(path.join(__dirname, p.file), svg(p), "utf8");
}
console.log(`Redrew ${people.length} portraits`);
