// ============================================================
//  Hero sketches: one line drawing per headline word.
//  Each is the inside of a 560 × 470 SVG, drawn with strokes only
//  (the page adds the red ink, the wobble and the draw-on effect).
//  `alt` is read out by screen readers. Add class="no-draw" to
//  anything that should fade in instead of being drawn (e.g. text).
// ============================================================
(function () {
  // little reusable marks
  var plus = function (x, y, r) { r = r || 11; return '<path class="spark" d="M' + x + " " + (y - r) + "v" + 2 * r + "M" + (x - r) + " " + y + "h" + 2 * r + '"/>'; };
  var twinkle = function (x, y) { return '<path class="spark" d="M' + x + " " + (y - 16) + "l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" + '"/>'; };

  window.SKETCHES = {
    // a parcel whose label says exactly what is inside
    honest: {
      alt: "A parcel with a label reading: exactly what it says",
      svg:
        '<rect x="140" y="180" width="260" height="210" rx="8"/>' +
        '<path d="M140 180l44-52h260l-44 52"/>' +
        '<path d="M400 390l44-52V128"/>' +
        '<path d="M262 180l44-52"/>' +
        '<rect x="172" y="226" width="196" height="118" rx="6"/>' +
        '<text x="270" y="272" text-anchor="middle" class="no-draw">EXACTLY WHAT</text>' +
        '<text x="270" y="300" text-anchor="middle" class="no-draw">IT SAYS</text>' +
        '<path d="M214 320c10-8 14 8 24 0s14 8 24 0s14 8 24 0s14 8 24 0s14 8 16 0"/>' +
        '<circle cx="418" cy="96" r="38"/>' +
        '<path d="M400 96l13 14 24-30"/>' +
        '<path d="M96 420h390"/>' +
        plus(96, 150) + twinkle(480, 220) + plus(60, 300, 8),
    },

    // a rosette: attention you win, not buy
    earned: {
      alt: "A winner's rosette with a star in the middle",
      svg:
        '<path d="M226 276l-36 128 46-24 26 42 26-100"/>' +
        '<path d="M334 276l36 128-46-24-26 42-26-100"/>' +
        '<circle cx="280" cy="196" r="96"/>' +
        '<circle cx="280" cy="196" r="68"/>' +
        '<path d="M280 152L290.600 181.400 321.800 182.400 297.100 201.600 305.900 231.600 280 214 254.100 231.600 262.900 201.600 238.200 182.400 269.400 181.400z"/>' +
        '<path d="M280 82v-14M366 110l10-10M194 110l-10-10M398 196h14M162 196h-14"/>' +
        twinkle(452, 120) + plus(110, 96) + plus(470, 300, 8) + twinkle(96, 300),
    },

    // an umbrella in the rain: there when you need it
    useful: {
      alt: "An open umbrella keeping off the rain",
      svg:
        '<path d="M124 250a156 156 0 0 1 312 0"/>' +
        '<path d="M124 250q26-32 52 0q26-32 52 0q26-32 52 0q26-32 52 0q26-32 52 0q26-32 52 0"/>' +
        '<path d="M280 94V76"/>' +
        '<path d="M280 236v150a28 28 0 0 0 56 0"/>' +
        '<path d="M228 250q-4-90 52-156M332 250q4-90-52-156"/>' +
        '<path d="M110 84l-12 30M178 44l-12 30M392 40l-12 30M462 90l-12 30M504 176l-12 30M74 176l-12 30"/>' +
        '<path d="M96 300l-12 30M500 296l-12 30M152 360l-12 30M448 372l-12 30"/>' +
        '<path d="M150 436h70M300 444h110M452 432h40"/>',
    },

    // a snapshot pinned to the wall: the thing you keep
    memorable: {
      alt: "An instant photo of mountains pinned up, with a heart beside it",
      svg:
        '<g transform="rotate(-6 280 235)">' +
        '<rect x="166" y="96" width="228" height="282" rx="6"/>' +
        '<rect x="186" y="116" width="188" height="176"/>' +
        '<path d="M186 268l52-74 38 46 34-38 64 80"/>' +
        '<circle cx="334" cy="158" r="18"/>' +
        '<path d="M208 334c12-10 18 10 30 0s18 10 30 0s18 10 30 0s18 10 30 0s14 8 20 0"/>' +
        '<circle cx="280" cy="90" r="13"/>' +
        '<path d="M280 103v16"/>' +
        "</g>" +
        '<path d="M452 168c-12-14-32 2-16 20l16 14 16-14c16-18-4-34-16-20z"/>' +
        '<path d="M94 330c-9-11-25 2-12 15l12 11 12-11c13-13-3-26-12-15z"/>' +
        twinkle(104, 130) + plus(474, 300) + plus(440, 400, 8),
    },

    // a chart and a ruler: if it worked, you can show it
    measurable: {
      alt: "A bar chart climbing to the right, above a ruler",
      svg:
        '<path d="M120 70v280h330"/>' +
        '<rect x="152" y="262" width="46" height="88"/>' +
        '<rect x="220" y="212" width="46" height="138"/>' +
        '<rect x="288" y="162" width="46" height="188"/>' +
        '<rect x="356" y="104" width="46" height="246"/>' +
        '<path d="M140 236l82-52 66-34 112-84"/>' +
        '<path d="M366 62h36v36"/>' +
        '<rect x="104" y="384" width="356" height="44" rx="5"/>' +
        '<path d="M134 384v14M164 384v24M194 384v14M224 384v24M254 384v14M284 384v24M314 384v14M344 384v24M374 384v14M404 384v24M434 384v14"/>' +
        twinkle(470, 150) + plus(84, 110, 8) + plus(480, 260),
    },

    // a rocket leaving the ground: say the thing nobody else will
    brave: {
      alt: "A rocket lifting off above the clouds",
      svg:
        '<path d="M280 54c54 52 64 138 42 232h-84c-22-94-12-180 42-232z"/>' +
        '<circle cx="280" cy="170" r="25"/>' +
        '<path d="M236 238l-54 66 60-16M324 238l54 66-60-16"/>' +
        '<path d="M254 288c-6 44 10 68 26 100 16-32 32-56 26-100"/>' +
        '<path d="M270 292c-2 24 4 38 10 52 6-14 12-28 10-52"/>' +
        '<path d="M150 120v64M420 96v76M104 236v44M468 224v54"/>' +
        '<path d="M84 428c0-24 28-28 36-10 6-24 44-24 48 2 10-18 40-12 38 8"/>' +
        '<path d="M330 428c2-22 30-26 40-8 8-24 46-20 48 4 12-14 36-6 34 4"/>' +
        '<path d="M60 430h440"/>' +
        twinkle(96, 96) + plus(470, 150) + twinkle(444, 330),
    },

    // two people actually talking
    human: {
      alt: "Two speech bubbles, one smiling and one holding a heart",
      svg:
        '<path d="M112 84h196a24 24 0 0 1 24 24v112a24 24 0 0 1-24 24H196l-52 46v-46h-32a24 24 0 0 1-24-24V108a24 24 0 0 1 24-24z"/>' +
        '<path d="M176 136v16M240 136v16"/>' +
        '<path d="M164 180c22 28 66 28 88 0"/>' +
        '<path d="M270 282h176a24 24 0 0 1 24 24v82a24 24 0 0 1-24 24h-22v38l-48-38H270a24 24 0 0 1-24-24v-82a24 24 0 0 1 24-24z"/>' +
        '<path d="M358 382c-30-20-40-36-34-50 6-14 24-14 34 0 10-14 28-14 34 0 6 14-4 30-34 50z"/>' +
        twinkle(420, 130) + plus(104, 360) + plus(470, 220, 8) + plus(380, 70, 8),
    },
  };
})();
