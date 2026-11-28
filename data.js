// Shared works data — edit here to add or change paintings.
// group: "studio" (2026 studio works from the artist's posts) | "shadow" (shadow works, courtesy Maison Marios)
window.WORKS = [
  { slug: "pursuit-of-love", title: "Pursuit of Love", size: "72 × 60 in", year: "2026", group: "studio", w: 720, h: 788,
    note: "As the artist seeks inspiration and reasoning, so does the heart seek affection and warmth.",
    alt: "A man holds paintbrushes behind his back while his shadow holds a bouquet of flowers" },
  { slug: "something-smells-good", title: "Something Smells Good.", size: "54 × 48 in", year: "2026", group: "studio", w: 720, h: 720,
    note: "Hopefully, they are done cooking.",
    alt: "A couple embraces at a kitchen counter against a teal wall" },
  { slug: "lady-in-red", title: "There’s a Lady in Red in My Bed", size: "72 × 60 in", year: "2026", group: "studio", w: 720, h: 720,
    alt: "A woman in a red dress lies on a navy bed taking a selfie" },
  { slug: "the-day-dreamer", title: "The Day Dreamer", size: "60 × 60 in", year: "2026", group: "studio", w: 720, h: 617,
    alt: "A woman in a yellow vest sits on a bed holding a standing fan, her shadow on the grey wall" },
  { slug: "inquisition", title: "Inquisition", size: "59 × 52 in", year: "2026", group: "studio", w: 720, h: 816,
    alt: "A woman in a blue bonnet and wrapper peers through red curtains beside a wooden door" },
  { slug: "walking-under-the-lights", title: "Walking Under the Lights", size: "54 × 41.5 in", year: "2026", group: "studio", w: 720, h: 936,
    alt: "Four overlapping grey shadows of walking figures above a person in a white jacket" },
  { slug: "where-are-you", title: "Where Are You?", size: "60 × 60 in", year: "2026", group: "studio", w: 720, h: 615,
    note: "When one chooses a person over the person’s shadow, both the person and their shadow belong to that one.",
    alt: "A man in red shorts sits on a patterned bed hugging a blue cloth" },
  { slug: "we-are-enough", title: "We Are Enough", size: "", year: "", series: "In The Name Of Love: Introspection", group: "studio", w: 720, h: 720,
    note: "In what we are and what we are not, we are enough. Whether or not we meet the criteria, we are fine… At the end of the day, all that matters is that… we matter!",
    alt: "A woman in a red dress looks at her reflection in a bathroom mirror" },
  { slug: "at-the-beach", title: "At the Beach", size: "100 × 90 cm", year: "2026", group: "studio", w: 720, h: 790,
    alt: "A woman in a yellow top holding a phone, the ocean and green coast behind her" },
  { slug: "blue-pool", title: "Blue Pool", size: "100 × 90 cm", year: "2026", group: "studio", w: 720, h: 720,
    note: "… and a time to relax.",
    alt: "Legs dangling into bright blue pool water beside blue mosaic tiles" },
  { slug: "hope-in-love", title: "Hope in Love", size: "72 × 60 in", year: "2026", group: "studio", w: 720, h: 763,
    alt: "A man in an orange T-shirt; his shadow on the wall holds a rose" },
  { slug: "take-my-hand", title: "Take My Hand", size: "60 × 60 in", year: "2026", group: "studio", w: 720, h: 643,
    alt: "A man and a woman sit on a wicker sofa, their shadows leaning together on the wall" },
  { slug: "favourite-show", title: "Untitled (Favourite Show)", size: "60 × 60 in", year: "2026", group: "studio", w: 720, h: 642,
    note: "Way to start 2026. A couple watching their favourite show. Let this year be a good one.",
    alt: "A couple lounges on a brown sofa watching television" },

  { slug: "shadow-red-rose", title: "Untitled (Red Rose)", group: "shadow", w: 1400, h: 1243, exhibited: true,
    alt: "A kneeling woman holds a red rose while her shadow reaches over her" },
  { slug: "shadow-red-sofa", title: "Untitled (Red Sofa)", group: "shadow", w: 1400, h: 1242,
    alt: "A man and woman sit apart on a red sofa with a rose between them" },
  { slug: "shadow-ochre-sofa", title: "Untitled (Ochre Sofa)", group: "shadow", w: 1400, h: 1243, exhibited: true,
    alt: "A man holding a phone and clothes stands in front of an ochre sofa" },
  { slug: "shadow-crown", title: "Untitled (Crown)", group: "shadow", w: 1400, h: 1243, exhibited: true,
    alt: "A seated woman on a teal sofa whose orange shadow wears a crown" },
  { slug: "shadow-headphones", title: "Untitled (Headphones)", group: "shadow", w: 1400, h: 1243, exhibited: true,
    alt: "A woman in headphones on a green rug with pizza and a soda, seen from above" },
  { slug: "shadow-white-sheets", title: "Untitled (White Sheets)", group: "shadow", w: 1400, h: 1242, exhibited: true,
    alt: "A man reclines on white sheets as shadows of a couple embrace above him" },
  { slug: "shadow-the-desk", title: "Untitled (The Desk)", group: "shadow", w: 1400, h: 1243,
    alt: "A man writes at a desk with a laptop while shadows of a family gather behind him" },
  { slug: "shadow-white-tee", title: "Untitled (White Tee)", group: "shadow", w: 1400, h: 1243,
    alt: "A smiling figure in a white T-shirt with a hand in their locs" },
  { slug: "shadow-silhouettes", title: "Untitled (Silhouettes)", group: "shadow", w: 1400, h: 1242,
    alt: "A couple on a golden sofa beneath a row of dark profile silhouettes" },
];

// Three works featured on the homepage
window.FEATURED = ["pursuit-of-love", "something-smells-good", "lady-in-red"];

// Full-bleed homepage slideshow
window.HERO = ["shadow-red-sofa", "shadow-silhouettes", "shadow-headphones", "shadow-white-sheets"];

window.workMeta = (w) => [w.size, "Acrylic on canvas", w.year].filter(Boolean).join(" · ");
window.groupLabel = (g) => (g === "shadow" ? "Shadow works" : "Studio 2026");
