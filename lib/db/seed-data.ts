// The Hearth & Pine catalog. Pure data, no runtime deps, importable from
// both the lazy bootstrap (lib/db/ensure.ts) and the CLI seed script.

export type SeedCategory = {
  slug: string;
  name: string;
  tagline: string;
  sort: number;
};

export type SeedProduct = {
  slug: string;
  name: string;
  categorySlug: string;
  priceCents: number;
  blurb: string;
  description: string;
  details: string[];
  tone: string;
  featured: boolean;
};

export const CATALOG_SEED: { categories: SeedCategory[]; products: SeedProduct[] } = {
  categories: [
    {
      slug: "candles",
      name: "Candles",
      tagline: "Hand-poured scents for slow evenings",
      sort: 1,
    },
    {
      slug: "textiles",
      name: "Throws & Textiles",
      tagline: "Woven layers that make a room feel kept",
      sort: 2,
    },
    {
      slug: "ceramics",
      name: "Ceramics",
      tagline: "Stoneware thrown by hand, glazed by fire",
      sort: 3,
    },
  ],
  products: [
    // Candles
    {
      slug: "first-frost-candle",
      name: "First Frost Candle",
      categorySlug: "candles",
      priceCents: 3400,
      blurb: "Cedar, clove, and smoked amber for the first cold night of the year.",
      description:
        "Poured on the morning the meadow behind our workshop freezes over, First Frost opens with crushed clove and dry cedar, then settles into a low ember of smoked amber. It is the candle we light when the woodpile is stacked and there is nowhere else to be.",
      details: [
        "100% soy wax with a braided cotton wick",
        "55 hour burn time, 8 oz amber glass",
        "Notes: cedar, clove, smoked amber",
        "Hand-poured in batches of forty",
      ],
      tone: "ember",
      featured: true,
    },
    {
      slug: "hearthside-no-04",
      name: "Hearthside No. 04",
      categorySlug: "candles",
      priceCents: 3800,
      blurb: "Oakwood and black tea, steeped slow like a long conversation.",
      description:
        "The fourth pour in our Hearthside series pairs charred oakwood with malty black tea and a thread of honey. It burns quiet and close, made for kitchen tables and the hour after dinner when nobody wants to get up.",
      details: [
        "100% soy wax with a braided cotton wick",
        "60 hour burn time, 9 oz stoneware vessel",
        "Notes: oakwood, black tea, honey",
        "Vessel is reusable as a planter or pencil cup",
      ],
      tone: "clay",
      featured: false,
    },
    {
      slug: "orchard-smoke-candle",
      name: "Orchard Smoke",
      categorySlug: "candles",
      priceCents: 3200,
      blurb: "Applewood and cardamom, like burning prunings at dusk.",
      description:
        "Every October the orchards near us burn their prunings, and the whole valley smells like this candle. Applewood smoke, green cardamom, and a faint sweetness of late fruit still on the branch.",
      details: [
        "100% soy wax with a braided cotton wick",
        "50 hour burn time, 8 oz smoked glass",
        "Notes: applewood, cardamom, orchard fruit",
        "Trim wick to 1/4 inch before each burn",
      ],
      tone: "dusk",
      featured: false,
    },
    {
      slug: "winter-cabin-votive-trio",
      name: "Winter Cabin Votive Trio",
      categorySlug: "candles",
      priceCents: 2800,
      blurb: "Three small burns: fir needle, birch bark, raw beeswax.",
      description:
        "A boxed trio of votives that walks you through a cabin weekend. Fir needle for the walk in, birch bark for the fire, and raw beeswax for falling asleep before nine. Each votive burns for about twelve hours.",
      details: [
        "Soy and beeswax blend, cotton wicks",
        "3 votives, 12 hour burn each",
        "Notes: fir needle, birch bark, beeswax",
        "Gift-boxed in recycled kraft with a linen ribbon",
      ],
      tone: "pine",
      featured: false,
    },
    {
      slug: "reading-hour-candle",
      name: "Reading Hour Candle",
      categorySlug: "candles",
      priceCents: 3600,
      blurb: "Sandalwood, vanilla bean, and the dust of old paperbacks.",
      description:
        "Built for the armchair under the good lamp. Sandalwood and vanilla bean lifted with a papery, almost library-like dryness. It does not shout. It keeps you company until the chapter ends.",
      details: [
        "100% soy wax with a braided cotton wick",
        "55 hour burn time, 8 oz cream ceramic",
        "Notes: sandalwood, vanilla bean, paper",
        "Pairs well with the Aran Knit Throw",
      ],
      tone: "oat",
      featured: false,
    },
    // Throws & Textiles
    {
      slug: "aran-knit-throw",
      name: "Aran Knit Throw",
      categorySlug: "textiles",
      priceCents: 14800,
      blurb: "Undyed merino cabled the old way, heavy enough to mean it.",
      description:
        "Our signature throw, cabled in undyed merino on a century-old loom. It has the weight of a real blanket and the patience of a winter project. The natural cream deepens slightly with every year of use.",
      details: [
        "100% undyed merino wool",
        "50 x 70 inches, 3.2 lbs",
        "Traditional Aran cable pattern",
        "Dry clean or hand wash cold, lay flat to dry",
      ],
      tone: "oat",
      featured: true,
    },
    {
      slug: "brushed-alpaca-blanket",
      name: "Brushed Alpaca Blanket",
      categorySlug: "textiles",
      priceCents: 18900,
      blurb: "Heathered moss alpaca, brushed until it forgets it was yarn.",
      description:
        "Woven from suri alpaca and brushed by hand until the surface lifts into a soft haze. The heathered moss colorway reads green in daylight and grey by lamplight. The warmest thing we make, ounce for ounce.",
      details: [
        "85% suri alpaca, 15% merino wool",
        "55 x 75 inches, 2.4 lbs",
        "Heathered moss colorway, fringed ends",
        "Dry clean only",
      ],
      tone: "moss",
      featured: true,
    },
    {
      slug: "linen-table-runner",
      name: "Linen Table Runner",
      categorySlug: "textiles",
      priceCents: 5800,
      blurb: "Flax linen with a raw hem, made to catch crumbs and candlelight.",
      description:
        "Heavyweight European flax, stonewashed once and hemmed raw so it drapes instead of standing at attention. It wrinkles, and the wrinkles are the point. Long enough for a table that seats eight.",
      details: [
        "100% European flax linen, stonewashed",
        "18 x 110 inches, raw rolled hem",
        "Natural flax colorway",
        "Machine wash cold, tumble dry low",
      ],
      tone: "clay",
      featured: false,
    },
    {
      slug: "wool-lumbar-pillow",
      name: "Wool Lumbar Pillow",
      categorySlug: "textiles",
      priceCents: 7200,
      blurb: "A herringbone lumbar that makes the reading chair official.",
      description:
        "Woven in a tight herringbone from worsted wool, with a hidden brass zipper and a feather-blend insert that actually holds its shape. The plum-grey colorway sits well against leather, linen, and most opinions.",
      details: [
        "100% worsted wool face, cotton back",
        "14 x 26 inches with feather-blend insert",
        "Hidden brass zipper, plum-grey herringbone",
        "Spot clean; insert included",
      ],
      tone: "dusk",
      featured: false,
    },
    // Ceramics
    {
      slug: "ember-glaze-mug",
      name: "Ember Glaze Mug",
      categorySlug: "ceramics",
      priceCents: 4200,
      blurb: "Hand-thrown stoneware with a drip glaze the kiln decides.",
      description:
        "Each mug is thrown by hand and dipped in our ember glaze, which breaks from rust to deep iron depending on where it sat in the kiln. No two match, which is why people buy them in pairs. Holds a generous twelve ounces.",
      details: [
        "Hand-thrown stoneware, 12 oz",
        "Reactive ember drip glaze, no two alike",
        "Dishwasher and microwave safe",
        "Thrown and fired in our Vermont studio",
      ],
      tone: "ember",
      featured: true,
    },
    {
      slug: "stoneware-pour-over-set",
      name: "Stoneware Pour-Over Set",
      categorySlug: "ceramics",
      priceCents: 8600,
      blurb: "A matte speckle dripper and carafe for unhurried mornings.",
      description:
        "A two-piece pour-over set in matte speckled stoneware: a dripper that takes standard cone filters and a carafe that pours clean to the last drop. Brews two honest cups or one heroic one.",
      details: [
        "Stoneware dripper and 20 oz carafe",
        "Fits standard #2 cone filters",
        "Matte speckle glaze in pine green",
        "Hand wash recommended",
      ],
      tone: "pine",
      featured: true,
    },
    {
      slug: "juniper-bud-vase",
      name: "Juniper Bud Vase",
      categorySlug: "ceramics",
      priceCents: 5400,
      blurb: "A reactive-glaze vase sized for one stubborn branch.",
      description:
        "Small on purpose. The Juniper holds a single stem or a sprig cut from the yard, and its reactive glaze pools from sage to deep juniper at the base. Weighted so a tall branch will not tip it.",
      details: [
        "Hand-thrown stoneware, 6 inches tall",
        "Reactive sage-to-juniper glaze",
        "Weighted base for single tall stems",
        "Wipe clean with a damp cloth",
      ],
      tone: "moss",
      featured: false,
    },
    {
      slug: "gathering-bowl",
      name: "Gathering Bowl",
      categorySlug: "ceramics",
      priceCents: 9800,
      blurb: "A wide serving bowl with a hand-carved walnut spoon.",
      description:
        "The bowl that ends up at the center of the table no matter what you cooked. Wide and low in toasted clay stoneware, glazed only on the inside so the raw rim keeps its grip. Ships with a hand-carved walnut serving spoon.",
      details: [
        "Stoneware, 12 inch diameter, 4 inch depth",
        "Interior glaze, raw exterior rim",
        "Includes hand-carved walnut spoon",
        "Hand wash; oil the spoon occasionally",
      ],
      tone: "clay",
      featured: false,
    },
  ],
};
