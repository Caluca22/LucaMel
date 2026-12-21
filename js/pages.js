/**
 * =============================================================
 *  ONZE DAGEN — Pagina's Bestand
 *  ────────────────────────────────────────────────────────────
 *  Dit is het enige bestand dat je hoeft aan te passen
 *  om nieuwe pagina's toe te voegen aan de website.
 *
 *  HOE EEN PAGINA TOEVOEGEN:
 *  ─────────────────────────
 *  Voeg een nieuw object toe aan de PAGES array hieronder.
 *  Gebruik het formaat: { date: "YYYY-MM-DD", content: `...html...` }
 *
 *  De datum bepaalt wanneer de pagina zichtbaar wordt.
 *  Je mag pagina's voor toekomstige datums al toevoegen —
 *  ze worden pas zichtbaar op die dag.
 *
 *  START DATUM:
 *  ─────────────
 *  De allereerste pagina (dag 1) staat op START_DATE.
 *  Je kunt dit aanpassen als dat ooit nodig is.
 *
 *  TIPS VOOR CONTENT:
 *  ──────────────────
 *  - Gebruik gewone HTML tags: <h2>, <p>, <em>, <strong>, <img>
 *  - Voor een sierlijke scheidingslijn: <div class="heart-divider">♥ ♥ ♥</div>
 *  - Voor een citaat: <blockquote>tekst</blockquote>
 *  - Je mag ook afbeeldingen toevoegen: <img src="images/foto.jpg" alt="..." />
 *    (zet afbeeldingen in de /images/ map)
 *
 *  VOORBEELD:
 *  ──────────
 *  {
 *    date: "2024-06-14",
 *    content: `
 *      <h2>De eerste dag</h2>
 *      <p>Vandaag begint alles...</p>
 *    `
 *  },
 * =============================================================
 */

// ─── STARTDATUM — dag 1 van jullie verhaal ───────────────────
const START_DATE = "2026-06-14";

// ─── "IK GA OP REIS EN IK NEEM MEE" — lijst ──────────────────
// Voeg hier elke paar weken een nieuw item toe.
//
// - text:     wat er getoond wordt in de lijst zodra het goed is
// - keywords: woorden die ALLEMAAL in haar antwoord moeten staan
//             (matcht ook binnen samengestelde woorden, dus
//             "zonnebrand" matcht ook in "zonnebrandcreme")
// - any:      gebruik dit i.p.v. keywords als er meerdere losse
//             manieren zijn om het juiste antwoord te geven —
//             als 1 van de keyword-sets matcht, is het goed
//             (zie het zonnebrandcrème-voorbeeld hieronder)
//
// Het spel zelf (logica + styling) staat in de pagina van
// 2026-07-02 hieronder, en hoeft niet aangepast te worden.

const REISGAME_ITEMS = [
  {
    text: "Een passievrucht drankje",
    keywords: ["passievrucht"]
  },
  {
    text: "Een rolstoel",
    keywords: ["rolstoel"]
  },
  {
    text: "Een cactus",
    keywords: ["cactus"]
  },
  {
    text: "Een luchtbizon",
    keywords: ["luchtbizon"]
  },
  {
    text: "Een croque-monsieur machine",
    any: [
      ["croque-monsieur"],
      ["croquemonsieur"],
      ["croque monsieur"],
      ["croque-machine"],
      ["croque machine"]
    ]
  },
  {
    text: "Kabouter Philippe, even groot als je duim",
    keywords: ["philippe", "kabouter", "even", "duim"]
  },
  {
    text: "Een Dacia Duster",
    keywords: ["dacia", "duster"]
  },
  {
    text: "Een regenboog",
    keywords: ["regenboog"]
  },
  {
    text: "27 rollen WC papier",
    any: [
      ["27", "wc"],
      ["27", "toiletpapier"]
    ]
  },
  {
    text: "Een toilet groot genoeg voor de luchtbizon",
    any: [
      ["toilet", "luchtbizon"],
      ["wc", "luchtbizon"]
    ]
  },
  {
    text: "STB busticketjes",
    any: [
      ["stb"],
      ["bus", "ticket"],
      ["bus", "kaartje"]
    ]
  },
  {
    text: "Een nagelknipper",
    keywords: ["nagelknipper"]
  },
  {
    text: "Rico",
    keywords: ["rico"]
  },
  {
    text: "Gandalf",
    keywords: ["gandalf"]
  },
  {
    text: "Een barometer",
    keywords: ["barometer"]
  },
  {
    text: "Een gele duikboot",
    keywords: ["gele", "duikboot"]
  },
  {
    text: "Één klein champignonnetje",
    keywords: ["champignon"]
  },
  {
    text: "Louis de kabouter, iets groter dan je duim",
    any: [
      ["louis", "kabouter", "groter"],
      ["lowie", "kabouter", "groter"]
    ]
  },
  {
    text: "Karels crypto",
    keywords: ["karel", "crypto"]
  },
  {
    text: "Een diadeem",
    keywords: ["diadeem"]
  },
  {
    text: "Smeagol",
    any: [
      ["smeagol"],
      ["sméagol"]
    ]
  },
  {
    text: "Een gouden troon",
    keywords: ["troon"]
  },
  {
    text: "Een Chinese vaas",
    keywords: ["vaas"]
  },
  {
    text: "Star Wars: A New Hope",
    keywords: ["star", "wars","new", "hope"]
  },
  {
    text: "Barbie Mariposa",
    keywords: ["barbie", "mariposa"]
  },
  {
    text: "Een ruimtevloot",
    keywords: ["ruimte", "vloot"]
  },
  {
    text: "De noot mi",
    any: [
      ["noot mi"],
      ["nootmi"]
    ]
  },
  {
    text: "Een gezonde dosis zelfreflectie",
    keywords: ["zelfreflectie"]
  },
  {
    text: "Een zwaard",
    keywords: ["zwaard"]
  },
  {
    text: "Een verwarde Japanse man",
    keywords: ["japans", "man"]
  },
  {
    text: "Een tapijt met luipaardprint",
    keywords: ["luipaard"]
  },
  {
    text: "Meer dan je denkt",
    keywords: ["meer dan je denkt"]
  },
  {
    text: "Perenfanta",
    any: [
      ["perenfanta"],
      ["peren", "fanta"]
    ]
  },
  {
    text: "Tia Hellebaut",
    any: [
      ["hellebaut"],
      ["hellebout"]
    ]
  },
  {
    text: "Een lat met een identiteitscrisis",
    keywords: ["lat", "identiteitscrisis"]
  },
  {
    text: "Een depressieve robot",
    keywords: ["robot"]
  },
  {
    text: "Een blauwe handdoek met rode bollen",
    keywords: ["blauw", "rode", "bollen", "handdoek"]
  },
  {
    text: "Een bal",
    keywords: ["bal"]
  },
  {
    text: "Een snoeppot",
    any: [
      ["snoeppot"],
      ["snoep pot"]
    ]
  },
  {
    text: "The Black Pearl",
    keywords: ["black", "pearl"]
  },
  {
    text: "De Koekendoos",
    any: [
      ["koekendoos"],
      ["koeken", "doos"]
    ]
  },
  {
    text: "Bavo",
    keywords: ["bavo"]
  },
  {
    text: 'Een sticker met "hier drukken" erop',
    keywords: ["drukken", "sticker"]
  },
  {
    text: "Een knop die niks met die sticker te maken heeft",
    keywords: ["knop", "sticker"]
  },
  {
    text: "Een hondenfluitje",
    keywords: ["hondenfluitje"]
  },
  {
    text: "Een inktvis met 7 tentakels",
    any: [
      ["inktvis", "7"],
      ["inktvis", "zeven"],
      ["octopus", "7"],
      ["octopus", "zeven"]
    ]
  },
  {
    text: "10 en een halve condoom",
    keywords: ["10", "halve", "condoom"]
  },
  {
    text: "Een blije man met een halve piet",
    keywords: ["blij", "man", "halve"]
  }
];

//---- TEMPLATES ------------------------------------------------

function fotoVanDeDag(file, fotoText="", extraText="") {
  return `
          <h2>Foto van de dag</h2>
          <p>${extraText}</p>
          <img src="images/${file}" title="${fotoText}" style="width: 80%; display: block; margin: 20px auto 0;">
          `
}

function mopVanDeDag(file="", text="") {
  return `
          <h2>Mop van de dag</h2>
          <p>${text}</p>
          ${file ? `<img src="images/${file}" style="width: 80%; display: block; margin: 20px auto 0;">` : ""}
          `
}

function wavelength(ans, foto1, titel1, foto2, titel2, foto3, titel3, foto4, titel4) {
  return `

      <h2>Wavelength van de dag</h2>

      <div class="dag26-grid">
        <div>
          <img src="images/${foto1}" />
          <p class="dag26-caption">${titel1}</p>
        </div>
        <div>
          <img src="images/${foto2}" />
          <p class="dag26-caption">${titel2}</p>
        </div>
        <div>
          <img src="images/${foto3}" />
          <p class="dag26-caption">${titel3}</p>
        </div>
        <div>
          <img src="images/${foto4}" />
          <p class="dag26-caption">${titel4}</p>
        </div>
      </div>

      <div style="text-align:center; margin-top: 24px;">
        <input
          type="number"
          id="dag26-input"
          class="dag26-input"
          placeholder="Getal..."
          onkeypress="if (event.key === 'Enter') { document.getElementById('dag26-btn').click(); }"
        />
        <button
          id="dag26-btn"
          class="dag26-btn"
          onclick="
            var input = document.getElementById('dag26-input');
            var result = document.getElementById('dag26-result');
            var goedeAntwoorden = ['Yes!! 🎉','Zeker wel! 🥳','Helemaal juist! ❤️','Slimmerik! 🧠✨'];
            var foutAntwoorden = ['Probeer opnieuw! 🙈','Bijna! Nog een poging 🤔','Ai, dat was em niet 😅','Neeje neeje! Nog eens proberen 🍀'];
            if (parseInt(input.value, 10) === ${ans}) {
              result.textContent = goedeAntwoorden[Math.floor(Math.random() * goedeAntwoorden.length)];
              result.className = 'dag26-result dag26-correct';
              input.classList.remove('shake');
            } else {
              result.textContent = foutAntwoorden[Math.floor(Math.random() * foutAntwoorden.length)];
              result.className = 'dag26-result dag26-wrong';
              input.classList.remove('shake');
              void input.offsetWidth;
              input.classList.add('shake');
            }
          "
        >
          Check! ✅
        </button>
        <p id="dag26-result" class="dag26-result"></p>
      </div>
    `
}

function quoteVanDeDag(quote, persoon, foto, fotoText="") {
  return `
    <h2>Quote van de dag:</h2>
      <p>
        <blockquote>“${quote}”</blockquote>
        <i>- ${persoon}</i>
        <br>
        <p>
        <img src="images/${foto}" title="${fotoText}" style="width: 60%; display: block; margin: 20px auto 0;">
      </p></p>
    `
}

function weetjeVanDeDag(tekst) {
  return `
      <h2>Weetje van de dag:</h2>
      <p>
        ${tekst}
      </p>
    `
}

function liedjeVanDeDag(lied, tekst="", gif="") {
  return `
      <h2>Liedje van de dag:</h2>
      <p>${tekst}</p>
      <p>(Misschien op Spotify luisteren want dit is maar een stukje)</p>
      <iframe data-testid="embed-iframe" style="border-radius:12px" src="${lied}" width="80%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
      ${gif ? `<img src="images/${gif}" style="width: 80%; display: block; margin: 20px auto 0;">` : ""}
    `
}

function woordVanDeDag(woord, uitleg) {
  return `
      <h2>Woord van de dag</h2>
      <h3>${woord}</h3>
      <p>${uitleg}</p>
      `
}

function plantVanDeDag(naam, latijnseNaam, uitleg, ...fotos) {
  const afbeeldingen = fotos
    .map(foto => `
      <img src="images/${foto}" style="width: 70%; display: block; margin: 20px auto 0;">
    `)
    .join("");

  return `
    <h2>Plant van de dag:</h2>
    <h3>${naam} (${latijnseNaam})</h3>
    <p>
      ${uitleg}
    </p>
    <p>
      ${afbeeldingen}
    </p>
  `;
}

function plaatsVanDeDag(naam, locatie, uitleg, ...fotos) {
  const afbeeldingen = fotos
    .map(foto => `
      <img src="images/${foto}" style="width: 70%; display: block; margin: 20px auto 0;">
    `)
    .join("");

  return `
    <h2>Plaats van de dag:</h2>
    <h3>${naam} (${locatie})</h3>
    <p>
      ${uitleg}
    </p>
    <p>
      ${afbeeldingen}
    </p>
  `;
}

function artiestVanDeDag(naam, uitleg, ...fotos) {
  const afbeeldingen = fotos
    .map(foto => `
      <img src="images/${foto}" style="width: 70%; display: block; margin: 20px auto 0;">
    `)
    .join("");

  return `
    <h2>Artiest van de dag:</h2>
    <h3>${naam}</h3>
    <p>
      ${uitleg}
    </p>
    <p>
      ${afbeeldingen}
    </p>
  `;
}

function DierVanDeDag(naam, uitleg, ...fotos) {
  const afbeeldingen = fotos
    .map(foto => `
      <img src="images/${foto}" style="width: 70%; display: block; margin: 20px auto 0;">
    `)
    .join("");

  return `
    <h2>Dier van de dag:</h2>
    <h3>${naam}</h3>
    <p>
      ${uitleg}
    </p>
    <p>
      ${afbeeldingen}
    </p>
  `;
}

function puzzelVanDeDag(uitleg, foto="", antwoord="", antwoordfoto="") {
  return `
      <h2>Puzzel van de dag:</h2>
      <p>${uitleg}</p>
      ${foto ? `<img src="images/${foto}" style="height: 80%; display: block; margin: 20px auto 20px;">` : ""}
      ${(antwoord || antwoordfoto) ? `<details class="spoiler">
        <summary>Klik hier voor het antwoord</summary>
        <p>${antwoord}</p>
        ${antwoordfoto ? `<img src="images/${antwoordfoto}" style="width: 80%; display: block; margin: 20px auto 0;">` : ""}
      </details>`: ""}
    `
}

function aftelklok(doel, titel="Aftellen tot...", eindtekst="Gelukkig Nieuwjaar! 🎆", extraText="") {
  return `
    <h2>${titel}</h2>
    <p>${extraText}</p>

    <div id="aftel-box" class="aftel-box">
      <div id="aftel-grid" class="aftel-grid">
        <div class="aftel-unit"><span class="aftel-nummer" id="aftel-s">--</span><span class="aftel-label">seconden</span></div>
      </div>

      <div id="aftel-eind" class="aftel-eind" style="display:none;">
        <p class="aftel-eind-tekst">${eindtekst}</p>
        <button class="aftel-btn" id="aftel-nogeens">confetti!</button>
      </div>
    </div>

    <script>
      (function () {
        var target = new Date("${doel}").getTime();
        var grid   = document.getElementById('aftel-grid');
        var eind   = document.getElementById('aftel-eind');
        var done   = false;
        var timer;

        function pad(n) { return String(n).padStart(2, '0'); }

        function confetti(duration) {
          var old = document.getElementById('confetti-canvas');
          if (old) old.remove();

          var c = document.createElement('canvas');
          c.id = 'confetti-canvas';
          c.width = window.innerWidth;
          c.height = window.innerHeight;
          document.body.appendChild(c);

          var ctx = c.getContext('2d');
          var colors = ['#e8c15a', '#c1272d', '#4fb06c', '#4a96c8', '#d4566a', '#ffffff', '#9b6fd4'];
          var parts = [];
          var end = Date.now() + duration;

          function add(n, spread) {
            for (var i = 0; i < n; i++) {
              parts.push({
                x: Math.random() * c.width,
                y: -20 - Math.random() * spread,
                w: 6 + Math.random() * 6,
                h: 8 + Math.random() * 8,
                vx: -2 + Math.random() * 4,
                vy: 2 + Math.random() * 4,
                rot: Math.random() * 6.28,
                vr: -0.2 + Math.random() * 0.4,
                color: colors[Math.floor(Math.random() * colors.length)]
              });
            }
          }

          add(150, 400);

          function frame() {
            // stop als je naar een andere pagina navigeert
            if (!document.getElementById('aftel-box')) { c.remove(); return; }

            ctx.clearRect(0, 0, c.width, c.height);
            if (Date.now() < end) add(4, 0);

            parts = parts.filter(function (p) { return p.y < c.height + 30; });
            parts.forEach(function (p) {
              p.x += p.vx + Math.sin(p.y / 30);
              p.y += p.vy;
              p.rot += p.vr;
              ctx.save();
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              ctx.fillStyle = p.color;
              ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
              ctx.restore();
            });

            if (parts.length || Date.now() < end) requestAnimationFrame(frame);
            else c.remove();
          }
          frame();
        }

        function finish() {
          if (done) return;
          done = true;
          clearInterval(timer);
          grid.style.display = 'none';
          eind.style.display = 'block';
          confetti(8000);
        }

        function tick() {
          // stop de timer als je naar een andere pagina navigeert
          if (!document.getElementById('aftel-box')) { clearInterval(timer); return; }

          var diff = target - Date.now();
          if (diff <= 0) { finish(); return; }

          var s = Math.ceil(diff / 1000);
          document.getElementById('aftel-s').textContent = s.toLocaleString('nl-BE');
        }

        document.getElementById('aftel-nogeens').addEventListener('click', function () {
          confetti(5000);
        });

        tick();
        timer = setInterval(tick, 1000);
      })();
    </script>
  `;
}

function slideshow(titel, slides, id="ss") {
  const slideHtml = slides
    .map((tekst, i) => `<div class="ss-slide${i === 0 ? ' ss-active' : ''}">${tekst}</div>`)
    .join("");

  const dots = slides
    .map((_, i) => `<button class="ss-dot${i === 0 ? ' ss-dot-active' : ''}" data-i="${i}" aria-label="Slide ${i + 1}"></button>`)
    .join("");

  return `
    <h2>${titel}</h2>

    <div class="ss-box" id="${id}-box">
      <div class="ss-stage">${slideHtml}</div>

      <div class="ss-controls">
        <button class="ss-arrow" id="${id}-prev" aria-label="Vorige slide">&#8592;</button>
        <span class="ss-counter" id="${id}-counter">1 / ${slides.length}</span>
        <button class="ss-arrow" id="${id}-next" aria-label="Volgende slide">&#8594;</button>
      </div>

      <div class="ss-dots" id="${id}-dots">${dots}</div>
    </div>

    <script>
      (function () {
        var box     = document.getElementById('${id}-box');
        var slides  = box.querySelectorAll('.ss-slide');
        var dots    = box.querySelectorAll('.ss-dot');
        var counter = document.getElementById('${id}-counter');
        var prev    = document.getElementById('${id}-prev');
        var next    = document.getElementById('${id}-next');
        var current = 0;

        function show(i) {
          current = i;
          slides.forEach(function (s, n) { s.classList.toggle('ss-active', n === i); });
          dots.forEach(function (d, n) { d.classList.toggle('ss-dot-active', n === i); });
          counter.textContent = (i + 1) + ' / ' + slides.length;
          prev.disabled = i === 0;
          next.disabled = i === slides.length - 1;
        }

        prev.addEventListener('click', function () { if (current > 0) show(current - 1); });
        next.addEventListener('click', function () { if (current < slides.length - 1) show(current + 1); });
        dots.forEach(function (d) {
          d.addEventListener('click', function () { show(Number(d.getAttribute('data-i'))); });
        });

        // Pijltjestoetsen: eerst naar de slides, de dagnavigatie krijgt ze niet
        function onKey(e) {
          if (!document.getElementById('${id}-box')) {
            document.removeEventListener('keydown', onKey, true);
            return;
          }
          if (e.key === 'ArrowLeft')  { e.stopImmediatePropagation(); prev.click(); }
          if (e.key === 'ArrowRight') { e.stopImmediatePropagation(); next.click(); }
        }
        document.addEventListener('keydown', onKey, true);

        show(0);
      })();
    </script>
  `;
}

// ─── PAGINA'S ─────────────────────────────────────────────────
// Voeg hier je pagina's toe. Ze hoeven niet in volgorde te staan.
// Toekomstige datums zijn alvast toegestaan.

const PAGES = [

  {
    date: "2026-06-14",
    content: `
      <h2>Dag één ♥</h2>
      <p>
      Omdat ik een nerd ben en je heel graag zie heb ik een website proberen maken!<br>
      Elke dag krijg je iets nieuws en kan je naar de vorige dingen gaan kijken.<br>
      Soms iets leuks, soms iets klef en soms iets super diepzinnig, maar waarschijnlijk niet want ik schrijf de dingen.<br>
      Ik zal mijn best doen zodat je elke dag iets nieuws hebt! ❤️<br>
      Dat gaat zeker lukken!<br>
      Sowieso<br>
      Ja<br>
      <br>
      <br>
      <br>
      Zie je graag en veel plezier xxx
      <img src="images/foto1.jpg" title="Wajo liefdevol enzo 💕" />
      </p>

    `
  },

  {
    date: "2026-06-15",
    content: `
      <h2>Goed begonnen,...</h2>
      <p>
        Wat is lekker en ligt onder je bed?
      </p>
      `
  },

  {
    date: "2026-06-16",
    content: `
    <h2>Quote van de dag:</h2>
      <p>
        <blockquote>“Yesterday is history, tomorrow is a mystery, but today is a gift. That's why it's called the present.”</blockquote>
        <i>- Master Oogway</i>
        <br>
        <p>
        <img src="images/foto2.jpg" title="Yeah, dude 🍂" style="width: 60%; display: block; margin: 20px auto 0;">
      </p></p>
    `
  },

  {
    date: "2026-06-17",
    content: `
      <h2>Puzzel van de dag:</h2>
      <p>
        Begin in het blauwe vakje, hoe ga je naar het groene vakje door elk wit vakje maar één keer te gebruiken?
      </p>
      <img src="images/Raadsel1.jpeg" title="Gaat da zelfs?" style="height: 300px; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-06-18",
    content: `
      <h2>Time-waster van de dag:</h2>
      <p>Deze zal op de laptop moeten x</p>
      <iframe src="https://www.eyezmaze.com/game/grow_Island.html" style="width:800px;height:640px;border:none;" frameborder="0" scrolling="no"></iframe>
    `
  },

  {
    date: "2026-06-19",
    content: `
      <h2>Diertje van de dag:</h2>
      <h3>De Snijvogel</h3>
      <p>De Snijvogel (tailor bird) is een vogel die zijn nest maakt door een blad dicht te 'naaien' met zijde van spinnewebben.<br>Ze zijn getalenteerde rakkers en verdienen zeker een complimentje als je er één ziet.</p>
      <iframe 
        style="width: 100%; aspect-ratio: 16 / 9;"
        src="https://www.youtube.com/embed/QQMYpzbQIDA?t=33&mute=1" 
        title="Tailorbird building Nest" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerpolicy="strict-origin-when-cross-origin" 
        allowfullscreen>
      </iframe>
      `
  },

  {
    date: "2026-06-20",
    content: `
      <h2>Foto van de dag</h2>
      <img src="images/foto3.jpg" title="Me and the gang 💯" style="width: 60%; display: block; margin: 20px auto 0;">
      
    `
  },
  {
    date: "2026-06-21",
    content: `
      <h2>Nutteloos weetje van de dag</h2>
      <p>Als je Ctrl + Alt + Shift + Windows + L indrukt start LinkedIn op je windows laptop</p>
      <p>Wauuuuuuw</p>      
    `
  },
  {
    date: "2026-06-22",
    content: `
      <h2>Mopje van de dag</h2>
      <p>Loopt een olifant het toneel op</p>
      <br>
      <br>
      <p>...</p>
      <br>
      <br>
      <p>Toneelstuk!</p>  
    `
  },
  {
    date: "2026-06-23",
    content: `
      <h2>OMG SCHAKEN JOEPIEEEEE</h2>
      <p>
        Eindelijk, een dagelijkse schaakpuzzel!<br>
        (Je kan er op klikken)
      </p>
      <iframe src="https://lichess.org/training/frame?theme=brown&bg=dark" style="width: 400px; aspect-ratio: 10/11;" allowtransparency="true" frameborder="0"></iframe>
    `
  },
  {
    date: "2026-06-24",
    content: `
      <h2>Weetje van de dag:</h2>
      <p>
        Over de Tiwi eilanden ten noorden van Australië is er een storm die tussen september en maart elke dag om exact 15u verschijnt.<br>
        Hij heeft de naam <a href="https://www.sciencefocus.com/nature/hector-the-convector">Hector de Convector</a> Gekregen.
      </p>
    `
  },
  {
    date: "2026-06-25",
    content: `
      <h2>Liedje van de dag:</h2>
      <p>(Misschien op Spotify luisteren want dit is maar een stukje)</p>
      <iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/6fyI2QGPzUiqRHnuYD7oOp?utm_source=generator&si=9065a818f3cf4afe" width="80%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
      <img src="images/HollowKnight.gif" title="Chillende" style="width: 80%; display: block; margin: 20px auto 0;">
    `
  },
  {
    date: "2026-06-26",
    content: `

      <h2>Wavelength van de dag 🔎</h2>

      <div class="dag26-grid">
        <div>
          <img src="images/wavelength_26juni_1.jpg" />
          <p class="dag26-caption">Dit Avatar karakter</p>
        </div>
        <div>
          <img src="images/wavelength_26juni_2.jpg" />
          <p class="dag26-caption">Deze standbeeld-pose</p>
        </div>
        <div>
          <img src="images/wavelength_26juni_3.jpg" />
          <p class="dag26-caption">Dit fruit</p>
        </div>
        <div>
          <img src="images/wavelength_26juni_4.jpg" />
          <p class="dag26-caption">Deze Pixar film</p>
        </div>
      </div>

      <div style="text-align:center; margin-top: 24px;">
        <input
          type="number"
          id="dag26-input"
          class="dag26-input"
          placeholder="Getal..."
          onkeypress="if (event.key === 'Enter') { document.getElementById('dag26-btn').click(); }"
        />
        <button
          id="dag26-btn"
          class="dag26-btn"
          onclick="
            var input = document.getElementById('dag26-input');
            var result = document.getElementById('dag26-result');
            var goedeAntwoorden = ['Yes!! 🎉','Zeker wel! 🥳','Helemaal juist! ❤️','Slimmerik! 🧠✨'];
            var foutAntwoorden = ['Probeer opnieuw! 🙈','Bijna! Nog een poging 🤔','Ai, dat was em niet 😅','Neeje neeje! Nog eens proberen 🍀'];
            if (parseInt(input.value, 10) === 8) {
              result.textContent = goedeAntwoorden[Math.floor(Math.random() * goedeAntwoorden.length)];
              result.className = 'dag26-result dag26-correct';
              input.classList.remove('shake');
            } else {
              result.textContent = foutAntwoorden[Math.floor(Math.random() * foutAntwoorden.length)];
              result.className = 'dag26-result dag26-wrong';
              input.classList.remove('shake');
              void input.offsetWidth;
              input.classList.add('shake');
            }
          "
        >
          Check! ✅
        </button>
        <p id="dag26-result" class="dag26-result"></p>
      </div>
    `
  },
  {
    date: "2026-06-27",
    content: `
      <h2>Plant van de dag:</h2>
      <h3>Frizzle Sizzle (albuca spiralis)</h3>
      <p>
      Hi hi, plant goes "weeeeeeeeeeeh"
      </p>
      <img src="images/foto5.jpg"/>
    `
  },

  {
    date: "2026-06-28",
    content: `
    <h2>Quote van de dag:</h2>
      <p>
        <blockquote>“I think you ought to know i'm feeling very depressed”</blockquote>
        <i>- Marvin</i>
        <br>
        <p>
        <img src="images/foto6.png" title="Sipte." style="width: 60%; display: block; margin: 20px auto 0;">
      </p></p>
    `
  },

  {
    date: "2026-06-29",
    content: `
      <h2>Raadsel van de dag:</h2>
      <p>
      Welk getal past er op de bezette parkeerplaats?
      </p>
      <img src="images/foto7.png" title="Daarom pak ik de fiets" style="height: 80%; display: block; margin: 20px auto 20px;">
      <details class="spoiler">
        <summary>Klik hier voor het antwoord</summary>
        <p>87! De getallen staan omgekeerd 🙃</p>
      </details>
    `
  },

  {
    date: "2026-06-30",
    content: `
      <h2>Foto van de dag</h2>
      <img src="images/foto4.jpg" title="De squad" style="width: 80%; display: block; margin: 20px auto 0;">
      
    `
  },

  {
    date: "2026-07-01",
    content: `
    <h2>Diertje van de dag:</h2>
    <h3>De zeeslak</h3>
    <p>Want die zijn mooi en ik snap ze niet zo goed x</p>
      <p>
        <img src="images/zeeslak1.webp" title="Wauw." style="width: 60%; display: block; margin: 20px auto 0;">
        <img src="images/zeeslak2.jpg" title="Wow." style="width: 60%; display: block; margin: 20px auto 0;">
        <img src="images/zeeslak3.jpg" title="Wiew." style="width: 60%; display: block; margin: 20px auto 0;">
      </p>
    `
  },

  {
    date: "2026-07-02",
    content: `
      <h2>Spelletje van de dag 🧳</h2>
      <p>Ik ga op reis en ik neem mee...</p>

      <div id="reisgame-progress" class="reisgame-progress"></div>
      <ul id="reisgame-list" class="reisgame-list"></ul>

      <div id="reisgame-input-area" class="reisgame-input-area">
        <input id="reisgame-input" type="text" class="reisgame-input" placeholder="Wat neem je mee?" />
        <button id="reisgame-submit" class="reisgame-btn">✓</button>
      </div>

      <p id="reisgame-feedback" class="reisgame-feedback"></p>

      <div id="reisgame-win" class="reisgame-win" style="display:none;">
        <p>🎉 Helemaal juist! Alles ingepakt! 🎉</p>
      </div>

      <script>
        (function () {
          const items = window.REISGAME_ITEMS || [];
          let currentIndex = 0;

          const listEl       = document.getElementById('reisgame-list');
          const inputEl       = document.getElementById('reisgame-input');
          const submitEl       = document.getElementById('reisgame-submit');
          const feedbackEl     = document.getElementById('reisgame-feedback');
          const progressEl     = document.getElementById('reisgame-progress');
          const winEl          = document.getElementById('reisgame-win');
          const inputAreaEl    = document.getElementById('reisgame-input-area');

          function normalize(str) {
            return str
              .toLowerCase()
              .normalize('NFD').replace(/[\\u0300-\\u036f]/g, '')
              .replace(/[^\\w\\s]/g, ' ')
              .replace(/\\s+/g, ' ')
              .trim();
          }

          function checkAnswer(input, item) {
            const normInput = normalize(input);
            function allKeywordsPresent(keywordList) {
              return keywordList.every(function (kw) {
                return normInput.indexOf(normalize(kw)) !== -1;
              });
            }
            if (item.keywords) return allKeywordsPresent(item.keywords);
            if (item.any) return item.any.some(allKeywordsPresent);
            return false;
          }

          function renderProgress() {
            progressEl.textContent = currentIndex + ' / ' + items.length;
          }

          function renderList() {
            listEl.innerHTML = '';
            for (let i = 0; i < currentIndex; i++) {
              const li = document.createElement('li');
              li.className = 'reisgame-list-item';
              li.textContent = (i + 1) + '. ' + items[i].text;
              listEl.appendChild(li);
            }
          }

          function showFeedback(message, isError) {
            feedbackEl.textContent = message;
            feedbackEl.classList.toggle('reisgame-feedback--error', !!isError);
            feedbackEl.classList.toggle('reisgame-feedback--ok', !isError);
          }

          function handleSubmit() {
            if (currentIndex >= items.length) return;
            const value = inputEl.value;
            if (!value.trim()) return;

            if (checkAnswer(value, items[currentIndex])) {
              currentIndex++;
              inputEl.value = '';
              renderList();
              renderProgress();
              if (currentIndex >= items.length) {
                showFeedback('', false);
                inputAreaEl.style.display = 'none';
                winEl.style.display = 'block';
              } else {
                showFeedback('Goed zo! Volgende...', false);
              }
            } else {
              showFeedback('Hmmm nee het was iets anders...', true);
            }
            inputEl.focus();
          }

          submitEl.addEventListener('click', handleSubmit);
          inputEl.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') handleSubmit();
          });

          renderProgress();
          renderList();
        })();
      </script>
    `
  },

  {
    date: "2026-07-03",
    content: `
    <h2>Meme van de dag:</h2>
    <iframe 
        style="width: 100%; aspect-ratio: 16 / 9;"
        src="https://www.youtube.com/embed/sNfB9jC0xn4" 
        title="Jonagolds are gone - Aldi Belgium" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerpolicy="strict-origin-when-cross-origin" 
        allowfullscreen>
      </iframe>
    `
  },

  {
    date: "2026-07-04",
    content: `
      <h2>Nutteloos weetje van de dag</h2>
      <p>Niemand geboren na 1935 heeft ooit op de maan gewandeld 🌖</p>
    `
  },

  {
    date: "2026-07-05",
    content: `
      <h2>Top 8 van de dag</h2>
      <h3>De beste veelhoeken!</h3>
      
      <ul class="top10-list">
      
        <li class="top10-item">
          <span class="top10-rank">8</span>
          <img class="top10-img" src="images/decagon.webp" alt="">
          <div class="top10-text">
            <p class="top10-title">Tienhoek</p>
            <p class="top10-desc">De decagon wordt wel eens "zo goed als rond" en "pointless" genoemd. Ook de jury ziet weinig hoop voor de tienhoek. Ondanks de vele betichtingen weigert ze de gelijkenissen met een cirkel te erkennen. Ze eindigt dit jaar dan ook op de laatste plaats.</p>
          </div>
        </li>
      
        <li class="top10-item">
          <span class="top10-rank">7</span>
          <img class="top10-img" src="images/heptagon.png" alt="">
          <div class="top10-text">
            <p class="top10-title">Zevenhoek</p>
            <p class="top10-desc">"More bark than bite" klinkt het in de wandelgangen. Heptagon is een coole naam, maar dat is het dan ook.</p>
          </div>
        </li>
      
        <li class="top10-item">
          <span class="top10-rank">6</span>
          <img class="top10-img" src="images/nonagon.png" alt="">
          <div class="top10-text">
            <p class="top10-title">Negenhoek</p>
            <p class="top10-desc">Na het breken van nonagon's banden met de tienhoek lijkt ze haar eigen weg te zoeken. Momenteel heeft ze nog weinig kunnen laten zien, maar verlies haar niet uit het oog!</p>
          </div>
        </li>
      
        <li class="top10-item">
          <span class="top10-rank">5</span>
          <img class="top10-img" src="images/octagon.png" alt="">
          <div class="top10-text">
            <p class="top10-title">achthoek</p>
            <p class="top10-desc">Hoewel de achthoek evenwichtigheid en evenwijdigheid uitstraalt, kon ze dit jaar opnieuw niet overtuigen. Critici erkennen de symmetrie, maar missen concrete verwezelijkingen.</p>
          </div>
        </li>
      
        <li class="top10-item">
          <span class="top10-rank">4</span>
          <img class="top10-img" src="images/hexagon.png" alt="">
          <div class="top10-text">
            <p class="top10-title">Zeshoek</p>
            <p class="top10-desc">Hexagon is best-agon! Steeds meer mensen grijpen naar de modernere en "stylish" zeshoek en stappen af van het traditionele vierkant. De zeshoek eindigt net onder haar bordspelconcurent, maar is aan een stevige opmars bezig. We kijken uit naar wat de hexagon ons nog te bieden heeft in de toekomst!</p>
          </div>
        </li>
      
        <li class="top10-item">
          <span class="top10-rank">3</span>
          <img class="top10-img" src="images/vierkant.png" alt="">
          <div class="top10-text">
            <p class="top10-title">Vierhoek</p>
            <p class="top10-desc">Stabiel en betrouwbaar. De vierhoek draait al jaren mee aan de top, maar wordt misschien overschat. Niet elke vierhoek is een vierkant en de ene is al nuttiger dan de andere. De vierhoek is nog steeds "in vorm", maar zakt dit jaar weg naar de derde plaats.</p>
          </div>
        </li>
      
        <li class="top10-item">
          <span class="top10-rank">2</span>
          <img class="top10-img" src="images/pentagon.avif" alt="">
          <div class="top10-text">
            <p class="top10-title">Vijfhoek</p>
            <p class="top10-desc">Een controversiële keuze van de jury, maar de vijhoek staat niet zonder reden zo hoog aangeschreven. Naast haar bekende rol bij de Amerikaanse defensie is de pentagon ook aanwezig in de kunst. Veel kunstenaars zien de vijfhoek als een fundamentele bouwsteen van het menselijk lichaam. Het is de vorm waar men naar vraagt in deze moderne tijden en staat daarom verdiend op een mooie tweede plaats.</p>
          </div>
        </li>
      
        <li class="top10-item top10-item--first">
          <span class="top10-rank">1</span>
          <img class="top10-img" src="images/driehoek.jpg" alt="">
          <div class="top10-text">
            <p class="top10-title">Driehoek</p>
            <p class="top10-desc">Uiteraard, hoe kon het ook anders! De driehoek staat dit jaar weer op de eerste plaats.<br>In architectuur, de liefde en zelfs op het voetbalveld, de driehoek is overal aanwezig en met goede reden. Ze straalt fundamentele stabiliteit en betrouwbaarheid uit en is daarom opnieuw de beste veelhoek van het jaar!</p>
          </div>
        </li>
      </ul>
    `
  },

  {
    date: "2026-07-06",
    content: `
    <h2>Quote van de dag:</h2>
      <p>
        <blockquote>“La música es lo que me hace sentir libre.”</blockquote>
        <i>- Violetta</i>
        <br>
        <p>
        <img src="images/violetta.webp" title="Sorry xx" style="width: 80%; display: block; margin: 20px auto 20px;">
      </p></p>
    `
  },

  {
    date: "2026-07-07",
    content: `
      <h2>Mopje van de dag</h2>
      <p>Hoe noem je een boomerang die niet terug keert?</p>
      <br>
      <p>...</p>
      <br>
      <p>Een stok!</p>
    `
  },
  {
    date: "2026-07-08",
    content: `

      <h2>Wavelength van de dag</h2>

      <div class="dag26-grid">
        <div>
          <img src="images/nederlands.jpg" />
          <p class="dag26-caption">Dit vak op school</p>
        </div>
        <div>
          <img src="images/17.jpg" />
          <p class="dag26-caption">Dit getal</p>
        </div>
        <div>
          <img src="images/kleur.png" />
          <p class="dag26-caption">Deze kleur</p>
        </div>
        <div>
          <img src="images/donna.jpg" />
          <p class="dag26-caption">Deze persoon om thee mee te drinken</p>
        </div>
      </div>

      <div style="text-align:center; margin-top: 24px;">
        <input
          type="number"
          id="dag26-input"
          class="dag26-input"
          placeholder="Getal..."
          onkeypress="if (event.key === 'Enter') { document.getElementById('dag26-btn').click(); }"
        />
        <button
          id="dag26-btn"
          class="dag26-btn"
          onclick="
            var input = document.getElementById('dag26-input');
            var result = document.getElementById('dag26-result');
            var goedeAntwoorden = ['Yes!! 🎉','Zeker wel! 🥳','Helemaal juist! ❤️','Slimmerik! 🧠✨'];
            var foutAntwoorden = ['Probeer opnieuw! 🙈','Bijna! Nog een poging 🤔','Ai, dat was em niet 😅','Neeje neeje! Nog eens proberen 🍀'];
            if (parseInt(input.value, 10) === 3) {
              result.textContent = goedeAntwoorden[Math.floor(Math.random() * goedeAntwoorden.length)];
              result.className = 'dag26-result dag26-correct';
              input.classList.remove('shake');
            } else {
              result.textContent = foutAntwoorden[Math.floor(Math.random() * foutAntwoorden.length)];
              result.className = 'dag26-result dag26-wrong';
              input.classList.remove('shake');
              void input.offsetWidth;
              input.classList.add('shake');
            }
          "
        >
          Check! ✅
        </button>
        <p id="dag26-result" class="dag26-result"></p>
      </div>
    `
  },

  {
    date: "2026-07-09",
    content: `
    <h2>Liedje van de dag:</h2>
    <iframe style="width: 100%; aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/KC3GrzoQG9U" title="Don&#39;t Stop &#39;Til You Get Enough - Jacob Collier" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },
  

  {
    date: "2026-07-10",
    content: `
      <h2>Foto van de dag</h2>
      <img src="images/OudeFoto1.JPG" title="It's-a-me, Rico." style="width: 80%; display: block; margin: 20px auto 0;">
      
    `
  },

  {
    date: "2026-07-11",
    content: `
      <h2>Raadsel van de dag:</h2>
      <p>
      Kan je de slang vinden tussen de schildpadden?
      </p>
      <img src="images/raadsel2.jpeg" title="Sssssssstom raadseltje" style="height: 80%; display: block; margin: 20px auto 20px;">
      <details class="spoiler">
        <summary>Klik hier voor het antwoord</summary>
        <p>beginnend linksonder, net boven het vierde schild, kijkend naar rechts!</p>
      </details>
    `
  },

  {
    date: "2026-07-12",
    content: `
    <h2>Meme van de dag:</h2>
    
    <iframe style="width: 100%; aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/fMLQVPpzx64" title="Aaah minnen arm" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-07-13",
    content: `
      <h2>Plant van de dag:</h2>
      <h3>Monilaria Moniliformis</h3>
      <p>
      Want als die klein is zijn het allemaal konijntjes! 🐰
      </p>
      <img src="images/plant2.webp"/>
    `
  },

  {
    date: "2026-07-14",
    content: `
      <h2>Nutteloos weetje van de dag</h2>
      <p>Er is geen enkele Spanjaard geboren op 10 oktober 1582.</p>
      <br>
      <br>
      <p>In 1582 zijn enkele landen van kalender gewisseld zoals Spanje, Portugal en Italië.<br>Na 4 oktober kwam direct 15 oktober!</p>
      <img src="images/kalender.jpg" title="Wauw dagen" style="width: 80%; display: block; margin: 20px auto 20px;">
    `
  },

  {
    date: "2026-07-15",
    content: `
      <h2>Tijdverspilling van de dag</h2>
      <h3>Gelieve een wachtwoord in te stellen</h3>
      <p>Stel <a href="https://neal.fun/password-game/">hier</a> een wachtwoord in.</p>
    `
  },

  {
    date: "2026-07-16",
    content: `
    <h2>Quote van de dag:</h2>
      <p>
        <blockquote>“My mother told me, "If you are a soldier, you will become a general. If you are a monk, you will become the Pope.” Instead, I was a painter, and became Picasso”</blockquote>
        <i>- Pablo Picasso</i>
        <br>
        <p>
        <img src="images/pablo.jpg" title="Grote meneer" style="width: 60%; display: block; margin: 20px auto 0;">
      </p></p>
    `
  },

  {
    date: "2026-07-17",
    content: `
      <h2>Thema kiezen 🎨</h2>
      <p>Hier kan je een kleurtje kiezen voor de site</p>

      <div class="theme-grid">

        <button class="theme-btn theme-btn--amber" onclick="setTheme('amber', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #E8A940, #C17B2B, #7A2E0E);"></span>
          Stella
        </button>

        <button class="theme-btn theme-btn--roos" onclick="setTheme('roos', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #e8a0b0, #c4687e, #6b2040);"></span>
          Flora
        </button>

        <button class="theme-btn theme-btn--bos" onclick="setTheme('bos', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #8fba5e, #5a8a3a, #1e3d12);"></span>
          Aisha
        </button>

        <button class="theme-btn theme-btn--zee" onclick="setTheme('zee', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #7ab8d4, #4a8aaa, #0e3a5a);"></span>
          Bloom
        </button>

        <button class="theme-btn theme-btn--nacht" onclick="setTheme('nacht', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #9b6fd4, #7a4bb5, #3d1f6e);"></span>
          Trix
        </button>

      </div>

      <p id="theme-confirm" class="theme-confirm"></p>

      <script>
        (function () {
          const confirmEl = document.getElementById('theme-confirm');

          const labels = {
            amber: 'Amber 🍂',
            nacht: 'Nacht 🌙',
            roos:  'Roos 🌸',
            bos:   'Bos 🌿',
            zee:   'Zee 🌊'
          };

          function markActive(theme) {
            document.querySelectorAll('.theme-btn').forEach(function (btn) {
              btn.classList.toggle('active', btn.classList.contains('theme-btn--' + theme));
            });
          }

          window.setTheme = function (theme, btn) {
            if (theme === 'amber') {
              document.documentElement.removeAttribute('data-theme');
            } else {
              document.documentElement.setAttribute('data-theme', theme);
            }
            localStorage.setItem('onzedagen-theme', theme);
            markActive(theme);
            confirmEl.textContent = 'Thema opgeslagen!';
            setTimeout(function () { confirmEl.textContent = ''; }, 2500);
          };

          // Mark whichever theme is currently active on page load
          const current = localStorage.getItem('onzedagen-theme') || 'amber';
          markActive(current);
        })();
      </script>
    `
  },

  {
    date: "2026-07-18",
    content: `
    <h2>Diertje van de dag:</h2>
    <h3>De axolotl</h3>
    <p>Want die zijn cool wooow. Die rare friemels zijn blijkbaar zijn kiewen en ze kunnen hun botten, spieren, ledematen en zelf hun brein opnieuw groeien, jawadde!</p>
      <p>
        <img src="images/axo1.webp" title="Wauw." style="width: 60%; display: block; margin: 20px auto 0;">
        <img src="images/axo2.webp" title="Wow." style="width: 60%; display: block; margin: 20px auto 0;">
        <img src="images/axo3.png" title="Wiew." style="width: 60%; display: block; margin: 20px auto 0;">
      </p>
    `
  },
  {
    date: "2026-07-19",
    content: `

      <h2>Wavelength van de dag</h2>

      <div class="dag26-grid">
        <div>
          <img src="images/voetbal.webp" />
          <p class="dag26-caption">Deze sport om te kijken</p>
        </div>
        <div>
          <img src="images/klok.webp" />
          <p class="dag26-caption">Dit tijdstip</p>
        </div>
        <div>
          <img src="images/vlag.svg" />
          <p class="dag26-caption">Deze vlag</p>
        </div>
        <div>
          <img src="images/patat.png" />
          <p class="dag26-caption">Dit eten</p>
        </div>
      </div>

      <div style="text-align:center; margin-top: 24px;">
        <input
          type="number"
          id="dag26-input"
          class="dag26-input"
          placeholder="Getal..."
          onkeypress="if (event.key === 'Enter') { document.getElementById('dag26-btn').click(); }"
        />
        <button
          id="dag26-btn"
          class="dag26-btn"
          onclick="
            var input = document.getElementById('dag26-input');
            var result = document.getElementById('dag26-result');
            var goedeAntwoorden = ['Yes!! 🎉','Zeker wel! 🥳','Helemaal juist! ❤️','Slimmerik! 🧠✨'];
            var foutAntwoorden = ['Probeer opnieuw! 🙈','Bijna! Nog een poging 🤔','Ai, dat was em niet 😅','Neeje neeje! Nog eens proberen 🍀'];
            if (parseInt(input.value, 10) === 5) {
              result.textContent = goedeAntwoorden[Math.floor(Math.random() * goedeAntwoorden.length)];
              result.className = 'dag26-result dag26-correct';
              input.classList.remove('shake');
            } else {
              result.textContent = foutAntwoorden[Math.floor(Math.random() * foutAntwoorden.length)];
              result.className = 'dag26-result dag26-wrong';
              input.classList.remove('shake');
              void input.offsetWidth;
              input.classList.add('shake');
            }
          "
        >
          Check! ✅
        </button>
        <p id="dag26-result" class="dag26-result"></p>
        <a href="korok.html" class="korok"><img src="images/korok.png"></a>
      </div>
    `
  },

  {
    date: "2026-07-20",
    content: `
      <h2>Foto van de dag</h2>
      <img src="images/OudeFoto2.JPG" title="Moh, wat een gekke hoed" style="width: 80%; display: block; margin: 20px auto 0;">
      
    `
  },

  {
    date: "2026-07-22",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Stuur je geliefde 5 foto's van iets oranje.
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♥</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Hartjes</p>
          <p class="quest-reward-hearts">+5 ♥</p>
        </div>
      </div>
    `
  },

  {
    date: "2026-07-21",
    content: `
    <h2>Meme van de dag:</h2>
    <iframe style="width: 100%; aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/E2760kPimNc" title="Doe gewoon de prikken weg! 1080p" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-07-23",
    content: `
      <h2>Mopje van de dag</h2>
      <p>Ik zag een bijbel op de rommelmarkt voor 12 euro. Heb 10 geboden.</p>
    `
  },

  {
    date: "2026-07-24",
    content: `
      <h2>Nutteloos weetje van de dag</h2>
      <p>Als je iemand zijn been amputeert dan gaat zijn BMI omlaag, als je beide benen amputeert dan gaat zijn BMI omhoog!</p>
    `
  },

  {
    date: "2026-07-25",
    content: `
      <h2>Liedje van de dag:</h2>
      <p>(Misschien op Spotify luisteren want dit is maar een stukje)</p>
      <iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/5hCdqb1dCo5k3zq9XvAyDK?utm_source=generator&si=22436ecc8c904932" width="80%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
      <img src="images/Celeste.gif" title="Chillende" style="width: 80%; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-07-26",
    content: `
      <h2>Tijdverspilling van de dag</h2>
      <p><a href="https://thetruesize.com/">Hier</a> kan je landen vergelijken door ze te verslepen. Gek voor je wereldbeeld en zo, wauuuuuuw.</p>
    `
  },
  {
    date: "2026-07-27",
    content: `
      <h2>Plant van de dag:</h2>
      <h3>Kruidje-roer-me-niet (mimosa pudica)</h3>
      <p>
      Die ken je waarschijnlijk al, maar toch is ze cool! Ookal is ze een beetje verlegen.
      </p>
      <iframe style="width: 100%; aspect-ratio: 16 / 9;" frameborder="0" loading="lazy" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; web-share" allowfullscreen src="https://commons.wikimedia.org/wiki/File:Mimosa_pudica_leaves_folding_when_touched_2.ogv?embedplayer=true"></iframe>
    `
  },

  {
    date: "2026-07-28",
    content: `
      <h2>Puzzel van de dag</h2>
      <p>Bavo rijdt en wil graag iedereen naar de boot brengen na een gezellige week in Engeland. Maar er zijn een paar probleempjes...</p>
      <ul>
        <li>Merel kan niet alleen bij oma blijven, want dan drinken ze de hele dag thee en staan ze te laat klaar</li>
        <li>Oma en Michiel kunnen niet alleen blijven want dan spelen ze alleen maar Rumikub en zijn de valiezen niet op tijd klaar</li>
      </ul>
      <p>Door al dat grief dat mee moet is er maar plaats voor Bavo en één passagier, hij zal dus een paar keer heen en weer moeten rijden...<br>In welke volgorde kan Bavo Merel, oma en Michiel meenemen zonder dat er problemen zijn?</p>
    `
  },

  {
    date: "2026-07-29",
    content: `
    <h2>Diertje van de dag:</h2>
    <h3>De bidsprinkhaankreeft</h3>
    <p>Lijst met coole dingen over de mantis shrimp:</p>
    <ul>
    <li>Ziet er cool uit</li>
    <li>Bokst tegen roofdieren met slagen tot 23 m/s (de GIF is in slow-motion) waardoor het water rond zijn poten soms kookt</li>
    <li>Ze zijn moeilijk te houden in een aquarium want ze maken het glas kapot</li>
    <li>Er zijn ook soorten met stekels die even snel gaan</li>
    <li>Heeft het meest complexe kleurenzicht van alle dieren op aarde</li>
    </ul>

      <p>
        <img src="images/mantis1.jpg" title="Wauw." style="width: 60%; display: block; margin: 20px auto 0;">
        <img src="images/mantis2.jpg" title="Wow." style="width: 60%; display: block; margin: 20px auto 0;">
        <img src="images/mantis3.gif" title="Wiew." style="width: 60%; display: block; margin: 20px auto 0;">
        <img src="images/mantis4.jpg" title="Wuuw." style="width: 60%; display: block; margin: 20px auto 0;">
      </p>
    `
  },

  {
    date: "2026-07-31",
    content: `
      <h2>Foto van de dag</h2>
      <img src="images/OudeFoto3.jpg" title="Wassup, bro" style="width: 80%; display: block; margin: 20px auto 0;">
      
    `
  },

  {
    date: "2026-07-30",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Teken een kameel in 3 minuten en stuur hem naar je geliefde.<br>Vergeet niet de naam van je kameel erbij te schrijven.
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♥</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Hartjes</p>
          <p class="quest-reward-hearts">+3 ♥</p>
        </div>
      </div>
    `
  },

  {
    date: "2026-08-01",
    content: `
    <h2>Meme van de dag:</h2>
    <iframe style="width: 100%; aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/ZbNHUA1FKi0" title="BYE BYE DRIVER!!" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },
  {
    date: "2026-08-02",
    content: `

      <h2>Wavelength van de dag 🔎</h2>

      <div class="dag26-grid">
        <div>
          <img src="images/WL2A.jpg" />
          <p class="dag26-caption">Deze dino om op te rijden</p>
        </div>
        <div>
          <img src="images/WL2B.jpg" />
          <p class="dag26-caption">Dit dier</p>
        </div>
        <div>
          <img src="images/WL2C.gif" />
          <p class="dag26-caption">Deze GIF</p>
        </div>
        <div>
          <img src="images/WL2D.png" />
          <p class="dag26-caption">Deze letter</p>
        </div>
      </div>

      <div style="text-align:center; margin-top: 24px;">
        <input
          type="number"
          id="dag26-input"
          class="dag26-input"
          placeholder="Getal..."
          onkeypress="if (event.key === 'Enter') { document.getElementById('dag26-btn').click(); }"
        />
        <button
          id="dag26-btn"
          class="dag26-btn"
          onclick="
            var input = document.getElementById('dag26-input');
            var result = document.getElementById('dag26-result');
            var goedeAntwoorden = ['Yes!! 🎉','Zeker wel! 🥳','Helemaal juist! ❤️','Slimmerik! 🧠✨'];
            var foutAntwoorden = ['Probeer opnieuw! 🙈','Bijna! Nog een poging 🤔','Ai, dat was em niet 😅','Neeje neeje! Nog eens proberen 🍀'];
            if (parseInt(input.value, 10) === 2) {
              result.textContent = goedeAntwoorden[Math.floor(Math.random() * goedeAntwoorden.length)];
              result.className = 'dag26-result dag26-correct';
              input.classList.remove('shake');
            } else {
              result.textContent = foutAntwoorden[Math.floor(Math.random() * foutAntwoorden.length)];
              result.className = 'dag26-result dag26-wrong';
              input.classList.remove('shake');
              void input.offsetWidth;
              input.classList.add('shake');
            }
          "
        >
          Check! ✅
        </button>
        <p id="dag26-result" class="dag26-result"></p>
      </div>
    `
  },

  {
    date: "2026-08-03",
    content: `
      <h2>Nutteloos weetje van de dag</h2>
      <p>In de tijd tussen de ontdekking van Pluto en het moment waarop hij niet meer als planeet werd beschouwd, heeft Pluto niet eens een volledige baan rond de zon afgelegd.</p>
    `
  },

  {
    date: "2026-08-04",
    content: `
      <h2>Mopje van de dag</h2>
      <img src="images/hertz.jpg" title="*slapslapslapslap*" style="width: 80%; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-08-05",
    content: `
    <h2>Quote van de dag:</h2>
      <p>
        <blockquote>“I love deadlines. I love the whooshing noise they make as they go by.”</blockquote>
        <i>- Douglas Adams</i>
        <br>
        <p>
        <img src="images/Douglas.avif" title="Gekke rakker toch" style="width: 60%; display: block; margin: 20px auto 0;">
      </p></p>
    `
  },

  {
    date: "2026-08-06",
    content: `
      <h2>Plant van de dag:</h2>
      <h3>Methusela</h3>
      <p>
      Methusela is een pinus longaeva uit Californië en wordt gezien als de oudste boom ter wereld. Ze wordt geschat ruim 4800 jaar oud te zijn.<br>Dat er geen duidelijke foto van is, is blijkbaar express, zodat er geen toeristen de boom gaan zoeken.
      </p>
        <img src="images/oudeBoom.jpg" title="Oh denneboom, oh denneboom, oh no denneboom" style="width: 60%; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-08-07",
    content: `
      <h2>Tijdverspilling van de dag</h2>
      <h3>Kleur</h3>
      <p>Ben je goed in <a href="https://dialed.gg/">kleuren</a> kiezen?</p>
    `
  },

  {
    date: "2026-08-08",
    content: `
      <h2>Puzzel van de dag</h2>
      <p>Kan je de piramide van richting veranderen door maar 3 centjes te verplaatsen?</p>
      <p><img src="images/CentjesPuzzel.png" style="width: 80%; display: block; margin: 20px auto 0;"></p>
    `
  },

  {
    date: "2026-08-09",
    content: fotoVanDeDag("OudeFoto4.JPG", "No-shoes summer")
  },

  {
    date: "2026-08-10",
    content: `
    <h2>Liedje van de dag:</h2>
    <iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/3BIf974vl0lIEo3EY1XvD1?utm_source=generator&si=7e8d77749e384c3f" width="80%" height="200px" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
    <img src="images/OuterWilds.gif" title="chillende op mijn planeet" style="width: 80%; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-08-11",
    content: `
      <h2>Winkel</h2>

      <!-- ═══════════════════════════════════════════════════
          WINKELHOUDER — verander src naar jouw foto/afbeelding
          en pas de naam en tekst aan
      ═══════════════════════════════════════════════════ -->
      <div class="shop-keeper">
        <img class="shop-keeper-img" src="images/TomHolland.webp" alt="Winkelhouder">
        <div class="shop-keeper-bubble">
          <p class="shop-keeper-name">Koopman Tom</p>
          <p class="shop-keeper-speech">Hoi! Ik ben Tom.<br>Welkom in mijn winkel, wat mag het zijn? <br>Kom gerust een andere keer terug als je nog wil sparen, we komen elkaar nog wel eens tegen.<br>Ik moet de dingen nog gaan halen, dus stuur ze maar gewoon via Whatsapp naar Luca door.</p>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════
          ITEMS — kopieer een .shop-item blok voor elk item
          Verander: img src, naam, beschrijving, symbool en prijs
      ═══════════════════════════════════════════════════ -->
      <div class="shop-grid">

        <div class="shop-item">
          <img class="shop-item-img" id="shop-image" src="images/massage.jpg" alt="Item 1">
          <div class="shop-item-body">
            <p class="shop-item-name">Massage</p>
            <p class="shop-item-desc">Een ontspannende massage door één van onze professionals.</p>
          </div>
          <div class="shop-item-footer">
            <span class="shop-item-price"><span class="shop-currency-symbol">♥</span> 4</span>
          </div>
        </div>

        <div class="shop-item">
          <img class="shop-item-img" id="shop-image" src="images/Vraagteken.webp" alt="Item 2">
          <div class="shop-item-body">
            <p class="shop-item-name">Iets lekkers</p>
            <p class="shop-item-desc">Laat je verrassen door onze huis-chef met een snack voor jou en je vriend.</p>
          </div>
          <div class="shop-item-footer">
            <span class="shop-item-price"><span class="shop-currency-symbol">♥</span> 5</span>
          </div>
        </div>

        <div class="shop-item">
          <img class="shop-item-img" id="shop-image" src="images/diner.jpg" alt="Item 3">
          <div class="shop-item-body">
            <p class="shop-item-name">Etentje</p>
            <p class="shop-item-desc">Eens lekker gaan eten met je lief.</p>
          </div>
          <div class="shop-item-footer">
            <span class="shop-item-price"><span class="shop-currency-symbol">♥</span> 10</span>
            <span class="shop-item-price"><span class="shop-currency-symbol">♦</span> 1</span>
          </div>
        </div>

      </div>
    `
  },

  {
    date: "2026-08-12",
    content: `
      <h2>Mopje van de dag</h2>
      <img src="images/harryWatt.jpg" title="Y'arrr a pirate, Harry" style="width: 80%; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-08-13",
    content: `
      <h2>Nutteloos weetje van de dag</h2>
      <p>Merel De Cock was verkozen als "Time Person of the Year" in 2006.</p>
    `
  },

  {
    date: "2026-08-14",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="width: 100%; aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/8fSgXuPUP38" title="ik zeg niet ja ik zeg niet nee" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-08-15",
    content: `
    <h2>Dier van de dag:</h2>
    <h3>De Schoenbekooievaar</h3>
    <p>Omdat hij zo kijkt:</p>
    <p>
      <img src="images/shoebill.jpg" title="Aura" style="width: 70%; display: block; margin: 20px auto 0;">
      <img src="images/shoebill2.jpg" title="De blik" style="width: 70%; display: block; margin: 20px auto 0;">
    </p>
    <p>En dan nog eens als je ziet hoe groot hij is</p>
    <p>
      <img src="images/shoebill3.webp" title="Wauw." style="width: 70%; display: block; margin: 20px auto 0;">
    </p>
    `
  },

  {
    date: "2026-08-16",
    content: `
      <h2>Nog kleurtjes, wooh!</h2>

      <div class="theme-grid">

      <button class="theme-btn theme-btn--amber" onclick="setTheme('amber', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #E8A940, #C17B2B, #7A2E0E);"></span>
        Origineel
      </button>

      <button class="theme-btn theme-btn--lavendel" onclick="setTheme('lavendel', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #b48fd4, #8a5cb8, #3d1a6e);"></span>
        Bosbes
      </button>

      <button class="theme-btn theme-btn--koper" onclick="setTheme('koper', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #d4824a, #b05a28, #5a1e08);"></span>
        Karamel
      </button>

      <button class="theme-btn theme-btn--kers" onclick="setTheme('kers', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #e06878, #c0304a, #600818);"></span>
        Kers
      </button>

      <button class="theme-btn theme-btn--zand" onclick="setTheme('zand', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #d4a06a, #b07840, #5a3010);"></span>
        Koffie
      </button>

      <button class="theme-btn theme-btn--munt" onclick="setTheme('munt', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #5ab898, #2e8a6a, #083c2c);"></span>
        Munt
      </button>

      </div>

      <p id="theme-confirm" class="theme-confirm"></p>

      <script>
        (function () {
          const confirmEl = document.getElementById('theme-confirm');

          const labels = {
            amber: 'Amber 🍂',
            nacht: 'Nacht 🌙',
            roos:  'Roos 🌸',
            bos:   'Bos 🌿',
            zee:   'Zee 🌊'
          };

          function markActive(theme) {
            document.querySelectorAll('.theme-btn').forEach(function (btn) {
              btn.classList.toggle('active', btn.classList.contains('theme-btn--' + theme));
            });
          }

          window.setTheme = function (theme, btn) {
            if (theme === 'amber') {
              document.documentElement.removeAttribute('data-theme');
            } else {
              document.documentElement.setAttribute('data-theme', theme);
            }
            localStorage.setItem('onzedagen-theme', theme);
            markActive(theme);
            confirmEl.textContent = 'Thema opgeslagen!';
            setTimeout(function () { confirmEl.textContent = ''; }, 2500);
          };

          // Mark whichever theme is currently active on page load
          const current = localStorage.getItem('onzedagen-theme') || 'amber';
          markActive(current);
        })();
      </script>
    `
  },

  {
    date: "2026-08-17",
    content: wavelength(7, "witHaar.jpg", "Dit kleur haar", "mercurius.jpg", "De planeet mercurius", "clouseau.jpg", "Deze groep", "Denken.webp", "Deze first-class mage")
  },

  {
    date: "2026-08-18",
    content: `
    <h2>Plaats van de dag:</h2>
    <h3>Dallol, Ethiopië</h3>
    <p>De heetste bewoonde plaats op aarde met zwavelbronnen en zure meren, maar wel mooie kleuren:</p>
    <p>
      <img src="images/dallol.jpg" title="Aliengewijs" style="width: 80%; display: block; margin: 20px auto 0;">
      <img src="images/dallol2.cms" title="Toch maar oppassen" style="width: 80%; display: block; margin: 20px auto 0;">
    </p>
    `
  },

  {
    date: "2026-08-19",
    content: `
      <h2>Album van de dag</h2>
      <img src="images/PetworthHouse.png" title="Op tour in Engeland en regio Westveld" style="width: 50%; display: block; margin: 20px auto 0;">
      
    `
  },

  {
    date: "2026-08-20",
    content: `
      <h2>Woord van de dag</h2>
      <h3>Hippopotomonstrosesquippedaliofobie</h3>
      <p>De angst voor lange woorden.</p>
      `
  },

  {
    date: "2026-08-21",
    content: `
      <h2>Verhaaltjestijd</h2>
      <p>Vul de woorden in volgens de beschrijving en ontdek je verhaal!</p>

      <div id="madlibs-root"
        data-story="Op een BIJVOEGLIJK dag werd NAAM opgeschrikt door zeker GETAL DIEREN! NAAM ontsnapte naar PLAATS, maar zag niet dat daar een BIJV MONSTER zat! NAAM nam een BIJVOEG VOORWERP, gekregen van PERSOON en versloeg zo MONSTER. Samen met NAAM's geliefde, LIEF leefden ze nog lang en gelukkig."
        data-prompts="naam|Een naam,lief|Een andere naam,bijvoeglijk|Een bijvoeglijk naamwoord,dieren|Een dier (in het meervoud),plaats|Een plaats,bijv|Een bijvoeglijk naamwoord,bijvoeg|Nog een bijvoeglijk naamwoord,getal|Een getal,monster|Een wezen of monster,voorwerp|Een voorwerp,persoon|Een persoon">
      </div>

      <script>window.initMadLibs();<\/script>
    `
  },

  {
    date: "2026-08-22",
    content: `
      <h2>Plant van de dag:</h2>
      <h3>Erwtenplant (Senecio rowleyanus)</h3>
      <p>
        Allemaal bolletjes en de mooie engelse naam "String of Pearls"
      </p>
      <p>
        <img src="images/stringOfPearls.webp" style="width: 80%; display: block; margin: 20px auto 0;">
        <img src="images/stringOfPearls2.jpg" style="width: 80%; display: block; margin: 20px auto 0;">
      </p>
    `
  },

  {
    date: "2026-08-23",
    content: `
      <h2>Weetje van de dag</h2>
      <p>Een groep flamingo's wordt een flamboyance genoemd!</p>
    `
  },

  {
    date: "2026-08-24",
    content: `
      <h2>Liedje van de dag:</h2>
      <p>(Misschien op Spotify luisteren want dit is maar een stukje)</p>
      <iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/0ldPfYO58u8zo9Mmj03z8n?utm_source=generator&si=3d8f457e0c7d4d82" width="80%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
      <img src="images/zelda.gif" title="Link jammende" style="width: 80%; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-08-25",
    content: `
      <h2>(Eigenlijk geen) Mopje van de dag</h2>
      <p>Mars is de enige bekende planeet volledig bewoond door robots!</p>
    `
  },

  {
    date: "2026-08-26",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Stuur je geliefde 5 foto's van iets geel.
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♥</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Hartjes</p>
          <p class="quest-reward-hearts">+5 ♥</p>
        </div>
      </div>
    `
  },

  {
    date: "2026-08-27",
    content: `
    <h2>Quote van de dag:</h2>
      <p>
        <blockquote>“Sometimes I wonder if I wouldn’t be such a feminist if I had bigger tits.”</blockquote>
        <i>- Fleabag</i>
        <br>
        <p>
        <img src="images/fleabag.jpg" title="Queen." style="width: 60%; display: block; margin: 20px auto 0;">
      </p></p>
    `
  },

  {
    date: "2026-08-28",
    content: puzzelVanDeDag('<p><a href="https://murdoku.com/play/"><h3>Murdoku</h3></a></p><p>Beetje sudoku maar dan met een moord! jawadde! Goedgekeurd door Maite!</p>')
  },

  {
    date: "2026-08-29",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="width: 100%; aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/Jr-zvdKivig" title="Water? Do you want to poison me or something Meme" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-08-30",
    content: `
    <h2>Plaats van de dag:</h2>
    <h3>Alien Throne in New Mexico</h3>
    <img src="images/alienThrone.jpg" title="Aliengewijs" style="width: 80%; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-08-31",
    content: wavelength(9, "evanCall.jpg", "Deze componist voor de soundtrack in mijn leven", "Schaak.png", "Deze opening", "uxie.jpg", "Deze pokémon", "lars.jpg", "Deze persoon om mee opgesloten te zitten in een escape room")
  },

  {
    date: "2026-09-01",
    content: `
      <h2>Woord van de dag</h2>
      <h3>Koekwous</h3>
      <p>Een dom of vreemd persoon</p>
      `
  },

  {
    date: "2026-09-02",
    content: `
      <h2>Weetje van de dag</h2>
      <p>In de jaren 80 en 90 gaf de Zweedse marine miljoenen uit aan het opsporen van snel getik waarvan ze dachten dat het geheime Russische duikboten waren.
        Het bleek te gaan om de scheten van gigantische scholen haring. Toepasselijk FRTs (Fast Repetitive Ticks) genoemd. Haringen doen dit vooral 's nachts om de school samen te houden bij lage visibiliteit.</p>
    `
  },

  {
    date: "2026-09-03",
    content: `
      <h2>Time-waster van de dag:</h2>
      <p><a href="https://gesture-synth-weld.vercel.app/">Muziekgewijs</a></p>
      <p>Ik snapte er niks van maar er staat een vraagteken met uitleg linksonder :)</p>
    `
  },

  {
    date: "2026-09-04",
    content: `
    <h2>Dier van de dag:</h2>
    <h3>De Laaglandstreeptenrek</h3>
    <p>Een soort egel-achtig dingetje met coole stekels waarmee hij ook geluid maakt als hij bedreigd wordt:</p>
    <p>
      <img src="images/egel.jpg" title="Aura" style="width: 70%; display: block; margin: 20px auto 0;">
      <img src="images/egel2.jpg" title="De blik" style="width: 70%; display: block; margin: 20px auto 0;">
      <iframe style="width: 30%; aspect-ratio: 352/626;" src="https://www.youtube.com/embed/atZLJpXTpnc" title="Lowland streaked tenrec stridulation in Masoala, Madagascar" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </p>
    `
  },

  {
    date: "2026-09-05",
    content: `
      <h2>Plant van de dag:</h2>
      <h3>Gollum (crassula ovata)</h3>
      <p>
        Lange buisjes die blijkbaar lijken op de vingers van Smeagol, dus wordt de plant Gollum genoemd!
      </p>
      <p>
        <img src="images/gollumPlant.jpg" style="width: 80%; display: block; margin: 20px auto 0;">
        <img src="images/gollumPlant3.jpg" style="width: 80%; display: block; margin: 20px auto 0;">
        <img src="images/gollumPlant2.jpg" style="width: 80%; display: block; margin: 20px auto 0;">
      </p>
    `
  },

  {
    date: "2026-09-06",
    content: `
      <h2>Foto van de dag</h2>
      <p>1 Jaar geleden vandaag! Wat een schatjes.</p>
      <img src="images/Sander.jpg" title="Njam" style="width: 80%; display: block; margin: 20px auto 0;">
      
    `
  },

  {
    date: "2026-09-07",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/79Usn4POWC308crb9UA1Rb?utm_source=generator&si=46b9cd452c2b4636")
  },

  {
    date: "2026-09-08",
    content: `
      <h2>Mopje van de dag</h2>
      <p>Brand in een weeshuis...</p>
      <br>
      <p>---</p>
      <br>
      <p>Wegwezen!</p>
    `
  },

  {
    date: "2026-09-09",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Neem een selfie met iemand die je geliefde niet kent en stuur hem door!
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♦</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Respectpunt</p>
          <p class="quest-reward-hearts">+1 ♦</p>
        </div>
      </div>
    `
  },

  {
    date: "2026-09-10",
    content: quoteVanDeDag("I wear suits now.", "Richard \"Richie\" Jerimovich", "richie.jpg", "Forks")
  },

  {
    date: "2026-09-11",
    content: `
      <h2>Puzzel van de dag:</h2>
      <p>Als 3 wetenschappers 3 uur nodig hebben om 3 databanken toe te voegen op EMODnet, hoeveel uur hebben 15 wetenschappers dan nodig voor 15 databanken?</p>
    `
  },

  {
    date: "2026-09-12",
    content: `
      <h2>Weetje van de dag</h2>
      <p>Pistachenootjes worden getransporteerd onder de veiligheidscode "4.2 dangerous goods" omdat ze soms spontaan in brand schieten!<br>(Enkel wanneer verpakt in grote hoeveelheden 't schijnt)</p>
    `
  },

  {
    date: "2026-09-13",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="width: 100%; aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/9KNV4UXTd3k" title="Mand! De korte versie, zonder intro" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-09-14",
    content: `
    <h2>Plaats van de dag:</h2>
    <h3>Darvaza-krater, Turkmenistan</h3>
    <p>"De poort naar de hel" is een gaskrater die al meer dan 50 jaar continu brandt, midden in de woestijn.</p>
    <img src="images/krater.jpg" title="swarm" style="width: 80%; display: block; margin: 20px auto 0;">
    <img src="images/krater2.jpg" title="Mooi achter het hekje blijven" style="width: 80%; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-09-15",
    content: wavelength(6, "Barbarian.png", "Deze DnD klasse", "rotella.webp", "Dit snoepje", "sandy.webp", "Dit Spongebob personage", "carmy.webp", "Deze huisgenoot")
  },

  {
    date: "2026-09-16",
    content: fotoVanDeDag("OudeFoto5.png", "Go voetbal!")
  },

  {
    date: "2026-09-17",
    content: woordVanDeDag("Petrichor", "De geur die vrijkomt wanneer het na een lange droge periode weer gaat regenen.")
  },

  {
    date: "2026-09-18",
    content: `
      <h2>Dier van de dag:</h2>
      <h3>Harriet (Een galapagosreuzenschildpad)</h3>
      <p>
        Harriet was een huisdier van Charles Darwin. Darwin stierf in 1882, Harriet stierf in 2006 op een leeftijd van 176 bij haar eigenaar van toen, Steve Irwin!
      </p>
      <p>
        <img src="images/harriet.avif" style="width: 80%; display: block; margin: 20px auto 0;">
        <img src="images/harriet2.webp" style="width: 80%; display: block; margin: 20px auto 0;">
      </p>
    `
  },

  {
    date: "2026-09-19",
    content: plantVanDeDag("Geluksklaver", "Oxalis triangularis", "Precies allemaal kleine vlindertjes!", "shamrock.webp", "shamrock2.jpg", "shamrock3.jpg", "shamrock4.jpg")
  },

  {
    date: "2026-09-20",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/4YDbjd5K0tNntyeWg0HSY8?utm_source=generator&si=86e7a18267844900", "", "drinkGif.gif")
  },

  {
    date: "2026-09-21",
    content: fotoVanDeDag("Wij.jpg", "Hoezeee!", "Wooooh, De honderdste dag! Zie je nog altijd even graag en stiekem liever en liever.<br>Ik kan niet geloven hoeveel geluk ik heb met jou en ben blij met elke dag ❤️<br>Kleffe Luca, out! xx")
  },

  {
    date: "2026-09-22",
    content: `
      <h2>Weetje van de dag</h2>
      <p>Wilhelm Conrad Röntgen heeft de X-rays ontdekt, tijdens zijn ontdekking gaf hij de stralen een tijdelijke naam "X-straal" omdat hij nog niet wist wat ze waren.<br>Ondanks zijn protest is de naam blijven plakken.<br>(De naar hem vernoemde naam röntgenstralen wordt ook veel gebruikt en hij kreeg een nobelprijs, dus hij zal hem niet te veel zorgen maken. Hij is ook dood, dus dat helpt)</p>
    `
  },

  {
    date: "2026-09-23",
    content: quoteVanDeDag("Cool. Cool cool cool.", "Abed Nadir", "abed.webp", "On the spectrum? None of ya business.")
  },

  {
    date: "2026-09-24",
    content: `
      <h2>Time-waster van de dag:</h2>
      <p><a href="https://enclose.horse/tutorial">Paardje</a></p>
      <p>Je moet het paard omringen met muren en zoveel mogelijk veldjes innemen.</p>
    `
  },

  {
    date: "2026-09-25",
    content: mopVanDeDag("ElementLik.jpg")
  },

  {
    date: "2026-09-26",
    content: fotoVanDeDag("Rico.png", "Sint en gekke Piet")
  },

  {
    date: "2026-09-27",
    content: plaatsVanDeDag("Giant's Causeway", "Noord-Ierland", "Allemaal zeshoekige basaltzuilen. Er is daar iets gefilmd van Game of Thrones ook zeker?", "giant.webp", "giant2.jpg", "giant3.jpg")
  },

  {
    date: "2026-09-28",
    content: `
      <h2>Puzzel van de dag</h2>
      <p>Wat staat hier?</p>
      <p><img src="images/droedel.png" style="width: 30%; display: block; margin: 20px auto 0;"></p>
      <details class="spoiler">
        <summary>Klik hier voor het antwoord!</summary>
        <p>Revolver</p>
      </details>
    `
  },

  {
    date: "2026-09-29",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Stuur je geliefde 5 foto's van iets blauw
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♥</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Hartjes</p>
          <p class="quest-reward-hearts">+5 ♥</p>
        </div>
      </div>
    `
  },

  {
    date: "2026-09-30",
    content: wavelength(4, "Cirrus.avif", "Deze wolk", "pizzaFunghi.jpg", "Deze Dr Oetker pizza", "cowboyHat.jpg", "Dit hoofddeksel", "step.jpg", "Dit vervoersmiddel")
  },

  {
    date: "2026-10-01",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="aspect-ratio: 374/664; width: 30%" src="https://www.youtube.com/embed/0RcWcz6u-zk" title="2 karren joh #shorts" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-10-02",
    content: DierVanDeDag("Dumbo Octopus", "KIJK HOE KJOET (allee die laatste iets minder, maar we zien hem ook graag)", "Dumbo.webp", "Dumbo2.jpg", "Dumbo3.jpg")
  },

  {
    date: "2026-10-03",
    content: `
      <h2>Weetje van de dag</h2>
      <p>De "football huddle" is uitgevonden door het American football team van de Gallaudet universiteit. Ze waren doof en wouden zo hun gebarentaal verstoppen voor de tegenstander.</p>
        <img src="images/huddle.jpg" style="width: 70%; display: block; margin: 20px auto 0;">
    `
  },

  {
    date: "2026-10-04",
    content: plantVanDeDag("Bekerplant", "Nepenthes", "Een vleesetende plant in de vorm van een beker. Op de rand zit nectar, maar de binnenkant is heel glad en dan vallen de beestjes erin! Stiekeme rakker die nepenthes.", "vleeseet.jpg", "vleeseet2.jpg", "vleeseet3.jpg")
  },

  {
    date: "2026-10-05",
    content: woordVanDeDag("Autologische woorden", "Autologische woorden zijn woorden die zichzelf beschrijven: <b>Vijflettergrepig</b> heeft vijf lettergrepen, <b>Kort</b> is kort en <b>afk.</b> is een afkorting.")
  },

  {
    date: "2026-10-06",
    content: fotoVanDeDag("FotoTheo.JPG", "Kijk hoe klein ❤️")
  },

  {
    date: "2026-10-07",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/45Rxu7AonOsMOHmNBnjQ2y?utm_source=generator&si=b4e1ccdd86284862")
  },

  {
    date: "2026-10-08",
    content: quoteVanDeDag("Ik heb slaaptekort want ik slaap te kort", "Boef", "boef.jpg")
  },

  {
    date: "2026-10-09",
    content: mopVanDeDag("shrodinger.jpeg")
  },

  {
    date: "2026-10-10",
    content: plaatsVanDeDag("Racetrack Playa", "Californië", 'Een meerbodem in Death Valley met "sailing stones". Het is nog maar vrij recent dat ze weten hoe het komt: Het water dat \'s nachts bevriest en \'s morgens breekt vormt grote ijsplaten. Als er genoeg wind is worden die dan verschoven en duwen ze tegen de stenen!', "racetrack.jpg", "racetrack2.jpg", "racetrack3.jpg")
  },

  {
    date: "2026-10-11",
    content: `
      <h2>Raadsel van de dag:</h2>
      <p>
        Je maakt (veel) frambozenconfituur met je papa en je hebt exact 6 liter water nodig.
      </p>
      <p>
        Jammergenoeg heb je maar 2 emmers. Een emmer van 4 liter en een emmer van 9 liter.<br>
        Hoe kan je toch exact 6 liter afmeten? Je hebt een kraan met zoveel water als je wil.
      </p>
      <details class="spoiler">
        <summary>Klik hier voor het antwoord</summary>
        <ul>
          <li>Vul de emmer van 9 liter</li>
          <li>Giet ze over in de emmer van 4 liter, er blijft 5 liter over</li>
          <li>Giet de emmer van 4 liter leeg</li>
          <li>Vul ze opnieuw met de andere emmer, er blijft nu nog 1 liter over</li>
          <li>Giet de emmer van 4 liter opnieuw leeg en vul ze met de laatste liter</li>
          <li>Vul de emmer van 9 liter opnieuw</li>
          <li>Giet water in de emmer van 4 liter tot ze vol is</li>
          <li>Er blijft nu nog 6 liter over in de emmer van 9 liter</li>
        </ul>
      </details>
    `
  },

  {
    date: "2026-10-12",
    content: `<h2>Nutteloos weetje van de dag:</h2>
      <p>We slaan PNGs op op vogels<br>Dus ja<br>Da's een ding<br><br></p>
      <p>Wetenschappers hebben een prentje van een vogel opgeslagen als geluid en laten horen aan een spreeuw. Die heeft het dan gezongen en dat konden ze weer omzetten in de afbeelding</p>
      <img src="images/starling.jpg" title="Is de vogel dan hardware?" style="width: 80%; display: block; margin: 20px auto 0;">
      `
  },

  {
    date: "2026-10-13",
    content: `
      <h2>Winkel</h2>

      <!-- ═══════════════════════════════════════════════════
          WINKELHOUDER — verander src naar jouw foto/afbeelding
          en pas de naam en tekst aan
      ═══════════════════════════════════════════════════ -->
      <div class="shop-keeper">
        <img class="shop-keeper-img" src="images/TomHolland.webp" alt="Winkelhouder">
        <div class="shop-keeper-bubble">
          <p class="shop-keeper-name">Koopman Tom</p>
          <p class="shop-keeper-speech">Ha daar ben je weer! Blij je te zien.<br>Ik heb een aantal nieuwe dingen voor mijn beste klant...<br>En enige...<br>Laat maar weten waar je oog op valt!</p>
        </div>
      </div>

      <!-- ═══════════════════════════════════════════════════
          ITEMS — kopieer een .shop-item blok voor elk item
          Verander: img src, naam, beschrijving, symbool en prijs
      ═══════════════════════════════════════════════════ -->
      <div class="shop-grid">

        <div class="shop-item">
          <img class="shop-item-img" id="shop-image" src="images/voucher.png">
          <div class="shop-item-body">
            <p class="shop-item-name">Keuze Voucher</p>
            <p class="shop-item-desc">Wanneer je deze bon inwisselt mag jij bepalen wie de huidige keuze maakt. Geldig voor één keuze.<br><br>- 3 bonnen op voorraad -</p>
          </div>
          <div class="shop-item-footer">
            <span class="shop-item-price"><span class="shop-currency-symbol">♥</span> 3</span>
          </div>
        </div>

        <div class="shop-item">
          <img class="shop-item-img" id="shop-image" src="images/Vraagteken.webp" alt="Item 2">
          <div class="shop-item-body">
            <p class="shop-item-name">Iets lekkers</p>
            <p class="shop-item-desc">Laat je verrassen door onze huis-chef met een snack voor jou en je vriend.</p>
          </div>
          <div class="shop-item-footer">
            <span class="shop-item-price"><span class="shop-currency-symbol">♥</span> 5</span>
          </div>
        </div>

        <div class="shop-item">
          <img class="shop-item-img" id="shop-image" src="images/kader.jpg">
          <div class="shop-item-body">
            <p class="shop-item-name">Ingekaderde foto</p>
            <p class="shop-item-desc">Een cute of grappige foto van jou en je liefje ingekaderd. Om naar te staren ofzo.</p>
          </div>
          <div class="shop-item-footer">
            <span class="shop-item-price"><span class="shop-currency-symbol">♥</span> 9</span>
          </div>
        </div>

        <div class="shop-item">
          <img class="shop-item-img" id="shop-image" src="images/diner.jpg" alt="Item 3">
          <div class="shop-item-body">
            <p class="shop-item-name">Etentje</p>
            <p class="shop-item-desc">Eens lekker gaan eten met je lief.</p>
          </div>
          <div class="shop-item-footer">
            <span class="shop-item-price"><span class="shop-currency-symbol">♥</span> 10</span>
            <span class="shop-item-price"><span class="shop-currency-symbol">♦</span> 1</span>
          </div>
        </div>

      </div>
    `
  },

  {
    date: "2026-10-14",
    content: wavelength(10, "kazachstan.svg", "Deze vlag van een land", "Koffiekoek.jpg", "Deze koffiekoek", "GoodWillHunting.jpg", "Deze film", "OuterWilds.avif", "Dit spelletje")
  },

  {
    date: "2026-10-15",
    content: DierVanDeDag("Rode Lipvleermuisvis", "Hihi want hij is een beetje boos:", "lipvleermuisvis.jpg", "lipvleermuisvis2.jpg", "lipvleermuisvis3.jpg")
  },

  {
    date: "2026-10-16",
    content: fotoVanDeDag("FotoTheo2.JPG", "Zoek het konijn")
  },

  {
    date: "2026-10-17",
    content: woordVanDeDag("Contraniemen (of auto-antoniemen)", "Woorden die het tegenovergestelde zijn van zichzelf:<ul><li><b>Zelfbewust</b>: Zelfbewust handelen kan zelfzeker zijn, maar zich zeer zelfbewust voelen is juist onzekerheid</li><li><b>sanctioneren</b>: Iets sanctioneren is iets toestaan, maar een sanctie ontvangen (of ook sanctioneren) is dan weer een straf of verbod</li></ul><p>Er zijn ook Engelse:</p><ul><li><b>To drop</b>: Iets releasen of opstarten (zoals een muziekalbum) of iets laten vallen en niet meer verderzetten</li><li><b>To dust</b>: Iets afstoffen of juist stof dat ergens opkomt</li><li><b>Earthbound</b>: iets of iemand op aarde of juist in de ruimte dat op weg is naar de aarde</li></ul><b>Obbligato</b> is een term in de muziek voor een deel dat verplicht is of exact zoals beschreven moet gespeeld worden, maar kan blijkbaar ook gebruikt worden voor een stuk dat optioneel is (bijvoorbeeld een moeilijk deel met een makkelijker alternatief)")
  },

  {
    date: "2026-10-18",
    content: plantVanDeDag("Venus Flytrap", "Dionaea muscipula", "De OG van vleesetende planten 💪", "venusFlytrap.jpg", "venusFlytrap2.jpg", "venusFlytrap3.jpg")
  },

  {
    date: "2026-10-19",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="aspect-ratio: 834/469; width: 90%" src="https://www.youtube.com/embed/4jIPmdKfBqk" title="Ik Ga Zeker Nog Een Kind Slaan" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-10-20",
    content: `
      <h2>Nog kleurtjes, wooh!</h2>

      <p>Je kan altijd terug veranderen op de pagina's van:
      <ul>
        <li>17 juli</li>
        <li>16 augustus</li>
      </ul>
      </p>

      <div class="theme-grid">

      <button class="theme-btn theme-btn--aang" onclick="setTheme('aang', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #f5c518, #e08b00, #6e3a00);"></span>
        Aang
      </button>

      <button class="theme-btn theme-btn--toph" onclick="setTheme('toph', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #a9a79a, #78776c, #33322c);"></span>
        Toph
      </button>

      <button class="theme-btn theme-btn--iroh" onclick="setTheme('iroh', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #b9ab6e, #8a7c42, #3e3715);"></span>
        Iroh
      </button>

      <button class="theme-btn theme-btn--zuko" onclick="setTheme('zuko', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #ffb26b, #b8412a, #16100e);"></span>
        Zuko
      </button>

      <button class="theme-btn theme-btn--azula" onclick="setTheme('azula', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #a5ecff, #2196bd, #080d12);"></span>
        Azula
      </button>

      <button class="theme-btn theme-btn--sokka" onclick="setTheme('sokka', this)">
        <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #dcc79a, #3f7bab, #0c1420);"></span>
        Sokka
      </button>

      </div>

      <p id="theme-confirm" class="theme-confirm"></p>

      <script>
        (function () {
          const confirmEl = document.getElementById('theme-confirm');

          const labels = {
            amber:    'Origineel 🍂',
            lavendel: 'Bosbes 🫐',
            koper:    'Karamel 🍮',
            kers:     'Kers 🍒',
            zand:     'Koffie ☕',
            munt:     'Munt 🌿',
            aang:     'Aang 💨',
            toph:     'Toph 🪨',
            iroh:     'Iroh 🍵',
            zuko:     'Zuko 🔥',
            azula:    'Azula ⚡',
            sokka:    'Sokka 🪃'
          };

          function markActive(theme) {
            document.querySelectorAll('.theme-btn').forEach(function (btn) {
              btn.classList.toggle('active', btn.classList.contains('theme-btn--' + theme));
            });
          }

          window.setTheme = function (theme, btn) {
            if (theme === 'amber') {
              document.documentElement.removeAttribute('data-theme');
            } else {
              document.documentElement.setAttribute('data-theme', theme);
            }
            localStorage.setItem('onzedagen-theme', theme);
            markActive(theme);
            confirmEl.textContent = (labels[theme] || 'Thema') + ' opgeslagen!';
            setTimeout(function () { confirmEl.textContent = ''; }, 2500);
          };

          // Mark whichever theme is currently active on page load
          const current = localStorage.getItem('onzedagen-theme') || 'amber';
          markActive(current);
        })();
      </script>
    `
  },

  {
    date: "2026-10-21",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/7qfoq1JFKBUEIvhqOHzuqX?utm_source=generator&si=2495e5240b794a0e", "Eventjes een Hamilton pauze x", "kingGeorge.gif")
  },

  {
    date: "2026-10-22",
    content: `
      <h2>Time-waster van de dag:</h2>
      <p><a href="https://krillion.io/">One in a Krillion</a></p>
      <p>Geef een antwoord op de vraag, maar ga voor het minst gegeven antwoord!</p>
    `
  },

  {
    date: "2026-10-23",
    content: `
      <h2>Weetje van de dag:</h2>
      <p>
        De sandwich is vernoemd naar John Montagu, de graaf van Sandwich. Hij zou de sandwich uitgevonden hebben om te kunnen gokken en eten tegelijkertijd!
      </p>
    `
  },

  {
    date: "2026-10-24",
    content: quoteVanDeDag("Give a man a fire and he's warm for a day, but set fire to him and he's warm for the rest of his life.", "Terry Pratchett", "TerryPratchett.webp", "Slimme man?")
  },

  {
    date: "2026-10-25",
    content: `<h2>Mopje van de dag</h2><p>Een vrouw zit op de begrafenis van haar pas overleden man. Een man komt naar haar toe en vraagt: "Zou ik iets mogen zeggen?"<br><br>"Ja hoor, ga uw gang", zegt de vrouw<br><br>De man gaat staan, schraapt zijn keel en zegt: "plethora", hij gaat weer zitten.<br><br>"Dankjewel", zegt de vrouw, "Dat betekent veel."</p>`
  },

  {
    date: "2026-10-26",
    content: fotoVanDeDag("RicoSneeuw.jpg", "Ice-cold", "Jarige job! 🥳")
  },

  {
    date: "2026-10-27",
    content: plaatsVanDeDag("Son Doong Grot", "Vietnam", "'s Werelds grootste grot, heel mooi met jungle erin en ondergrondse rivieren", "sonDoon.jpg", "SonDoon2.jpg", "sonDoon3.jpg")
  },

  {
    date: "2026-10-28",
    content: puzzelVanDeDag("Kan je de munten op een rij leggen zoals in de foto? Je mag maar 1 munt verplaatsen per keer, je mag geen andere munten duwen en je mag een munt pas loslaten als ze 2 andere munten raakt!", "centjesPuzzel2.webp", "", "oplossingCentjes.png")
  },

  {
    date: "2026-10-29",
    content: wavelength(7, "RightHandMan.webp", "Dit Hamilton liedje", "herfstvakantie.jpeg", "Deze schoolvakantie", "woensdag.webp", "Deze dag van de week", "emoji.png", "Deze emoji")
  },

  {
    date: "2026-10-30",
    content: DierVanDeDag("Bladslak (Costasiella kuroshimae)", "<p>Ok, we hebben al eens de zeeslak gehad, maar dit is een extra coole zeeslak. Ze kan zichzelf onthoofden en haar hele lijf opnieuw groeien en dat doet ze om parasieten te verwijderen.</p><p>Na enkele uren (afhankelijk van de leeftijd) kan ze weer eten en na 7 dagen heeft ze een nieuw hart.</p><p>Go zeeslakken!</p>", "zeeslak3.jpg")
  },

  {
    date: "2026-10-31",
    content: woordVanDeDag("Escherzin", "<p>Escher-zinnen zijn zinnen die op het eerste zicht normaal lijken, maar eigenlijk nergens op slaan:</p><ul><li>Er zijn meer mensen naar Berlijn geweest dan ik ben geweest.</li><li>Ik ga morgen naar de bakker, maar bij aankomst bleek hij gesloten.</li></ul>")
  },
  
  {
    date: "2026-11-01",
    content: `
      <h2>Weetje van de dag:</h2>
      <p>
        Het pauze-symbool komt van het muzikale symbool voor een cesuur!
      </p>
    `
  },

  {
    date: "2026-11-02",
    content: plantVanDeDag("Pando", "Populus tremuloides", "Pando is een gigantische kolonie van trillende esp. Het zien er veel bomen uit, maar ze delen allemaal hetzelfde wortelstelsel dus is het eigenlijk één organisme", "pando.jpg", "pando2.jpg", "pando3.jpg")
  },

  {
    date: "2026-11-03",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="aspect-ratio: 478/849; width: 30%" src="https://www.youtube.com/embed/wuHkmy-UOIA" title="Please can i have the red 😂 the end is ⬆️😂 #shorts" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-11-04",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Stuur je geliefde 5 foto's van iets paars
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♥</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Hartjes</p>
          <p class="quest-reward-hearts">+5 ♥</p>
        </div>
      </div>
    `
  },

  {
    date: "2026-11-05",
    content: fotoVanDeDag("raket.webp", fotoText="Vogels schrikken zich een hoedje")
  },

  {
    date: "2026-11-06",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/6OKUhXuJMvoVPde9fMJJzy?utm_source=generator")
  },

  {
    date: "2026-11-07",
    content: `
      <h2>Time-waster van de dag:</h2>
      <p><a href="https://magnitudle.com/size-it-up/pop-culture">Size it up!</a></p>
      <p>Hoe groot is Treebeard vergeleken met een voetbalgoal?<br>Dit zijn de pop-culture dingen, maar je kan ook spelen met echte-wereld-dingen 😊</p>
    `
  },

  {
    date: "2026-11-08",
    content: quoteVanDeDag("No mourners. No funerals", "Leigh Bardugo, Six of Crows", "sixOfCrows.avif")
  },

  {
    date: "2026-11-09",
    content: mopVanDeDag("jezusGitaar.png")
  },

  {
    date: "2026-11-10",
    content: plaatsVanDeDag("Kawah Ijen vulkaan", "Indonesië", "Vulkaan waar door de zwavelgassen blauwe vlammen ontstaan en de lava blauw lijkt", "blauweVulkaan.avif", "blauweVulkaan2.jpg", "blauweVulkaan3.jpg")
  },

  {
    date: "2026-11-11",
    content: puzzelVanDeDag("Kan je alle kleuren verbinden? je mag geen kleuren kruisen!", "verbinden.jpeg", "", "verbindenOplossing.png")
  },

  {
    date: "2026-11-12",
    content: weetjeVanDeDag("Start langs de ene kant bij de kleinst gekende afstand, 'de Planck-lengte', en langs de andere kant de grootste, het waarneembaar universum.<br>Als je nu telkens de kleinste afstand 10 keer vergroot en de grootste 10 keer verkleint, komen ze elkaar tegen rond 0.1mm, de grootte van een menselijke eicel.")
  },

  {
    date: "2026-11-13",
    content: DierVanDeDag("Pangolin", "Omdat ze zo coole schubben hebben en lopen als stiekeme rakkertjes", "pangolin.jpg", "pangolin2.jpg", "pangolin3.webp")
  },

  {
    date: "2026-11-14",
    content: plantVanDeDag("Grootste individuele bloem", "Rafflesia arnoldii", "Dit is een parasitaire plant waarvan de bloem een diameter tot 1 meter kan hebben, wauw!<br>De plant heeft geen bladeren, stengel of wortels, maar leeft in een gastheerplant en wordt grotendeels pas zichtbaar wanneer ze bloeit, cool?<br>De bloem kan tot 11kg wegen en ruikt naar rottend vlees. Oh.", "groteBloem.jpg", "groteBloem2.jpg", "groteBloem3.jpg")
  },

  {
    date: "2026-11-15",
    content: fotoVanDeDag("rolypoly.jpg", "kjoet", "4 jaar oude imker, afgeleid door een insectje")
  },

  {
    date: "2026-11-16",
    content: woordVanDeDag("Tuinpadzinnen", "<p>Tuinpadzinnen zijn zinnen die grammaticaal correct zijn, maar je eerst op het verkeerde been zetten:</p><ul><li>De oude stal van de boer maar werd gepakt.</li><li>The old man the boat.</li></ul>")
  },

  {
    date: "2026-11-17",
    content: wavelength(1, "hobbyHorse.webp", "Deze sport", "benCrabbe.jpg", "Deze TV-presentator", "Ram.jpg", "Dit sterrenbeeld (niet de mensen die dit zijn)", "Leander.webp", "Dit Hogwarts personage")
  },

  {
    date: "2026-11-18",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/3uYDO9dPLTVrgfwg7EYXSf?utm_source=generator&si=4862b69835db4ea0", "Lied van één van de grootste rappers aller tijden, beste stukje rond 1:45, maar alles luisteren voor de beste ervaring.", "kanye.gif")
  },

  {
    date: "2026-11-19",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="aspect-ratio: 1105/829; width: 90%" src="https://www.youtube.com/embed/NVZrGCegjCM" title="Ik denk dat er een oven op mijn kop ligt." frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-12-07",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Stuur je geliefde 5 foto's van iets roods
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♥</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Hartjes</p>
          <p class="quest-reward-hearts">+5 ♥</p>
        </div>
      </div>
    `
  },

  {
    date: "2026-11-21",
    content: `
      <h2>Time-waster van de dag:</h2>
      <p><a href="https://townscaper.org/">Townscaper</a></p>
      <p>Voor de innerlijke stadsarchitect in elk van ons.</p>
    `
  },

  {
    date: "2026-11-22",
    content: quoteVanDeDag(`“Well,----me,” he said. “A----ing wizard. I hate----ing wizards!”<br>“You shouldn’t----them, then,” muttered one of his henchmen, effortlessly pronouncing a row of dashes.`, "Terry Pratchett, één van mijn nieuwe favoriete schrijvers", "TerryPratchett.webp")
  },

  {
    date: "2026-11-23",
    content: weetjeVanDeDag("Een kerel in de 16de eeuw had GOD BE WITH YE afgekort als GOD B W YE, dat werd dan gelezen als GOODBYE en daarom zeggen we nu goodbye. Door 16de eeuwse chattaal.")
  },

  {
    date: "2026-11-24",
    content: `
      <h2>Dingetje van de dag:</h2>
      <p>Je hoort wat je leest 😯</p>
      <iframe style="aspect-ratio: 476/849; width: 50%" src="https://www.youtube.com/embed/U_vDLxHHtCo" title="Do you hear &quot;Oh Barbie&quot; or &quot;Oh F*CK&quot;???" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-11-25",
    content: fotoVanDeDag("computerRijst.png", "Of gewoon een gigantische rijstkorrel?", "De kleinste computer naast een rijstkorrel")
  },

  {
    date: "2026-11-26",
    content: `<h2>Plaats van de dag:</h2>
      <p>Deze 2 meren in British-Columbia in Canda genaamd \"Another Lake\" en \"And Another Lake\"</p>
      <img src="images/candaLakes.jpg">`
  },

  {
    date: "2026-11-27",
    content: woordVanDeDag("Isogram", "Een isogram is een woord waar elke letter maar één keer voorkomt. \"Vier\", \"Kleur\" en \"Isogram\" zijn isogrammen. Het langste dat ik online vond was <b>\"Whiskeyproducent\"</b>. Leuk voor als je mensen wil pesten bij Galgje.")
  },

  {
    date: "2026-11-28",
    content: wavelength(3, "Bart.webp", "Dit musical onderwerp", "cena.avif", "Deze acteur", "Ezel.jpeg", "Deze wekker", "queen.jpg", "Deze album cover")
  },

  {
    date: "2026-11-29",
    content: puzzelVanDeDag("<p>Er zijn 12 balletjes, ze wegen allemaal hetzelfde, behalve één. De bal kan zwaarder of lichter zijn dan de andere. Je hebt een balans die je 3 keer mag gebruiken. Hoe bepaal je welke bal een ander gewicht heeft dan de rest en is deze zwaarder of lichter?</p><p>Deze is echt een moeilijke, heb het zelf opgegeven, dus voor als je je eens hard verveelt xxx</p>", "captainHolt.jpg", `<a href="https://codingnconcepts.com/puzzle/12-balls-weight-puzzle/">Jeetje</a>`)
  },

  {
    date: "2026-11-30",
    content: plantVanDeDag("Hyperion, kustmammoetboom", "Sequoia sempervirens", "Hyperion, de grootste boom op aarde staat in Californië en is 116m hoog!", "Hyperion.jpg")
  },

  {
    date: "2026-12-01",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/7IEeHXr2ShUYCXAZdMMmeL?utm_source=generator&si=79f00e7ef4984bc7", "YOU MEEK MAAI DRIEMS-- 🎵", "500DaysofSummer.gif")
  },

  {
    date: "2026-12-02",
    content: DierVanDeDag("Shima Enaga", "KIJK HOE FLUFFY<br>Dit zijn vogeltjes van het Japanse eiland Hokkaido. Ze zijn een goeie 10cm groot en staan ook bekend als 'Snow Fairy'", "shima1.jpg", "shima2.jpg", "shima3.jpg")
  },

  {
    date: "2026-12-19",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="aspect-ratio: 989/457; width: 90%" src="https://www.youtube.com/embed/DtTfjj1Xxe0" title="Fietsen is fietsen (man bijt hond)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-12-04",
    content: weetjeVanDeDag(`(Vervelend weetje van de dag) Er is wetenschappelijk onderzoek gedaan naar het inpakken van vierkantjes in een vierkant. Dit is tot nu toe de meest efficiënt gevonden manier om 17 vierkanten in één groot vierkant te leggen:<br><img src="images/vierkantenInVierkant.gif" style="width: 50%; display: block; margin: 20px auto 0;">`)
  },

  {
    date: "2026-12-05",
    content: fotoVanDeDag("DSC_0020.JPG", "Cool en zo, jwz", "OG's")
  },

  {
    date: "2026-12-03",
    content: `
      <h2>Time-waster van de dag:</h2>
      <p><a href="https://plasmastarfish.itch.io/pack">Ik ga op reis en ik neem mee...</a></p>
      <p>- Satisfying inpak dingetje -</p>
    `
  },

  {
    date: "2026-11-20",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Kan je een korok voor mij vinden? Koroks zien er ongeveer zo uit:
          </p>
          <img src="images/korokQuest.webp">
          <p class="quest-description">
            Het is lang geleden dat ik deze korok gezien heb. Ik weet nog dat ik samen naar de WK-finale voetbal wou kijken, maar hij bleef de hele tijd zoeken naar de wavelength van die dag... 
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♥</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Hartjes</p>
          <p class="quest-reward-hearts">+3 ♥</p>
        </div>
      </div>
    `
  },

  {
    date: "2026-12-08",
    content: quoteVanDeDag("An escalator can never break; it can only become stairs.", "Mitch Hedberg","MitchHedberg.webp")
  },

  {
    date: "2026-12-09",
    content: plaatsVanDeDag("Yellowstone", "Verenigde Staten", "Yellowstone ken je waarschijnlijk, maar wist je ook dat ongeveer 2/3 van alle actieve geisers in de wereld zich hier bevinden? Er zijn er jaarlijks tussen de 500 en 700! Jawadde, een plaats en een weetje op dezelfde pagina, wat een dag!", "Yellowstone.webp", "Yellowstone2.jpg")
  },

  {
    date: "2026-12-10",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/2GoFdlHGCNo4LjTRPxitpw?utm_source=generator&si=4ab1b1d3dbd24eeb", "GELUKKIGE JAMESDAG ❤️", "JamesNewtonHoward.jpg")
  },

  {
    date: "2026-12-11",
    content: puzzelVanDeDag("<p>Help! Er is een valkparkiet ontsnapt in de Tom&Co!<br><br>Je weet dat de deugeniet zich verstop in één van de vijf gaten in het dak van de winkel. Jammergenoeg heb je per dag maar de tijd om één van de gaten te controleren. En wat erger is, na elke dag verplaatst de parkiet zich naar een aangrenzend gat.</p><p>Is het mogelijk om de valkparkiet te vangen? Wat is de beste strategie?</p>", "ParkietRaadsel.png", `<a href="https://www.youtube.com/watch?v=0Prp9n7XfP8">Hint: Denk even en oneven</a>`)
  },

  {
    date: "2026-12-16",
    content: woordVanDeDag("Aptoniem", `Een aptoniem is een eigenaam die opvallend goed bij de drager van de naam past. Zoals Nina Sterckx, de Belgische gewichthefster of <a href="https://www.youtube.com/shorts/JExULKGgLao">deze mevrouw</a>`)
  },

  {
    date: "2026-12-13",
    content: wavelength(5, "aardbeiIjs.webp", "Deze ijs-smaak", "batman.webp", "Deze superheld", "complot.jpg", "Deze complottheorie", "Filosofie.webp", "Deze academische discipline")
  },

  {
    date: "2026-12-14",
    content: plantVanDeDag("Levende Steentjes", "Lithops", "Een plant met 2 hele dikke bladeren waardoor het een beetje lijkt op een steen. sommige lijken heel hard op de steentjes rond hen, maar ze hebben wel mooie bloemen!", "lithops1.jpg", "lithops2.jpg", "lithops3.jpg", "lithops4.jpg")
  },

  {
    date: "2026-12-15",
    content: weetjeVanDeDag(`In 2012 is er in het Tsjechische dorpje Desna een volledige skilift <a href="https://unofficialnetworks.com/2016/07/10/that-time-an-entire-ski-lift-was-stolen-in-the-czech-republic/">gestolen.</a>`)
  },

  {
    date: "2026-12-12",
    content: `
      <h2>Time-waster van de dag:</h2>
      <p><a href="https://www.cutle.org/">Cutle</a></p>
      <p>LIEF WE ZITTEN AAN DE HELFT<br>Je bent officieel een half jaar bezig met random pagina's te bekijken van je lief en lief te reageren en lief te zijn en leve jij!<br>En ja we zijn commited, we doen er nog een half jaar bij xx</p>
      <p>Om dat te vieren spelen we een spelletje waar je alles in 2 moet snijden WOOOOOOH 🥳</p>

    `
  },

  {
    date: "2026-12-17",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/7uoFMmxln0GPXQ0AcCBXRq?utm_source=generator&si=203f41ca3c0c4bef", "Om al een beetje in de sfeer te komen eeeh", "olaf.gif")
  },

  {
    date: "2026-12-18",
    content: DierVanDeDag("Braziliaanse boomcicade (Bocydium globulare)", "Deze kleine vriend droomt er duidelijk van om een helikopter te worden later. Wetenschappers zijn nog niet helemaal zeker wat de bolletjes precies doen. Het zou ervoor kunnen zorgen dat hij moeilijker herkenbaar is of lijkt op giftige planten en zwammen, maar er staan ook kleine haartjes op waarmee hij zijn omgeving beter kan waarnemen.", "treehopper.webp", "treehopper2.jpg", "treehopper3.jpg")
  },

  {
    date: "2026-12-06",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="aspect-ratio: 989/556; width: 90%" src="https://www.youtube.com/embed/2He_tPV-mY8" title="Sinterklaas Ik wil een XBOX met FIFA 18 #DUMPERT #SINTERKLAAS 2017" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2026-12-20",
    content: fotoVanDeDag("DSC_0125.jpg", "De bal draait sowieso, geloof mij")
  },

  {
    date: "2026-12-21",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Kan je raden waar deze foto is genomen?
          </p>
          <img src="images/GG1.jpg">
          <p class="quest-description">
            Laat je gok weten aan je geliefde!
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♥</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Hartjes</p>
          <p class="quest-reward-hearts">Hoe dichter, hoe beter!</p>
        </div>
      </div>
    `
  },

  {
    date: "2026-12-22",
    content: artiestVanDeDag("Myoung Ho Lee", "Een fotograaf die doeken achter bomen plaatst om ze te fotograferen waardoor ze net schilderijen zijn.", "boom1.jpg", "boom2.jpg", "boom3.jpg", "boom4.jpg", )
  },

  {
    date: "2026-12-23",
    content: quoteVanDeDag("Sommige mensen zijn het waard om voor te smelten", "Olaf", "Olaf.webp")
  },

  {
    date: "2026-12-24",
    content: plaatsVanDeDag("Rovaniemi", "Finland", "De 'officiële' thuisbasis van de Kerstman. Een stadje in Finland waar het altijd Kerst is!", "Rovaniemi.jpg", "Rovaniemi2.jpg", "Rovaniemi3.jpg")
  },

    {
    date: "2026-12-25",
    content: `
      <h2>Vrolijk Kerstfeest! 🎄</h2>
      <p>WOOH KERSTKLEURTJES VOOR KERST!<br>Je kan altijd terug veranderen op de pagina's van 17 juli, 16 augustus en 20 oktober.</p>

      <div class="theme-grid">

        <button class="theme-btn theme-btn--kerstboom" onclick="setTheme('kerstboom', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #4fb06c, #2f8a4e, #0f1f16);"></span>
          Sparreboom
        </button>

        <button class="theme-btn theme-btn--kerstman" onclick="setTheme('kerstman', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #ff7a7a, #c1272d, #5e0d12);"></span>
          Kerstman
        </button>

        <button class="theme-btn theme-btn--sneeuwvlok" onclick="setTheme('sneeuwvlok', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #ffffff, #8cc4e8, #25689a);"></span>
          Sneeuwman
        </button>

        <button class="theme-btn theme-btn--gluhwein" onclick="setTheme('gluhwein', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #e0a458, #d4566a, #2d141b);"></span>
          Glühwein
        </button>

        <button class="theme-btn theme-btn--kerstster" onclick="setTheme('kerstster', this)">
          <span class="theme-swatch" style="background: radial-gradient(circle at 35% 35%, #ffe28a, #d9ab3c, #0a1224);"></span>
          Ster
        </button>

      </div>

      <p id="theme-confirm" class="theme-confirm"></p>

      <button class="snow-btn" id="snow-btn">Let it snow!</button>

      <script>
        (function () {
          const confirmEl = document.getElementById('theme-confirm');

          const labels = {
            amber:      'Origineel',
            kerstboom:  'Sparreboom',
            kerstman:   'Kerstman',
            sneeuwvlok: 'Sneeuwman',
            gluhwein:   'Glühwein',
            kerstster:  'Ster',
          };

          function markActive(theme) {
            document.querySelectorAll('.theme-btn').forEach(function (btn) {
              btn.classList.toggle('active', btn.classList.contains('theme-btn--' + theme));
            });
          }

          window.setTheme = function (theme, btn) {
            if (theme === 'amber') {
              document.documentElement.removeAttribute('data-theme');
            } else {
              document.documentElement.setAttribute('data-theme', theme);
            }
            localStorage.setItem('onzedagen-theme', theme);
            markActive(theme);
            confirmEl.textContent = (labels[theme] || 'Thema') + ' opgeslagen!';
            setTimeout(function () { confirmEl.textContent = ''; }, 2500);
          };

          const current = localStorage.getItem('onzedagen-theme') || 'amber';
          markActive(current);

          // ── Sneeuw aan/uit ──
          const snowBtn = document.getElementById('snow-btn');
          snowBtn.addEventListener('click', function () {
            const existing = document.getElementById('snow-container');
            if (existing) {
              existing.remove();
              snowBtn.textContent = '❄️ Laat het sneeuwen';
              return;
            }
            const box = document.createElement('div');
            box.id = 'snow-container';
            for (let i = 0; i < 45; i++) {
              const flake = document.createElement('span');
              flake.className = 'snowflake';
              flake.textContent = Math.random() > 0.5 ? '❄' : '•';
              flake.style.left = Math.random() * 100 + '%';
              flake.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
              flake.style.animationDuration = (6 + Math.random() * 8) + 's';
              flake.style.animationDelay = (-Math.random() * 12) + 's';
              box.appendChild(flake);
            }
            document.body.appendChild(box);
            snowBtn.textContent = '☀️ Stop de sneeuw';
          });
        })();
      </script>
    `
  },

  {
    date: "2026-12-26",
    content: weetjeVanDeDag("De Vikings hadden een bijeenkomst waar belangrijke besluiten werden gemaakt genaamd een <b>thing</b>. Hier komt ook het Engelse woord vandaan. De parlementen van IJsland, Denemarken en Noorwegen heten nog steeds <b>Althing</b> (general thing), <b>Folketing</b> (people's thing) en <b>Storting</b> (great thing).")
  },

  {
    date: "2026-12-27",
    content: puzzelVanDeDag("De rijke miljardair Timotheus heeft al zijn geld in een doos verstopt en beloofd aan zijn kinderen dat ze het krijgen als ze alle drie kunnen raden in welke doos.<br>Aan Maite vertelt hij de kleur van de doos en aan Marie het cijfer.<br>De regel van de wet zegt dat de zussen niet mogen overleggen over wat ze net gehoord hebben. Marie en Maite volgen de geest van de wet en het gesprek gaat als volgt:<br><br><b>Maite:</b> Ik weet niet welke doos de juiste is, maar ik ben zeker dat jij het ook niet weet!<br><br><b>Marie:</b> Klopt, ik weet het inderdaad niet, maar nu jij dat gezegd hebt weet ik het wel!<br><br><b>Maite:</b> Oh! Dankzij wat jij gezegd hebt weet ik het nu ook!<br><br>Merel staat erbij en kijkt ernaar. Weet jij ook in welke doos het geld verstopt zit?", "puzzeldozen.jpg", "Groene 5<br><br>Maite weet dat Marie niet genoeg heeft met enkel het cijfer. Dat kan enkel als het een groene of rode doos is, een cijfer op die dozen komt telkens nog eens voor in een andere kleur. Marie weet het nu wel, dat wil zeggen dat het cijfer niet 4 kan zijn, anders twijfelde ze nog tussen groen of rood. Hierdoor weet Maite het ook, als de kleur rood was zou ze nog twijfelen tussen 2 en 3, maar omdat ze het zeker weet gaat het om de groene 5!")
  },

  {
    date: "2026-12-28",
    content: `<h2>Time-Waster van de dag:</h2><p>Je krijgt 3 kansen om zo dicht mogelijk bij 100 te geraken, maar ga er niet over!</p><p><a href="https://www.dartle.net">Dartle</a></p>`
  },

  {
    date: "2026-12-29",
    content: wavelength(8, "farfalle.jpg", "Deze pasta", "funkyKong.webp", "Dit Mario-kart personage", "hand.jpg", "Dit lichaamsdeel", "piano.jpg", "Dit muziekinstrument")
  },

  {
    date: "2026-12-30",
    content: plantVanDeDag("Witte Moerbei", "Morus alba", `Een boom met kleine bloemetjes die zijn stuifmeel verspreidt met een katapult-achtig iets! De meeldraden zitten tijdens de groei gebogen in de bloem. Als de bloem rijp is slaan ze open en schiet de meeldraad recht. Hierdoor wordt het stuifmeel met een snelheid tot 180m/s verspreid! Daarom staat het bekend als 'het snelste levende ding' op aarde.<br><a href="https://www.youtube.com/watch?v=A0gmPf-hs1I">Hier</a> kan je het (een beetje) zien.`, "witteMoerbei.jpg")
  },

  {
    date: "2026-12-31",
    content: aftelklok("2027-01-01T00:00:00", "Spannend...", "Gelukkig Nieuwjaar!", "")
  },

  {
    date: "2027-01-01",
    content: slideshow("Jouw website-wrapped van 2026!", [
      "<h3>Hoe zag jouw website eruit in 2026?</h3>",
      "<h3>We zijn er bijna...</h3><p>Je zit al aan 55,34% van de website!</p>",
      "<h3>...Maar nog niet helemaal</h3><p>Maar je hebt dus nog 163 pagina's tegoed!</p>",
      "<h3>Big Bucks</h3><p>Er waren al 35 hartjes en een respectpunt te verdienen!</p><p>Jij verdiende ze allemaal!<br>Hiervan gaf je er al 16 uit, wauw<br>...<br>Volgens mij heeft iemand zich misteld...</p>",
      "<h3>Typ typ typ</h3><p>Tot nu toe bestaat de website uit:</p><ul><li>Meer dan 6000 lijnen code</li><li>240+ afbeeldingen</li><li>92 commits op Github</li></ul><p>Leve Ctrl + C en Ctrl + V</p>",
      "<h3>Een beetje vanalles</h3><p>Er waren onder andere:</p><ul><li>15 liedjes</li><li>11 woorden</li><li>20 foto's</li><li>24 weetjes</li></ul>",
      "En nog veel meer op komst x",
      "En ik doe het nog even graag en zie jou alleen maar liever 😘"
    ])
  },

  {
    date: "2027-01-02",
    content: liedjeVanDeDag("https://open.spotify.com/embed/track/3wb1fBiJx0TC738gcmMVxn?utm_source=generator&si=6e3e271a8e924ade", "", "BillMurray.jpg")
  },

  {
    date: "2027-01-03",
    content: fotoVanDeDag("ik.gif", "Weeeeh", "Jeej ik ben jarig wooh 🥳")
  },

  {
    date: "2027-01-04",
    content: `
    <h2>Meme van de dag</h2>
    <iframe style="aspect-ratio: 1337/752; width: 90%" src="https://www.youtube.com/embed/99ud1oLjs6Y" title="WAT IS NOU UW DROOM BESTEMMING DE HEMEL!!" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `
  },

  {
    date: "2027-01-05",
    content: woordVanDeDag("Green needle of Brainstorm?", "Welk woord hoor jij? Luister ook eens terwijl je elk woord leest") + `<iframe width="110" height="200" src="https://www.myinstants.com/instant/brainstorm-green-needle-57788/embed/" frameborder="0" scrolling="no"></iframe>`
  },

  {
    date: "2027-01-06",
    content: `
      <h2>Nieuwe queeste! ⚔️</h2>

      <div class="quest-card">
        <div class="quest-scroll-top"></div>

        <div class="quest-body">
          <p class="quest-label">Jouw queeste</p>
          <p class="quest-description">
            Stuur je geliefde 5 foto's van iets roze
          </p>
        </div>

        <div class="quest-scroll-bottom"></div>
      </div>

      <div class="quest-reward">
        <div class="quest-wax-seal">♥</div>
        <div class="quest-reward-text">
          <p class="quest-reward-label">Beloning</p>
          <p class="quest-reward-title">Hartjes</p>
          <p class="quest-reward-hearts">+5 ♥</p>
        </div>
      </div>
    `
  },

  {
    date: "2027-01-07",
    content: artiestVanDeDag("Jakub Różalski", "Een Poolse kunstenaar die een klassieke stijl mixt met sci-fi en fantasy.", "Jakub1.jpg", "Jakub2.jpg", "Jakub3.jpg")
  },

  {
    date: "2027-01-08",
    content: weetjeVanDeDag("100 Years is een film van John Malkovitch waar hij zelf ook in meespeelt. De Film gaat in première op 18 november <b>2115</b>")
  },

  {
    date: "2027-01-09",
    content: mopVanDeDag("", "Wat is het verschil tussen een goeie en een slechte mop timing.")
  },

  {
    date: "2027-01-10",
    content: quoteVanDeDag("Just because you're trash doesn't mean you can't do great things.<br><br>It's called garbage can, not garbage cannot.", "Oscar the Grouch", "Oscar.png")
  },

  {
    date: "2027-01-11",
    content: puzzelVanDeDag("Kaz, Inej, Jesper en Wylan zijn op de vlucht van de handlangers van Van Eck! Het is nacht en ze hebben een fakkel nodig om te zien waar ze lopen. Ze komen bij een gammele brug, de laatste hindernis voor ze veilig zijn. Volgens het plan van Kaz hebben ze nog 17 minuten om de brug over te steken voor ze gevangen worden! Maar er is een probleem: De brug staat op instorten en kan maar 2 mensen tegelijk dragen. Bovendien zit hij vol gaten en hebben ze de ene fakkel nodig om over te steken.<br>Iedereen kijkt naar Kaz.<br>'Scheming face?'<br>'Definitely.'<br><br>Kaz denkt na:<ul><li>Inej heeft 1 minuut nodig om over te steken</li><li>Jesper 2 minuten</li><li>Wylan 5 minuten</li><li>Ik 10 minuten</li></ul>Als 2 mensen samen oversteken zal dit door de fakkel aan het tempo van de traagste zijn. Bovendien zal iemand de fakkel moeten terugbrengen voor de volgende kan oversteken...<br>Maar er is een manier!<br><br>Weet jij wat het plan van Kaz is?", "sixOfCrows.avif", "<ul><li>Inej en Jesper steken over, Inej keert terug met de fakkel. (2 min. + 1 min.)</li><li>Kaz en Wylan steken over, Jesper keert terug met de fakkel (10 min. + 2 min.)</li><li>Inej en Jesper steken over als laatste, net op tijd! (2 min.)</li></ul>")
  },

  {
    date: "2027-01-14",
    content: plaatsVanDeDag("El Ojo", "Argentinië", "Een cirkelvormig eiland dat langzaam ronddrijft in een even cirkelvormig meer. Het heeft een diameter van 120m en draait langzaam rondjes. Als het tegen de omgeving botst erodeert het stukjes van de rand waardoor het eiland en het meer bijna perfecte cirkels worden.", "elOjo2.jpg", "elOjo.jpg", "elOjo3.jpg")
  },

  {
    date: "2027-01-18",
    content: weetjeVanDeDag("Een luiaard kan zijn adem tot 40 minuten inhouden, dat is langer dan een dolfijn!")
  },

  {
    date: "2027-01-19",
    content: `<video src="images/icecream.mp4" controls style="width: 40%; display: block; margin: 20px auto 0;"></video>`
  },

  {
    date: "2027-01-20",
    content: mopVanDeDag("", "Ik zei tegen de dokter dat ik mijn arm op 2 plaatsen gebroken heb.<br>Hij heeft gevraagd om te stoppen met naar die plaatsen te gaan.")
  },

  {
    date: "2026-01-24",
    content: `
      <h2>Time-waster van de dag:</h2>
      <p><a href="https://www.weatherdarts.com/">Weather Darts</a></p>
      <p>Krijg de temperatuur op 0 door steden te raden. Bij elke stad die je raadt gaat de huidige temperatuur op die plaats van de score af!</p>
    `
  },

  {
    date: "2027-01-28",
    content: weetjeVanDeDag("De straat 'Klein Turkije' aan de Korenmarkt is zo genoemd omdat vroeger de Korenmarkt het plein was van de openbare verkoop. Als een bedrijf failliet was, werd haar hele inboedel verkocht op de Korenmarkt. In afwachting daarvan werd al het meubilair op de keien van de straat gezet of 'ter keien'. De naam is dan verbasterd naar 'Turkije'")
  },

  {
    date: "2027-02-01",
    content: mopVanDeDag(file= "", "Ik heb de benen van een cheetah, het hart van een leeuw... en een levenslang verbod voor de zoo van Planckendael.")
  }
];

// ─── Niet aanpassen hieronder ────────────────────────────────
window.ANNIVERSARY_START = START_DATE;
window.ANNIVERSARY_PAGES = PAGES;
window.REISGAME_ITEMS = REISGAME_ITEMS;
