(() => {
  let serial = 0;
  function random(seed) {
    let n = seed;
    return () => ((n = (n * 1664525 + 1013904223) >>> 0) / 4294967296);
  }
  function dots(seed, count, cx, cy, rx, ry, colors, size) {
    const r = random(seed);
    return Array.from({length: count}, () => {
      const a = r() * Math.PI * 2, d = Math.sqrt(r());
      const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
      return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(size * (.65 + r() * .6)).toFixed(1)}" ry="${(size * .37).toFixed(1)}" fill="${colors[Math.floor(r()*colors.length)]}" transform="rotate(${Math.round(r()*180)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }).join("");
  }
  const plate = `<ellipse cx="120" cy="91" rx="92" ry="45" fill="#142b25" opacity=".24"/>
    <ellipse cx="120" cy="83" rx="91" ry="45" fill="url(#plate)" stroke="#fff" stroke-width="2"/>
    <ellipse cx="120" cy="82" rx="72" ry="33" fill="#e5e6d9" stroke="#c8cdbd" stroke-width="1.5"/>`;
  const herbs = dots(22, 45, 120, 80, 60, 26, ["#317139","#649344","#245b31"], 2.8);
  const rice = (dark) => dots(dark ? 34 : 18, 420, 110, 81, 53, 25,
    dark ? ["#a66931","#c68b45","#e3b36b","#865326"] : ["#f4d99a","#fff0bc","#d9a85d","#eee0aa"], 3.7);
  function art(id) {
    const key = ++serial;
    let body = "", bg = "#b9d1b8";
    if (id === 0) {
      bg = "#b9d2c0";
      body = plate + rice(false) + `<g transform="rotate(-18 151 75)">
        <path d="M143 64 Q150 49 166 54 Q181 61 175 77 Q170 91 153 89 L142 83Z" fill="url(#roast)" stroke="#77401d" stroke-width="2"/>
        <path d="M144 72 L129 80 Q121 82 124 88 Q130 94 136 87 L151 81Z" fill="#efd7a1" stroke="#a98251" stroke-width="2"/>
        <path d="M151 65 Q162 59 169 66 M150 72 Q161 66 170 72 M151 79 Q160 74 166 78" fill="none" stroke="#6e381c" stroke-width="2.8" stroke-linecap="round"/>
      </g>` + dots(7,30,161,75,14,11,["#e1a34a","#7a471e"],2);
    } else if (id === 1) {
      bg = "#d7c49d";
      body = plate + rice(true) + herbs + Array.from({length:7},(_,i)=>{
        const x=128+(i%3)*13, y=63+Math.floor(i/3)*12;
        return `<path d="M${x} ${y} l12 -3 6 7 -5 8 -13 -2Z" fill="url(#roast)" stroke="#754320" stroke-width="1.5"/>`;
      }).join("");
    } else if (id === 2) {
      bg = "#e1c69e";
      body = plate + [0,1,2].map((v)=>`<g transform="translate(${v*3} ${-v*7})">
        <ellipse cx="118" cy="87" rx="57" ry="26" fill="#a16c34"/>
        <ellipse cx="118" cy="84" rx="57" ry="26" fill="url(#bread)" stroke="#ad7333" stroke-width="1.5"/>
        ${dots(32+v,75,118,84,51,21,["#a46d30","#bd8543","#d49d57","#825424"],3.1)}
      </g>`).join("");
    } else if (id === 3) {
      bg = "#e1c1a2";
      const r=random(19);
      body = plate + Array.from({length:32},(_,i)=>{
        const x=72+r()*88, y=59+r()*36, angle=-40+r()*80;
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="29" height="6" rx="2" fill="url(#bread)" stroke="#b97727" stroke-width=".8" transform="rotate(${angle.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
      }).join("");
    } else if (id === 4) {
      bg = "#c2d0a8";
      body = `<ellipse cx="120" cy="116" rx="64" ry="13" fill="#40543a" opacity=".25"/>
        <path d="M65 98 Q65 116 83 119 H157 Q176 116 176 98Z" fill="url(#bread)" stroke="#a4662d" stroke-width="2"/>
        <path d="M65 94 Q79 87 92 93 T119 92 T146 93 T176 90 L174 102 Q159 108 145 102 T118 105 T91 102 T65 103Z" fill="#713b24"/>
        <path d="M66 88 L175 87 167 96 147 95 132 101 115 94 91 97 70 94Z" fill="#f6c43d"/>
        <path d="M65 84 Q79 78 96 85 T128 83 T154 84 T176 82 L174 91 Q154 96 140 90 T110 91 T85 91 T65 89Z" fill="#4b893e"/>
        <path d="M68 78 Q120 72 174 78 L173 85 Q120 89 68 84Z" fill="#c74632"/>
        <path d="M63 77 Q65 39 119 36 Q173 38 177 77 Q125 85 63 77Z" fill="url(#bread)" stroke="#a9672f" stroke-width="2"/>
        ${dots(42,34,120,57,43,13,["#f9e1a4","#fff0b8"],2.2)}`;
    } else if (id === 5) {
      bg = "#cbbbad";
      body = `<ellipse cx="116" cy="106" rx="67" ry="26" fill="#54443b" opacity=".23"/>
        <ellipse cx="114" cy="101" rx="66" ry="26" fill="url(#plate)"/>
        <path d="M158 58 C199 49 200 91 160 94 L156 83 C179 80 183 65 158 70Z" fill="#f9f5e9" stroke="#bdbeae" stroke-width="2"/>
        <path d="M65 61 Q68 108 112 110 Q155 108 163 61Z" fill="url(#plate)" stroke="#b6b9a9" stroke-width="2"/>
        <ellipse cx="114" cy="61" rx="49" ry="19" fill="#fff8e7"/>
        <ellipse cx="114" cy="61" rx="43" ry="15" fill="#9e5421"/>
        <ellipse cx="113" cy="60" rx="34" ry="10" fill="#bd793b"/>
        <path d="M96 30 Q88 22 98 15 M119 30 Q111 22 121 15 M140 32 Q133 24 141 18" fill="none" stroke="#fff8e8" opacity=".8" stroke-width="3" stroke-linecap="round"/>`;
    } else if (id === 6) {
      bg = "#e2c995";
      body = `<ellipse cx="119" cy="124" rx="45" ry="11" fill="#6f5c39" opacity=".22"/>
        <path d="M84 35 L93 118 Q119 130 146 118 L155 35Z" fill="#f4f6e8" opacity=".75" stroke="#fff" stroke-width="2"/>
        <path d="M88 54 L96 115 Q119 125 143 115 L151 54Z" fill="url(#juice)"/>
        <ellipse cx="119" cy="54" rx="31" ry="9" fill="#f8b741"/>
        <ellipse cx="119" cy="35" rx="35" ry="11" fill="none" stroke="#fff" stroke-width="3"/>
        <path d="M127 63 L138 19 151 14" fill="none" stroke="#f6eee0" stroke-width="5" stroke-linecap="round"/>
        <path d="M97 66 L102 107" stroke="#fff" stroke-width="4" opacity=".45" stroke-linecap="round"/>
        <circle cx="163" cy="37" r="17" fill="#f38d27" stroke="#ffe097" stroke-width="3"/>
        <path d="M163 21 V53 M147 37 H179 M152 26 L174 48 M152 48 L174 26" stroke="#ffe097" stroke-width="2"/>`;
    } else {
      bg = "#b3cdd1";
      body = `<ellipse cx="120" cy="126" rx="37" ry="10" fill="#3b6673" opacity=".22"/>
        <path d="M108 27 H132 V39 Q132 44 140 52 Q147 59 147 72 V115 Q146 127 120 129 Q94 127 93 115 V72 Q93 59 100 52 Q108 44 108 39Z" fill="url(#water)" stroke="#7ba4b0" stroke-width="2"/>
        <rect x="106" y="17" width="28" height="15" rx="4" fill="#36769a"/>
        <path d="M108 22 H132 M108 26 H132" stroke="#78aeca" stroke-width="1.5"/>
        <path d="M94 75 Q120 81 146 75 V96 Q120 102 94 96Z" fill="#5a9db7" opacity=".8"/>
        <path d="M103 60 Q99 67 100 112" stroke="#fff" opacity=".65" fill="none" stroke-width="4" stroke-linecap="round"/>
        <path d="M99 105 Q120 112 141 105 M99 114 Q120 121 141 114" stroke="#83b1c0" fill="none" stroke-width="2"/>`;
    }
    return `<svg class="food-art" viewBox="0 0 240 150" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg${key}" x2=".9" y2="1"><stop stop-color="${bg}"/><stop offset="1" stop-color="${bg}" stop-opacity=".75"/></linearGradient>
        <radialGradient id="plate${key}" cx=".4" cy=".25" r=".8"><stop stop-color="#fffef4"/><stop offset=".72" stop-color="#f2eddf"/><stop offset="1" stop-color="#c8c9b8"/></radialGradient>
        <linearGradient id="bread${key}" x2=".35" y2="1"><stop stop-color="#f8d995"/><stop offset=".5" stop-color="#e6ad59"/><stop offset="1" stop-color="#ba7835"/></linearGradient>
        <linearGradient id="roast${key}" x2=".7" y2="1"><stop stop-color="#df9a43"/><stop offset=".55" stop-color="#ad6229"/><stop offset="1" stop-color="#76401e"/></linearGradient>
        <linearGradient id="juice${key}" x2="1" y2=".3"><stop stop-color="#ef9b27"/><stop offset=".5" stop-color="#ffc557"/><stop offset="1" stop-color="#df7920"/></linearGradient>
        <linearGradient id="water${key}" x2="1" y2=".2"><stop stop-color="#b7dce5"/><stop offset=".45" stop-color="#e3f4f4"/><stop offset="1" stop-color="#91bfcd"/></linearGradient>
      </defs>
      <rect width="240" height="150" rx="12" fill="url(#bg${key})"/>
      <path d="M0 120 L240 40 M0 138 L240 58 M0 102 L240 22" stroke="#fff" opacity=".09" stroke-width="2"/>
      ${body.replace(/url\(#(plate|bread|roast|juice|water)\)/g, (_, name) => `url(#${name}${key})`)}
    </svg>`;
  }
  window.foodPicture = art;
})();
