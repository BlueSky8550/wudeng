/* 由沈知微模板生成其余水墨剪影立绘 */
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'assets');
const base = fs.readFileSync(path.join(dir, 'port_zhiwei.svg'), 'utf8');

function wrap(name, inner) {
  return `<!--${name}_START-->\n${inner}\n<!--${name}_END-->`;
}
function replaceBlock(svg, name, inner) {
  const re = new RegExp(`<!--${name}_START-->[\\s\\S]*?<!--${name}_END-->`);
  if (!re.test(svg)) throw new Error('missing block ' + name);
  return svg.replace(re, wrap(name, inner));
}

const chars = {
  yanzhi: {
    bodyFill: '#0b0f12',
    lip: '#7a4a42',
    neck: '#b99a7a',
    clothes: String.raw`
<g filter="url(#ink)">
  <path d="M310,552 C338,536 396,536 420,552 L420,592 C392,576 340,576 310,592 Z" fill="#10141a" stroke="#050708" stroke-width="2"/>
</g>
<path d="M312,554 C342,538 394,538 418,554" fill="none" stroke="#cfc6b2" stroke-width="2" opacity=".32" filter="url(#soft2)"/>
<path d="M320,586 L350,660 L380,586 L396,596 L350,700 L304,596 Z" fill="#cfc6b2" opacity=".12" filter="url(#ink)"/>
<path d="M320,586 L350,660 L380,586" fill="none" stroke="#cfc6b2" stroke-width="1.5" opacity=".28"/>
<path d="M344,700 L360,700 L356,752 L348,752 Z" fill="#5a2b2b" opacity=".5"/>
<path d="M304,596 L350,700 L330,820" fill="none" stroke="#1b2228" stroke-width="4" opacity=".8" filter="url(#brush)"/>
<path d="M396,596 L350,700 L370,820" fill="none" stroke="#1b2228" stroke-width="4" opacity=".7" filter="url(#brush)"/>`,
    hairBack: String.raw`
<g filter="url(#brush)">
  <path d="M330,150 C292,156 264,182 248,216 C232,252 226,300 230,344 C232,372 238,396 246,414 C252,426 262,422 262,410 C256,380 254,350 258,318 C264,272 280,230 310,200 C320,188 326,168 330,150 Z" fill="#050807"/>
</g>
<g fill="none" stroke="#39433e" stroke-width="2" opacity=".22" stroke-linecap="round" filter="url(#brush)">
  <path d="M262,236 C252,274 250,314 254,350"/>
  <path d="M280,198 C268,236 264,280 266,318"/>
</g>`,
    hairFront: String.raw`
<g filter="url(#brush)">
  <path d="M344,136 C304,142 274,166 256,202 C278,194 298,192 316,198 C304,216 300,234 304,252 C320,230 340,216 360,212 C348,192 346,166 344,136 Z" fill="#060a09"/>
  <path d="M352,150 C344,186 344,222 352,252 C356,268 362,280 370,290 C364,256 362,220 366,186 C368,168 362,158 352,150 Z" fill="#060a09"/>
  <path d="M316,250 C310,280 310,312 316,340 C320,354 328,352 328,338 C324,310 326,280 334,256 Z" fill="#060a09"/>
</g>
<g fill="none" stroke="#6f6355" stroke-width="3" opacity=".4" stroke-linecap="round" filter="url(#brush)">
  <path d="M300,172 C322,156 350,146 374,148"/>
  <path d="M282,198 C300,182 318,170 336,164"/>
</g>`,
    accessory: String.raw`
<g fill="none" stroke="#8f7a52" stroke-width="2.6" opacity=".9">
  <circle cx="402" cy="307" r="30" fill="#cfe0de" fill-opacity=".04"/>
  <path d="M372,305 C384,298 400,298 412,304"/>
  <path d="M430,304 L346,296"/>
  <path d="M432,300 C438,298 440,300 440,304"/>
</g>`,
    extra: ''
  },

  liu: {
    bodyFill: '#140a0d',
    lip: '#8e2f36',
    neck: '#c8ab86',
    clothes: String.raw`
<g filter="url(#ink)">
  <path d="M308,548 C336,530 398,530 422,548 L422,600 C394,582 338,582 308,600 Z" fill="#1a0d11" stroke="#070406" stroke-width="2"/>
</g>
<path d="M310,550 C340,534 396,534 420,550" fill="none" stroke="#d9cfb8" stroke-width="2" opacity=".32" filter="url(#soft2)"/>
<circle cx="352" cy="570" r="3" fill="#c9a86a" opacity=".7"/>
<circle cx="352" cy="592" r="3" fill="#c9a86a" opacity=".55"/>
<path d="M352,596 C382,626 400,684 402,760" fill="none" stroke="#2a1118" stroke-width="3" opacity=".85" filter="url(#brush)"/>
<path d="M374,636 L392,646" stroke="#c9a86a" stroke-width="1.6" opacity=".5"/>`,
    hairBack: String.raw`
<g filter="url(#brush)">
  <circle cx="250" cy="176" r="46" fill="#050807"/>
  <path d="M342,132 C296,136 262,164 244,204 C220,258 214,330 222,400 C228,456 242,510 262,560 C268,574 278,570 278,556 C266,500 260,430 264,364 C268,300 280,238 310,194 C322,176 334,160 342,132 Z" fill="#050807"/>
</g>
<g fill="none" stroke="#39433e" stroke-width="2" opacity=".2" stroke-linecap="round" filter="url(#brush)">
  <path d="M232,160 C244,146 258,140 272,140"/>
  <path d="M266,208 C252,266 248,336 252,404"/>
</g>`,
    hairFront: String.raw`
<g filter="url(#brush)">
  <path d="M344,130 C302,138 272,166 254,204 C276,196 296,194 314,198 C302,216 298,234 302,252 C318,230 338,216 358,212 C346,192 342,166 344,130 Z" fill="#060a09"/>
  <path d="M352,146 C338,188 330,230 334,270 C338,296 350,314 366,326 C356,288 354,244 360,204 C362,182 358,162 352,146 Z" fill="#060a09"/>
  <path d="M314,246 C302,292 298,342 304,386 C308,408 320,410 324,388 C318,346 320,298 332,258 Z" fill="#060a09"/>
</g>
<g fill="none" stroke="#6f6355" stroke-width="3" opacity=".4" stroke-linecap="round" filter="url(#brush)">
  <path d="M304,168 C328,152 356,142 382,146"/>
  <path d="M284,198 C302,180 322,168 340,162"/>
</g>
<path d="M304,182 L384,158" stroke="#d3b273" stroke-width="3.6" stroke-linecap="round" opacity=".8"/>
<circle cx="386" cy="156" r="6" fill="#8e2f2f" stroke="#5f1e1e" stroke-width="1.2"/>`,
    accessory: String.raw`
<path d="M326,360 L326,370" stroke="#c9a86a" stroke-width="1.6"/>
<circle cx="326" cy="376" r="5" fill="#efe6d0" opacity=".85"/>
<circle cx="430" cy="360" r="1.6" fill="#3a1f1a" opacity=".7"/>`,
    extra: ''
  },

  fubo: {
    bodyFill: '#0e0f0c',
    lip: '#7a574c',
    neck: '#8a6f55',
    clothes: String.raw`
<g filter="url(#ink)">
  <path d="M308,550 C336,534 398,534 422,550 L422,596 C394,580 338,580 308,596 Z" fill="#14150f" stroke="#060704" stroke-width="2"/>
</g>
<path d="M310,552 C340,536 396,536 420,552" fill="none" stroke="#cfc6b2" stroke-width="2" opacity=".28" filter="url(#soft2)"/>
<circle cx="352" cy="572" r="3" fill="#2a2b23"/>
<circle cx="352" cy="594" r="3" fill="#2a2b23"/>
<path d="M352,596 C370,650 380,740 382,860" fill="none" stroke="#1e2019" stroke-width="3" opacity=".65"/>`,
    hairBack: String.raw`
<g filter="url(#brush)">
  <path d="M330,150 C292,156 264,182 248,216 C232,252 226,300 230,344 C232,366 238,386 246,400 C252,410 262,406 262,394 C256,368 254,342 258,314 C264,270 280,232 310,204 C320,192 326,170 330,150 Z" fill="#1b1b17"/>
</g>
<g fill="none" stroke="#8a8578" stroke-width="2.4" opacity=".45" stroke-linecap="round" filter="url(#brush)">
  <path d="M262,236 C252,274 250,314 254,350"/>
  <path d="M280,198 C268,236 264,280 266,318"/>
</g>`,
    hairFront: String.raw`
<g filter="url(#brush)">
  <path d="M344,140 C306,146 278,168 260,202 C280,194 300,192 318,198 C308,214 304,230 308,246 C322,226 340,214 358,210 C348,192 346,166 344,140 Z" fill="#1b1b17"/>
  <path d="M352,154 C346,184 346,214 354,240 C358,254 364,266 372,276 C366,246 364,214 368,186 C370,170 362,160 352,154 Z" fill="#1b1b17"/>
</g>
<g fill="none" stroke="#807c70" stroke-width="2.6" opacity=".35" stroke-linecap="round" filter="url(#brush)">
  <path d="M300,172 C322,158 348,150 370,152"/>
</g>`,
    accessory: String.raw`
<path d="M428,372 C436,368 444,370 448,376" fill="none" stroke="#9a9588" stroke-width="3" opacity=".6" stroke-linecap="round"/>
<path d="M404,462 C416,472 424,490 420,512 C416,532 404,544 394,548 C392,530 398,512 400,494 C402,478 398,468 394,460 Z" fill="#3a3a34" opacity=".5" filter="url(#brush)"/>
<path d="M360,360 C368,392 378,420 390,440" fill="none" stroke="#8a8578" stroke-width="3" opacity=".3" stroke-linecap="round"/>
<path d="M382,270 C396,266 412,268 424,274" fill="none" stroke="#8a8578" stroke-width="2" opacity=".4"/>
<path d="M396,398 C408,402 418,410 422,420" fill="none" stroke="#8a8578" stroke-width="2" opacity=".35"/>
<path d="M372,338 C380,344 386,352 388,360" fill="none" stroke="#8a8578" stroke-width="1.8" opacity=".35"/>`,
    extra: ''
  },

  jingren: {
    bodyFill: '#0d0e0b',
    lip: '#7d4f44',
    neck: '#b99a7a',
    clothes: String.raw`
<g filter="url(#ink)">
  <path d="M310,550 C338,534 396,534 420,550 L420,592 C392,576 340,576 310,592 Z" fill="#14130f" stroke="#060604" stroke-width="2"/>
</g>
<path d="M312,552 C342,536 394,536 418,552" fill="none" stroke="#cfc6b2" stroke-width="2" opacity=".3" filter="url(#soft2)"/>
<path d="M320,586 L350,662 L380,586 L396,596 L350,700 L304,596 Z" fill="#cfc6b2" opacity=".1" filter="url(#ink)"/>
<path d="M320,586 L350,662 L380,586" fill="none" stroke="#cfc6b2" stroke-width="1.5" opacity=".26"/>
<path d="M344,700 L360,700 L356,750 L348,750 Z" fill="#3e5046" opacity=".5"/>
<path d="M304,596 L350,700 L332,812" fill="none" stroke="#232119" stroke-width="4" opacity=".8" filter="url(#brush)"/>
<path d="M396,596 L350,700 L368,812" fill="none" stroke="#232119" stroke-width="4" opacity=".7" filter="url(#brush)"/>`,
    hairBack: String.raw`
<g filter="url(#brush)">
  <path d="M330,154 C294,160 268,184 252,216 C236,250 230,296 234,338 C236,360 240,378 246,390 C252,400 260,396 260,384 C254,360 252,336 256,310 C262,268 278,234 308,208 C318,198 326,176 330,154 Z" fill="#050807"/>
</g>
<g fill="none" stroke="#39433e" stroke-width="2" opacity=".2" stroke-linecap="round" filter="url(#brush)">
  <path d="M266,232 C256,270 254,310 258,344"/>
</g>`,
    hairFront: String.raw`
<g filter="url(#brush)">
  <path d="M344,146 C310,150 284,170 266,200 C284,196 302,196 318,202 C310,216 308,232 312,248 C326,230 342,218 358,214 C350,196 348,170 344,146 Z" fill="#050807"/>
  <path d="M352,160 C348,186 350,212 358,236 C362,250 368,262 376,272 C370,244 368,214 372,188 C372,174 364,164 352,160 Z" fill="#050807"/>
</g>
<g fill="none" stroke="#6f6355" stroke-width="2.6" opacity=".3" stroke-linecap="round" filter="url(#brush)">
  <path d="M298,176 C320,162 346,154 368,156"/>
</g>`,
    accessory: String.raw`
<g fill="none" stroke="#6f6047" stroke-width="2.4" opacity=".9">
  <circle cx="402" cy="307" r="34" fill="#cfe0de" fill-opacity=".035"/>
  <path d="M436,305 L346,296"/>
</g>
<path d="M420,374 C430,368 440,370 446,378 C438,382 428,382 422,380 Z" fill="#2f2822" opacity=".75"/>
<path d="M390,390 C400,394 410,396 420,394" fill="none" stroke="#a07b5d" stroke-width="1.6" opacity=".3"/>`,
    extra: ''
  },

  yuzan: {
    bodyFill: '#0b1111',
    lip: '#a5776c',
    neck: '#9a8a76',
    clothes: String.raw`
<g filter="url(#ink)">
  <path d="M308,548 C336,530 398,530 422,548 L422,600 C394,582 338,582 308,600 Z" fill="#141c1b" stroke="#060808" stroke-width="2"/>
</g>
<path d="M310,550 C340,534 396,534 420,550" fill="none" stroke="#cfc6b2" stroke-width="2" opacity=".26" filter="url(#soft2)"/>
<circle cx="352" cy="572" r="2.8" fill="#9aa8a3" opacity=".5"/>
<path d="M352,598 C376,640 390,700 394,780" fill="none" stroke="#2a3836" stroke-width="2.6" opacity=".55"/>`,
    hairBack: String.raw`
<g filter="url(#brush)">
  <path d="M342,130 C298,136 264,164 246,204 C222,258 216,330 224,398 C230,446 242,492 258,528 C264,542 276,538 276,524 C264,482 258,428 262,370 C266,308 280,246 312,200 C324,182 336,160 342,130 Z" fill="#050807"/>
</g>
<g fill="none" stroke="#39433e" stroke-width="2" opacity=".18" stroke-linecap="round" filter="url(#brush)">
  <path d="M268,206 C254,264 250,334 254,400"/>
  <path d="M286,174 C270,230 264,298 266,358"/>
</g>`,
    hairFront: String.raw`
<g filter="url(#brush)">
  <path d="M344,130 C302,138 272,166 254,204 C276,196 294,194 310,198 L310,244 L326,210 L344,248 L360,210 L378,244 L384,204 C366,196 352,170 344,130 Z" fill="#060a09"/>
  <path d="M314,246 C304,290 302,340 308,380 C312,398 322,400 324,380 C318,340 320,296 332,258 Z" fill="#060a09"/>
</g>
<g fill="none" stroke="#6f6355" stroke-width="2.6" opacity=".3" stroke-linecap="round" filter="url(#brush)">
  <path d="M304,166 C326,150 352,140 376,144"/>
</g>`,
    accessory: String.raw`
<ellipse cx="282" cy="420" rx="80" ry="26" fill="#dbe5df" opacity=".06"/>
<ellipse cx="420" cy="470" rx="70" ry="22" fill="#dbe5df" opacity=".05"/>`,
    extra: ''
  }
};

for (const [name, cfg] of Object.entries(chars)) {
  let svg = base;
  svg = replaceBlock(svg, 'CLOTHES', cfg.clothes);
  svg = replaceBlock(svg, 'HAIRBACK', cfg.hairBack);
  svg = replaceBlock(svg, 'HAIRFRONT', cfg.hairFront);
  svg = replaceBlock(svg, 'ACCESSORY', cfg.accessory);
  svg = replaceBlock(svg, 'EXTRA', cfg.extra);
  svg = svg.replace('fill="#0a100e"', `fill="${cfg.bodyFill}"`);
  svg = svg.replace('fill="#6f2f2b"', `fill="${cfg.lip}"`);
  svg = svg.replace('fill="#c8ab86" opacity=".22"', `fill="${cfg.neck}" opacity=".22"`);
  fs.writeFileSync(path.join(dir, `port_${name}.svg`), svg, 'utf8');
  console.log('wrote port_' + name + '.svg', svg.length);
}
