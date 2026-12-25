/*
  FRUTA PUTA — PROJECT LIST
  ------------------------------------------------------------
  This one file drives the homepage index and every project page.
  To add a project, copy a block, give it a unique `slug`, and fill it in.

  slug        internal id; media folders use it (images/projects/<slug>/)
  page        the project's own address: frutaputa.com/projects/<page>
              After adding or editing a project, run:  node tools/build-pages.js
              (rebuilds projects/<page>.html and sitemap.xml)
  aliases     old page names; each keeps working and forwards to `page`.
              Renaming a page? Move the old name into aliases, never delete it.
  title       project name
  year        number, used for the chronological order
  month       optional 1–12, orders projects within the same year
  place       city
  type        Mural / Tiles / Painting / Object / Print / Drop ...
  client      optional
  cover       still image: index thumbnail (mobile), video poster, share image
  loop        optional short silent clip (video/loops/<slug>.mp4), plays on hover
              in the index and leads the project page
  youtube     optional YouTube video ID (the part after watch?v=) for the full film
  soon        true = placeholder page ("coming soon") until media is added
  description paragraphs (one string per paragraph). Empty = nothing shown.
  media       gallery: images (.jpg/.png/.gif) or videos (.mp4)

  Media lives in images/projects/<slug>/ and video/loops/.
  Projects marked TODO still need a description.
*/
window.PROJECTS = [
  {
    slug: "gallery-event",
    page: "gallery-event", // frutaputa.com/projects/gallery-event
    title: "Gallery Event",
    year: 2026,
    month: 11,
    place: "Madrid",
    type: "Exhibition",
    cover: "images/projects/gallery-event/cover.jpg",
    loop: "video/loops/gallery-event.mp4",
    description: [], // TODO
    // stills pulled from Social Media/Video/Final Video.mp4 (FP_Gallery_Video.mp4 is a broken export)
    media: [
      "images/projects/gallery-event/cover.jpg",
      "images/projects/gallery-event/virgens.jpg",
      "images/projects/gallery-event/virgen-yellow.jpg",
      "images/projects/gallery-event/virgen-gold.jpg",
      "images/projects/gallery-event/virgen-blue.jpg",
      "images/projects/gallery-event/virgen-pink.jpg",
      "images/projects/gallery-event/still-3.jpg",
      "images/projects/gallery-event/still-5.jpg",
      "images/projects/gallery-event/still-9.jpg",
      "images/projects/gallery-event/still-4.jpg",
      "images/projects/gallery-event/still-6.jpg",
      "images/projects/gallery-event/still-7.jpg",
      "images/projects/gallery-event/still-8.jpg",
    ],
  },
  {
    slug: "pinta-malasana-2026",
    page: "pinta-malasana-2026", // frutaputa.com/projects/pinta-malasana-2026
    title: "Pinta Malasaña 2026",
    year: 2026,
    month: 6,
    place: "Madrid",
    type: "Mural",
    cover: "images/projects/pinta-malasana-2026/cover.jpg",
    loop: "video/loops/pinta-malasana-2026.mp4",
    description: [], // TODO
    media: [
      "images/projects/pinta-malasana-2026/cover.jpg",
      "images/projects/pinta-malasana-2026/artist.jpg",
      "images/projects/pinta-malasana-2026/detail.jpg",
      "images/projects/pinta-malasana-2026/painting.jpg",
      "images/projects/pinta-malasana-2026/street.jpg",
      "images/projects/pinta-malasana-2026/process.jpg",
      "images/projects/pinta-malasana-2026/crew.jpg",
      "images/projects/pinta-malasana-2026/overhead.jpg",
    ],
  },
  {
    slug: "stickers",
    page: "shiela-stickers", // frutaputa.com/projects/shiela-stickers
    aliases: ["stickers"],
    title: "Shiela Stickers",
    year: 2025,
    month: 9,
    place: "Madrid & Paris",
    type: "Stickers",
    cover: "images/projects/stickers/cover.jpg",
    loop: "video/loops/stickers.mp4",
    description: [], // TODO
    // gallery: the sticker, out in the world (Madrid, Paris), then the torn ones
    media: [
      "images/projects/stickers/cover.jpg",
      "images/projects/stickers/yellow.jpg",
      "images/projects/stickers/eiffel.jpg",
      "images/projects/stickers/arc.jpg",
      "images/projects/stickers/spotted.jpg",
      "images/projects/stickers/cans.jpg",
      "images/projects/stickers/torn-1.jpg",
      "images/projects/stickers/torn-2.jpg",
      "images/projects/stickers/story.jpg",
    ],
  },
  {
    slug: "sao-paulo-mural",
    page: "gal", // frutaputa.com/projects/gal
    title: "Gal",
    year: 2025,
    month: 9,
    place: "São Paulo",
    type: "Mural",
    client: "Bar do Biu",
    cover: "images/projects/sao-paulo-mural/cover.jpg",
    loop: "video/loops/sao-paulo-mural.mp4",
    description: [], // TODO
    media: [
      "images/projects/sao-paulo-mural/cover.jpg",
      "images/projects/sao-paulo-mural/detail-1.jpg",
      "images/projects/sao-paulo-mural/detail-2.jpg",
      "images/projects/sao-paulo-mural/artist-1.jpg",
      "images/projects/sao-paulo-mural/detail-3.jpg",
      "images/projects/sao-paulo-mural/detail-4.jpg",
      "images/projects/sao-paulo-mural/artist-4.jpg",
      "images/projects/sao-paulo-mural/detail-5.jpg",
      "images/projects/sao-paulo-mural/artist-2.jpg",
      "images/projects/sao-paulo-mural/detail-6.jpg",
      "images/projects/sao-paulo-mural/artist-5.jpg",
      "images/projects/sao-paulo-mural/reference.jpg",
      "images/projects/sao-paulo-mural/artist-3.jpg",
      "images/projects/sao-paulo-mural/artist-6.jpg",
    ],
  },
  {
    slug: "pinta-malasana",
    page: "pinta-malasana-2025", // frutaputa.com/projects/pinta-malasana-2025
    aliases: ["pinta-malasana"],
    title: "Pinta Malasaña 2025",
    year: 2025,
    month: 6,
    place: "Madrid",
    type: "Mural",
    client: "Pinta Malasaña festival",
    cover: "images/projects/pinta-malasana/cover.jpg",
    loop: "video/loops/pinta-malasana.mp4",
    description: [], // TODO
    media: [
      "images/projects/pinta-malasana/cover.jpg",
      "images/projects/pinta-malasana/before.jpg",
      "images/projects/pinta-malasana/process-1.jpg",
      "images/projects/pinta-malasana/process-2.jpg",
      "images/projects/pinta-malasana/process-3.jpg",
      "images/projects/pinta-malasana/process-4.jpg",
      "images/projects/pinta-malasana/process-5.jpg",
      "images/projects/pinta-malasana/door-1.jpg",
      "images/projects/pinta-malasana/door-2.jpg",
      "images/projects/pinta-malasana/door-3.jpg",
      "images/projects/pinta-malasana/detail.jpg",
    ],
  },
  {
    slug: "shiela",
    page: "shiela", // frutaputa.com/projects/shiela
    title: "Shiela",
    year: 2025,
    month: 6,
    place: "Madrid",
    type: "Tiles",
    cover: "images/projects/shiela/cover.jpg",
    loop: "video/loops/shiela.mp4",
    description: [], // TODO
    // gallery follows the Instagram post: the piece, installed, smashed, the VIVA fragment, then the artists
    media: [
      "images/projects/shiela/cover.jpg",
      "images/projects/shiela/installed.jpg",
      "images/projects/shiela/broken-1.jpg",
      "images/projects/shiela/broken-2.jpg",
      "images/projects/shiela/broken-3.jpg",
      "images/projects/shiela/viva.jpg",
      "images/projects/shiela/artists.jpg",
    ],
  },
  {
    slug: "alimentacion-screen-print",
    page: "sleeping-women-screen-print", // frutaputa.com/projects/sleeping-women-screen-print
    title: "Sleeping Women Screen Print",
    year: 2025,
    month: 6,
    place: "Madrid",
    type: "Screen print",
    cover: "images/projects/alimentacion-screen-print/cover.jpg",
    loop: "video/loops/alimentacion-screen-print.mp4",
    description: [], // TODO
    // gallery follows the Instagram posts: artist with the print at the mural, framed print, print in front of the mural, details
    media: [
      "images/projects/alimentacion-screen-print/artist.jpg",
      "images/projects/alimentacion-screen-print/framed.jpg",
      "images/projects/alimentacion-screen-print/cover.jpg",
      "images/projects/alimentacion-screen-print/detail.jpg",
      "images/projects/alimentacion-screen-print/stack.jpg",
    ],
  },
  {
    slug: "alimentacion-mural",
    page: "sleeping-women", // frutaputa.com/projects/sleeping-women
    title: "Sleeping Women",
    year: 2025,
    place: "Madrid",
    type: "Mural",
    cover: "images/projects/alimentacion-mural/detail-6.jpg",
    loop: "video/loops/alimentacion-mural.mp4",
    description: [], // TODO
    media: [
      "images/projects/alimentacion-mural/detail-6.jpg",
      "images/projects/alimentacion-mural/detail-1.jpg",
      "images/projects/alimentacion-mural/detail-4.jpg",
      "images/projects/alimentacion-mural/detail-5.jpg",
      "images/projects/alimentacion-mural/detail-3.jpg",
      "images/projects/alimentacion-mural/post-106.jpg",
      "images/projects/alimentacion-mural/detail-2.jpg",
      "images/projects/alimentacion-mural/artist-1.jpg",
      "images/projects/alimentacion-mural/artist-2.jpg",
      "images/projects/alimentacion-mural/artist-3.jpg",
    ],
  },
  {
    slug: "tantas",
    page: "tantas-papayas", // frutaputa.com/projects/tantas-papayas
    title: "Tantas Papayas",
    year: 2025,
    place: "", // TODO: city
    type: "Screen print",
    cover: "images/projects/tantas/print-11.jpg",
    loop: "video/loops/tantas.mp4",
    description: [], // TODO
    media: [
      "images/projects/tantas/print-11.jpg",
      "images/projects/tantas/print-9.jpg",
      "images/projects/tantas/print-10.jpg",
      "images/projects/tantas/detail-7.jpg",
      "images/projects/tantas/detail-8.jpg",
      "images/projects/tantas/detail-1.jpg",
      "images/projects/tantas/detail-2.jpg",
      "images/projects/tantas/detail-3.jpg",
      "images/projects/tantas/detail-4.jpg",
      "images/projects/tantas/detail-5.jpg",
      "images/projects/tantas/detail-6.jpg",
    ],
  },
  {
    slug: "the-dollies",
    page: "the-dollies", // frutaputa.com/projects/the-dollies
    title: "The Dollies",
    year: 2025,
    month: 11,
    place: "", // TODO: city
    type: "Mural",
    cover: "images/projects/the-dollies/cover.jpg",
    loop: "video/loops/the-dollies.mp4",
    description: [], // TODO
    media: [
      "images/projects/the-dollies/wall.jpg",
      "images/projects/the-dollies/dolly-1.jpg",
      "images/projects/the-dollies/dolly-2.jpg",
      "images/projects/the-dollies/dolly-3.jpg",
      "images/projects/the-dollies/dolly-4.jpg",
      "images/projects/the-dollies/angle-1.jpg",
      "images/projects/the-dollies/angle-2.jpg",
      "images/projects/the-dollies/artist-1.jpg",
      "images/projects/the-dollies/artist-2.jpg",
      "images/projects/the-dollies/signature.jpg",
    ],
  },
  {
    slug: "belen-fernandez",
    page: "belen-fernandez", // frutaputa.com/projects/belen-fernandez
    title: "95 Belén Fernándezes",
    year: 2024,
    month: 8,
    place: "Madrid",
    type: "Street animation",
    cover: "images/projects/belen-fernandez/cover.jpg",
    loop: "video/loops/belen-fernandez.mp4",
    // 95 papaya stickers, one frame each of Belén Fernández dancing (Martinete), pasted around Madrid and shot as a stop-motion
    description: [], // TODO
    media: [
      "images/projects/belen-fernandez/wall-95.jpg",
      "images/projects/belen-fernandez/cover.jpg",
      "images/projects/belen-fernandez/frame-09.jpg",
      "images/projects/belen-fernandez/frame-30.jpg",
      "images/projects/belen-fernandez/frame-40.jpg",
      "images/projects/belen-fernandez/frame-44.jpg",
      "images/projects/belen-fernandez/frame-60.jpg",
      "images/projects/belen-fernandez/frame-82.jpg",
      "images/projects/belen-fernandez/frame-95.jpg",
      "images/projects/belen-fernandez/printing.jpg",
      "images/projects/belen-fernandez/papaya.jpg",
    ],
  },
  {
    slug: "san-gines-tiles",
    page: "san-gines-tiles", // frutaputa.com/projects/san-gines-tiles
    title: "San Ginés Tiles",
    year: 2024,
    month: 12,
    place: "Madrid",
    type: "Tiles",
    cover: "images/projects/san-gines-tiles/cover.jpg",
    loop: "video/loops/san-gines-tiles.mp4",
    description: [], // TODO
    // gallery: the tile, on the granite, installed, the street, then the bust that inspired it
    media: [
      "images/projects/san-gines-tiles/cover.jpg",
      "images/projects/san-gines-tiles/granite.jpg",
      "images/projects/san-gines-tiles/installed.jpg",
      "images/projects/san-gines-tiles/street.jpg",
      "images/projects/san-gines-tiles/bust.jpg",
    ],
  },
  {
    slug: "belen-lopez-mural",
    page: "belen-lopez", // frutaputa.com/projects/belen-lopez
    title: "Belén López Mural",
    year: 2024,
    place: "Los Angeles",
    type: "Mural",
    cover: "images/projects/belen-lopez-mural/cover.jpg",
    loop: "video/loops/belen-lopez-mural.mp4",
    description: [], // TODO
    media: [
      "images/projects/belen-lopez-mural/angle.jpg",
      "images/projects/belen-lopez-mural/hand.jpg",
      "images/projects/belen-lopez-mural/frutaputa-v2.jpg",
      "images/projects/belen-lopez-mural/map.jpg",
      "images/projects/belen-lopez-mural/chinaman.jpg",
    ],
  },
  {
    slug: "hola-vecinas",
    page: "hola-vecinas", // frutaputa.com/projects/hola-vecinas
    title: "Hola Vecinas",
    year: 2024,
    place: "Madrid",
    type: "Mural",
    cover: "images/projects/hola-vecinas/poster.jpg",
    loop: "video/loops/hola-vecinas.mp4",
    description: [], // TODO
    media: ["video/loops/hola-vecinas-hands.mp4"],
  },
  {
    slug: "eleanor-tiles",
    page: "eleanor-tiles", // frutaputa.com/projects/eleanor-tiles
    title: "Eleanor Tiles",
    year: 2024,
    place: "Madrid",
    type: "Tiles",
    cover: "images/projects/eleanor-tiles/cover.jpg",
    thumb: "images/projects/eleanor-tiles/thumb.jpg", // home-grid image; the tile takes this image's shape
    loop: "video/loops/eleanor-tiles.mp4",
    description: [], // TODO
    media: [
      "images/projects/eleanor-tiles/photo-1.jpg",
      "images/projects/eleanor-tiles/post-1.jpg",
      "images/projects/eleanor-tiles/post-2.jpg",
      "images/projects/eleanor-tiles/post-3.jpg",
      "images/projects/eleanor-tiles/post-4.jpg",
      "images/projects/eleanor-tiles/detail.jpg",
    ],
  },
  {
    slug: "a-namoradeira",
    page: "a-namoradeira", // frutaputa.com/projects/a-namoradeira
    title: "A Namoradeira",
    year: 2024,
    place: "Madrid",
    type: "Tiles",
    cover: "images/projects/a-namoradeira/cover.jpg",
    loop: "video/loops/a-namoradeira.mp4",
    description: [], // TODO
    media: [
      "images/projects/a-namoradeira/overhead.jpg",
      "images/projects/a-namoradeira/detail-tile.jpg",
      "images/projects/a-namoradeira/detail-table.jpg",
      "images/projects/a-namoradeira/detail.jpg",
      "images/projects/a-namoradeira/milena.jpg",
      "images/projects/a-namoradeira/niv.jpg",
    ],
  },
  {
    slug: "rotating-vase",
    page: "sleeping-women-in-rotation", // frutaputa.com/projects/sleeping-women-in-rotation
    aliases: ["rotating-vase"],
    title: "Sleeping Women in Rotation",
    year: 2024,
    place: "Madrid · Sevilla · Iceland · Los Angeles",
    type: "Ceramics",
    cover: "images/projects/rotating-vase/cover.jpg",
    loop: "video/loops/rotating-vase.mp4",
    description: [], // TODO
    media: [
      "images/projects/rotating-vase/cover.jpg",
      "images/projects/rotating-vase/vase.jpg",
    ],
  },
  {
    slug: "funfun-mural",
    page: "funfun", // frutaputa.com/projects/funfun
    title: "Funfun Mural",
    year: 2023,
    place: "Madrid",
    type: "Mural",
    cover: "images/projects/funfun-mural/cover.jpg",
    loop: "video/loops/funfun-mural.mp4",
    description: [], // TODO
    media: [
      "images/projects/funfun-mural/cover.jpg",
      "images/projects/funfun-mural/post-30.jpg",
      "images/projects/funfun-mural/post-31.jpg",
      "images/projects/funfun-mural/post-32.jpg",
      "images/projects/funfun-mural/1_1.jpg",
      "images/projects/funfun-mural/1_1-1.jpg",
      "images/projects/funfun-mural/1_1-2.jpg",
    ],
  },
  {
    slug: "tikva-in-rotation",
    page: "tikva-in-rotation", // frutaputa.com/projects/tikva-in-rotation
    title: "Tikva in Rotation",
    year: 2023,
    month: 3,
    place: "",
    type: "Tiles · Stop-motion",
    cover: "images/projects/tikva-in-rotation/cover.jpg",
    loop: "video/loops/tikva-in-rotation.mp4",
    description: [], // TODO
    media: [
      "images/projects/tikva-in-rotation/cover.jpg",
      "images/projects/tikva-in-rotation/assembling.jpg",
      "images/projects/tikva-in-rotation/rotation.jpg",
      "images/projects/tikva-in-rotation/blank.jpg",
    ],
  },
  {
    slug: "tikva-tiles",
    page: "tikva-tiles", // frutaputa.com/projects/tikva-tiles
    title: "Tikva Tiles",
    year: 2023,
    place: "Madrid",
    type: "Tiles",
    cover: "images/projects/tikva-tiles/poster.jpg",
    loop: "video/loops/tikva-tiles.mp4",
    description: [], // TODO
    media: ["video/loops/tikva-table.mp4"],
  },
  {
    slug: "papaya-still-life",
    page: "papaya-still-life", // frutaputa.com/projects/papaya-still-life
    title: "Papaya Still Life",
    year: 2023,
    place: "Los Angeles",
    type: "Painting",
    cover: "images/projects/papaya-still-life/cover.jpg",
    thumb: "images/projects/papaya-still-life/thumb.jpg", // home-grid image
    description: [], // TODO
    media: ["images/projects/papaya-still-life/cover.jpg"],
  },
  {
    slug: "marta-madrid-stencil",
    page: "marta-madrid", // frutaputa.com/projects/marta-madrid
    aliases: ["marta"],
    title: "Marta Madrid",
    youtube: "LS5ncLGFrlY",
    year: 2022,
    place: "Madrid",
    type: "Stencil",
    cover: "images/projects/marta-madrid-stencil/cover.jpg",
    loop: "video/loops/marta-madrid-stencil.mp4",
    description: [], // TODO
    media: ["images/projects/marta-madrid-stencil/cover.jpg"],
  },
  {
    slug: "gift-for-mitch-and-sara",
    page: "my-beloved", // frutaputa.com/projects/my-beloved
    title: "My Beloved",
    year: 2022,
    place: "Nashville",
    type: "Commission",
    cover: "images/projects/gift-for-mitch-and-sara/cover.jpg",
    thumb: "images/projects/gift-for-mitch-and-sara/thumb.jpg", // home-grid image
    loop: "video/loops/gift-for-mitch-and-sara.mp4",
    youtube: "6xK-XWAW6XU",
    description: [], // TODO
    media: ["images/projects/gift-for-mitch-and-sara/cover.jpg"],
  },
  {
    slug: "care-packages",
    page: "care-packages", // frutaputa.com/projects/care-packages
    title: "Care Packages",
    year: 2021,
    place: "Nashville",
    type: "Objects",
    cover: "images/projects/care-packages/papaya.jpg",
    description: [], // TODO
    media: [
      "images/projects/care-packages/papaya.jpg",
      "images/projects/care-packages/beatles.jpg",
      "images/projects/care-packages/hands.jpg",
      "images/care-package/fp_carepackages_nuance.jpg",
      "images/care-package/fp_carepackages_stillife.jpg",
    ],
  },
  {
    slug: "fruta-puta-nightstand",
    page: "nightstand", // frutaputa.com/projects/nightstand
    title: "Fruta Puta Nightstand",
    year: 2021,
    place: "Nashville",
    type: "Furniture",
    cover: "images/projects/fruta-puta-nightstand/table.jpg",
    thumb: "images/projects/fruta-puta-nightstand/thumb.jpg", // home-grid image
    loop: "video/loops/fruta-puta-nightstand.mp4",
    youtube: "Uu_fdgRtiHU",
    description: [], // TODO
    media: [
      "images/projects/fruta-puta-nightstand/table.jpg",
      "images/projects/fruta-puta-nightstand/top.jpg",
    ],
  },
  {
    slug: "hanukkah-animation",
    page: "hanukkah-2026", // frutaputa.com/projects/hanukkah-2026
    title: "Hanukkah 2026",
    year: 2026,
    month: 12,
    place: "",
    type: "Animation",
    cover: "images/projects/hanukkah-animation/cover.jpg",
    loop: "video/loops/hanukkah-animation.mp4",
    description: [], // TODO
    media: [
      "images/projects/hanukkah-animation/cover.jpg",
    ],
  },
  {
    slug: "have-an-inspiring-day",
    page: "have-an-inspiring-day", // frutaputa.com/projects/have-an-inspiring-day
    title: "Have an Inspiring Day",
    year: 2026,
    month: 8,
    place: "Madrid",
    type: "Mural",
    cover: "images/projects/have-an-inspiring-day/cover.jpg",
    description: [], // TODO
    media: [
      "images/projects/have-an-inspiring-day/cover.jpg",
      "images/projects/have-an-inspiring-day/wide.jpg",
      "images/projects/have-an-inspiring-day/portraits-1.jpg",
      "images/projects/have-an-inspiring-day/portraits-2.jpg",
      "images/projects/have-an-inspiring-day/portraits-3.jpg",
      "images/projects/have-an-inspiring-day/lettering.jpg",
      "images/projects/have-an-inspiring-day/visitor.jpg",
      "images/projects/have-an-inspiring-day/team.jpg",
      "images/projects/have-an-inspiring-day/primer.jpg",
      "images/projects/have-an-inspiring-day/tracing.jpg",
      "images/projects/have-an-inspiring-day/design.jpg",
    ],
  },
  {
    slug: "dad-mural",
    page: "dad-mural", // frutaputa.com/projects/dad-mural
    title: "Dad Mural",
    year: 2025,
    month: 11,
    place: "",
    type: "Mural",
    cover: "images/projects/dad-mural/cover.jpg",
    description: [], // TODO
    media: [
      "images/projects/dad-mural/cover.jpg",
      "images/projects/dad-mural/straight-on.jpg",
      "images/projects/dad-mural/artist.jpg",
      "images/projects/dad-mural/artist-seated.jpg",
      "images/projects/dad-mural/detail-1.jpg",
      "images/projects/dad-mural/detail-2.jpg",
      "images/projects/dad-mural/close.jpg",
      "images/projects/dad-mural/process-1.jpg",
      "images/projects/dad-mural/process-2.jpg",
      "images/projects/dad-mural/design.jpg",
    ],
  },
  {
    slug: "virgens",
    page: "virgens", // frutaputa.com/projects/virgens
    noGrid: true, // the four Virgen tiles on the home grid link here instead
    // finished films, played on this page (720×960, compressed from the Premiere finals in Black Tiles/Maria N/Exports)
    films: [
      { src: "video/films/virgen-1.mp4", poster: "images/projects/virgens/virgen-1.jpg", title: "Virgen 1" },
      { src: "video/films/virgen-2.mp4", poster: "images/projects/virgens/virgen-2.jpg", title: "Virgen 2" },
    ],
    title: "Virgens",
    year: 2026,
    month: 5,
    place: "Madrid",
    type: "Painted tiles",
    cover: "images/projects/virgens/cover.jpg",
    loop: "video/loops/virgen-1.mp4",
    description: [
      "Four Spanish Virgins, each painted dot by dot on four black tiles inside a dotted border: pink, yellow, blue and gold.",
      "First shown at Madrid Gazes Back!, my first exhibition, at VNT Madrid in May 2026.",
    ],
    media: [
      "images/projects/virgens/cover.jpg",
      "images/projects/virgens/virgen-1.jpg",
      "images/projects/virgens/virgen-2.jpg",
      "images/projects/virgens/virgen-3.jpg",
      "images/projects/virgens/virgen-4.jpg",
      "images/projects/virgens/virgen-1-close.jpg",
      "images/projects/virgens/virgen-2-close.jpg",
      "images/projects/virgens/virgen-3-close.jpg",
      "images/projects/virgens/virgen-4-close.jpg",
      "images/projects/virgens/virgen-1-white.jpg",
      "images/projects/virgens/virgen-2-white.jpg",
      "images/projects/virgens/virgen-3-white.jpg",
      "images/projects/virgens/virgen-4-white.jpg",
    ],
  },
];

/* Contact details used across the site */
window.FP_CONTACT = {
  email: "vivafrutaputa@gmail.com",
  instagram: "https://www.instagram.com/vivafrutaputa/",
  // footer socials, in this order (plain-text links)
  socials: [
    ["Instagram", "https://www.instagram.com/vivafrutaputa/"],
    ["YouTube", "https://www.youtube.com/@frutaputa"],
    ["TikTok", "https://www.tiktok.com/@vivafrutaputa"],
    ["Pinterest", "https://www.pinterest.com/vivafrutaputa/"],
    ["Reddit", "https://www.reddit.com/user/vivafrutaputa/"],
  ],
};

/* Home-grid-only tiles: single works that don't have their own page yet. They link to the
   project they belong to (Madrid Gazes Back! = the Gallery Event page) and never get a page built. */
window.GRID_EXTRAS = [
  { title: "La Fruta Sagrada", year: 2026, month: 11, place: "Madrid", cover: "images/grid/la-fruta-sagrada.jpg", link: "/projects/gallery-event" },
  { title: "Virgen 1", year: 2026, month: 11, place: "Madrid", cover: "images/grid/virgen-1.jpg", loop: "video/loops/virgen-1.mp4", link: "/projects/virgens" },
  { title: "Frutas Putadas", year: 2026, month: 11, place: "Madrid", cover: "images/grid/frutas-putadas.jpg", link: "/projects/gallery-event" },
  { title: "Virgen 2", year: 2026, month: 11, place: "Madrid", cover: "images/grid/virgen-2.jpg", loop: "video/loops/virgen-2.mp4", link: "/projects/virgens" },
  { title: "Las Bailaoras", year: 2026, month: 11, place: "Madrid", cover: "images/grid/las-bailaoras.jpg", link: "/projects/gallery-event" },
  { title: "Virgen 3", year: 2026, month: 11, place: "Madrid", cover: "images/grid/virgen-3.jpg", loop: "video/loops/virgen-3.mp4", link: "/projects/virgens" },
  { title: "Virgen 4", year: 2026, month: 11, place: "Madrid", cover: "images/grid/virgen-4.jpg", loop: "video/loops/virgen-4.mp4", link: "/projects/virgens" },
];
