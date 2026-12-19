// ============================================================
//  All the words on the site live here. Edit, save, refresh.
//
//  NOTE: employers, clients, case studies and numbers below are
//  PLACEHOLDERS written to show the layout. Swap in real work
//  before sharing this anywhere.
// ============================================================
window.SITE = {
  name: "Srujana",
  firstName: "Srujana",
  role: "Brand & Growth Marketer",
  // The handwritten word cycles through `words` every `everyMs`, and on click.
  // Each word shows the sketch of the same name from sketches.js; a word with
  // no sketch of its own keeps whichever sketch was showing.
  headline: { lead: "Marketing should", tail: "be", words: ["honest", "earned", "useful", "memorable", "measurable", "brave", "human"], everyMs: 5000 },
  location: "Bengaluru, India",

  email: "srujanamn16@gmail.com",
  // "resume" in the nav and "Download PDF" under About both download this file.
  resumeFile: "assets/Srujana-MN-Resume.pdf",
  // The connect section. The note asks why the visitor came. Ticking a reason swaps the blurb,
  // the two buttons and the subject line of the email. `blurb` and `actions` at the top show before anything is ticked.
  // Action types: resume (downloads the PDF), work (opens the work page), mail (opens an email).
  connect: {
    noteTitle: "What brings you here?",
    blurb: "Recruiting for a role, hiring for your own team, or just curious how something here was done? Tick yours and I'll point you to the right place. Or skip that and just write.",
    actions: [{ type: "resume", label: "Get my résumé" }, { type: "mail", label: "Email me" }],
    reasons: [
      {
        label: "I'm a recruiter",
        blurb: "The short version is 4+ years across growth, brand and creative, now leading category growth marketing at Amazon Fashion & Beauty in Bengaluru. The résumé has the rest. Send me the role and I'll tell you honestly if it fits.",
        subject: "A role you might like",
        actions: [{ type: "resume", label: "Get my résumé" }, { type: "mail", label: "Email me the role" }],
      },
      {
        label: "I'm hiring for my team",
        blurb: "Then you'll care how I think more than where I've worked. The work page shows the reasoning behind each project, not just the result. Pick one and I'll walk you through it, including what I'd do differently.",
        subject: "Let's talk about your team",
        actions: [{ type: "work", label: "See the work" }, { type: "mail", label: "Email me" }],
      },
      {
        label: "I'm just curious",
        gif: true, // this one also pops the gif below over the note
        blurb: "Best reason of the three. Ask me how a launch came together, why the budget splits the way it does, or what didn't make it onto this site. I'm always up for talking shop.",
        subject: "Saw your site",
        actions: [{ type: "work", label: "See the work" }, { type: "mail", label: "Ask me something" }],
      },
    ],
  },
  // Pops up over the note when a reason marked `gif: true` is ticked. Click it to put it away.
  gif: {
    src: "assets/lets-chat.gif",
    alt: "A woman leans in and says: let's chat, shall we?",
  },
  linkedin: { pre: "Rather not email? ", label: "Say hi on LinkedIn", url: "https://www.linkedin.com/in/srujana-mn/" },

  // The three beliefs: one per discipline. Each becomes a card in the
  // sketchbook and a chapter of work further down.
  // art.type is one of: chart, ad, funnel, identity, voice, billboard,
  // poster, storyboard, carousel
  beliefs: [
    {
      id: "performance",
      // Shown as label tape at the end of this chapter on the work page. tone: yellow | blue | coral
      tone: "yellow",
      tools: ["Google Ads", "Meta Ads Manager", "Meta Business Suite", "Snapchat Ads Manager", "DV360", "Google Analytics 4", "Google Tag Manager", "AppsFlyer", "CleverTap", "Mixpanel / Amplitude", "SEMrush", "SQL", "Excel", "Looker Studio", "Tableau", "Power BI"],
      no: "01",
      discipline: "Performance & Growth Marketing", // chapter name on the work page
      short: "Performance", // label on the home-page card
      title: "Chase signal,",
      em: "not noise.",
      doodle: "chart",
      sticker: "bolt",
      accent: "#f1c453",
      cardBg: "#f1c453",
      cardFg: "#10201f",
      intro:
        "I built performance marketing from scratch, so I learned early that more traffic isn't the same as more customers. The numbers are just another creative brief. They tell you what people actually responded to, and where the next rupee should go.",
      note: "Scaling spend is easy. Scaling it so the traffic keeps up is the job.",
      pieces: [
        {
          client: "Amazon.in · Fashion & Beauty",
          year: "Since\u00a02024",
          title: "Two kinds of ad, one budget",
          desc: "Paid social on Meta, split by job. Banner ads build the brand. They carry the sale, the story and the ranges a product catalog can't show, so I kept testing the creative until the numbers picked a winner. Catalog ads close the sale, pulling products straight from the store. In 2026 I moved budget from the first to the second, scaling catalog ads across premium, Gen Z, value price points and always-on deals.",
          result: ["+29%", "return on catalog ad spend, year on year"],
          tags: ["Paid social", "Catalog ads", "Creative testing"],
          tilt: -2,
          art: { type: "image", src: "assets/meta-ads-reel.gif", still: "assets/meta-ads-reel-still.jpg", ratio: "3 / 2", alt: "Instagram ads for Amazon Fashion & Beauty shown on phone screens, switching between banner ads for sale events and catalog ads showing grids of products" },
        },
        {
          client: "Amazon.in · Great Indian Festival",
          year: "2026",
          title: "Half of it goes first",
          desc: "A month-long sale isn't one campaign, it's three. The first phase is when sellers and competitors match the best prices of the event, so that's when shoppers come looking. I planned and managed the paid budget for Fashion & Beauty at Amazon.in's Great Indian Festival, so I put half of it there and let the next two phases share 40%. The last 10% stays in my pocket, for experiments or a category that needs one more push. Categories and brands paid for the plan together, with brand funding alone up 12× on 2025. Every rupee came back with more than it did the year before, counted on our own attribution rather than the ad platforms' dashboards.",
          result: ["1.8×", "return on ad spend vs. 2025, on 1.5× the budget"],
          tags: ["Sale events", "Budget pacing", "Brand funding"],
          tilt: 3,
          // blocks are [phases spanned, height %, value shown, note]; reserve is [value, note]
          art: { type: "pace", title: "Festival budget · paced by phase", axis: ["Phase 1", "Phase 2", "Phase 3"],
            blocks: [[1, 100, "50%", "front-loaded"], [2, 40, "40%", "shared by the next two"]],
            reserve: ["10%", "held back for experiments, or a category that needs a push"] },
        },
        {
          client: "Amazon.in · Fashion & Beauty",
          year: "Since\u00a02024",
          title: "Where the next rupee goes",
          desc: "Every plan starts with the same question: where does the next rupee go? I own the annual marketing budget for Amazon Fashion & Beauty, so I decide how much each channel gets and when to move money between them. In the mix I start from, three-quarters buys demand now and the rest builds demand that's still there when the spend stops. It shifts with the category and the goal, and affiliates only earn their 25% with a large partner network ready to go. On my watch, paid investment has grown 8×, for 5× the paid traffic.",
          result: ["Multi-crore", "annual marketing budget, planned across five channels"],
          tags: ["Investment planning", "Channel strategy", "Budget allocation"],
          tilt: 1.5,
          // rows are [channel, bar width %, value shown]
          art: { type: "split", title: "My starting mix · shifts with the goal", groups: [
            { label: "Buys demand now", value: "75%", rows: [["Paid social", 100, "30%"], ["Affiliates", 83, "25%"], ["Paid search", 67, "20%"]] },
            { label: "Builds demand that lasts", value: "25%", rows: [["SEO & organic", 50, "15%"], ["Outbound", 33, "10%"]] },
          ] },
        },
      ],
    },
    {
      id: "branding",
      tone: "blue",
      tools: ["Google Slides", "Excel", "YouTube", "Meta", "Sprinklr", "Qoruz", "Asana", "Notion", "Survey tools"],
      no: "02",
      discipline: "GTM, Brand & Advertising",
      short: "Brand",
      title: "Launch it,",
      em: "then make it unmissable.",
      doodle: "rocket",
      sticker: "megaphone",
      accent: "#bfe3dc",
      cardBg: "#bfe3dc",
      cardFg: "#10201f",
      intro:
        "I've helped new brands land on the platform, and the first thing you learn is that launch day is only day one. Getting seen takes a plan on and off the site, with the right placements, print, online and offline ads, and partners who make each other look good.",
      note: "The best partnerships feel obvious in hindsight. Two brands, one audience, and nobody had thought to ask.",
      pieces: [
        {
          client: "Amazon.in · Nike",
          year: "2026",
          title: "Nike on Amazon.in",
          desc: "Two brands on one page, and only one of them gets to be the star. I led the marketing with Nike's team so that Amazon.in was the stage and Nike was the headline. The homepage, the fashion page, a dedicated store, social and messaging all told one story.",
          result: ["5×", "page views vs. a typical day, and 3× the sales"],
          tags: ["Brand launch", "Go-to-market", "Brand partnership"],
          tilt: 2,
          // The picture and the link under the tags both open the deck.
          art: { type: "image", src: "assets/nike-launch-banner.jpg", ratio: "15 / 7", alt: "Nike launch banner on Amazon.in: three runners on a tree-lined road, with the line 'Nike is now on Amazon. Gear up with the best of sport and lifestyle essentials'" },
          links: [
            { label: "See the full case study", url: "https://docs.google.com/presentation/d/1LI99mho8lxzUjjYYiKq5ooZBMGxa02TrvyOEg9NuE3Y/edit?usp=sharing" },
          ],
        },
        {
          client: "Buyhatke · Bitbns",
          year: "2021",
          title: "Hard to miss",
          desc: "Bitbns was one of the heavy advertisers of the 2021 T20 cricket season, the ICC T20 World Cup included. I planned the advertising across every touchpoint, from the panels along the boundary to the on-screen ad in the Hotstar stream and the thirty-second #DoYourBit films in the breaks. The brief was simple: if you were watching, you saw us.",
          result: ["1-3 Cr", "watching live on Hotstar when India played"],
          tags: ["Cricket advertising", "Media planning", "Stadium & streaming"],
          tilt: -3,
          // The picture and the link both open her Notion page of samples.
          art: { type: "image", src: "assets/bitbns-stadium-boards.jpg", ratio: "107 / 51", alt: "Bitbns boundary boards running the length of a cricket ground during a live match, with the stands behind" },
          links: [
            { label: "See the placements", url: "https://motley-hole-abd.notion.site/Marketing-Ad-Campaigns-bc73c97d581641f280c445363d52cf0e" },
          ],
        },
        {
          client: "Amazon Fresh · Prime Video",
          year: "2024",
          title: "A word from Pradhanji",
          desc: "Panchayat was back for a third season, and half its plot runs on a bottle gourd. So Amazon Fresh borrowed Pradhanji for thirty seconds to say where our vegetables come from. Two Amazon brands, one village, and a reason to order before you press play. I worked with the agency and the Prime Video team to secure the collaboration around the bottle gourd, then on the marketing across YouTube ads, organic and paid social, and advertising online, offline and in print.",
          result: ["11,000+", "farmers behind the produce, as told by Pradhanji"],
          tags: ["Brand collaboration", "Film", "Cultural moment"],
          tilt: -1.5,
          // The film plays on the card.
          art: { type: "video", src: "assets/fresh-panchayat.mp4", poster: "assets/fresh-panchayat-poster.jpg", ratio: "16 / 9", alt: "Amazon Fresh and Prime Video film: Pradhanji from Panchayat talks about farm-fresh vegetables" },
        },
        {
          client: "Amazon Fresh",
          year: "2024",
          title: "Rangoli in the box",
          desc: "At Diwali, people want a creative way to decorate the house that's also easy. So every Amazon Fresh order in Delhi, Mumbai, Bengaluru and Hyderabad came with a thank-you card that doubled as a rangoli stencil. I helped with the creative direction, then worked with vendors, agencies and the ops teams to get the cards out of the warehouses and into every order. Then customers started posting their doorsteps.",
          result: ["4", "cities, with a rangoli card in every order"],
          tags: ["Offsite activation", "Creative direction", "Vendors, agencies & ops"],
          tilt: 1.5,
          art: { type: "image", src: "assets/fresh-rangoli-banner.jpg", ratio: "3 / 1", alt: "Green Amazon Fresh Diwali cards with cut-out rangoli stencils: Ganesha, a kalash, a floral motif and a diya" },
        },
        {
          client: "Amazon.in · La Roche-Posay",
          year: "2026",
          title: "Start with the concern, not the shelf",
          desc: "Nobody shops for skincare by range name. They shop for the breakout, the dark spot, the skin that feels a size too small. So when La Roche-Posay opened on Amazon.in, the store was built around the concern, with the dermatologist speaking first. I led the launch marketing on social, paid ads, outbound messaging and affiliate partners.",
          result: ["#1", "in its category on Amazon.in at launch"],
          tags: ["Brand launch", "Go-to-market", "Social, paid & affiliates"],
          tilt: -1.2,
          art: { type: "image", src: "assets/la-roche-posay-routine.gif", still: "assets/la-roche-posay-routine-still.jpg", ratio: "103 / 75", width: "72%", alt: "La Roche-Posay launch banner, split into day and night: Derma-backed AM-PM skincare, with a morning routine on the left and night-time care on the right" },
          links: [{ label: "See the full case study", url: "https://docs.google.com/presentation/d/1g2y73J1aP0PK5-nxFLsSgNE_eKwlfASG9Keog8dHc9A/edit?usp=sharing" }],
        },
      ],
    },
    {
      id: "creative",
      tone: "coral",
      tools: ["Figma", "Adobe Photoshop", "InShot / VN", "AI creative tools"],
      no: "03",
      discipline: "Creative Direction & Integrated Marketing",
      short: "Creative",
      title: "Make it worth",
      em: "the scroll.",
      doodle: "pencil",
      sticker: "star",
      accent: "#f2765d",
      cardBg: "#f2765d",
      cardFg: "#10201f",
      intro:
        "Nobody opens their phone hoping for an ad. Whether it's a sale-event campaign or a launch for Gen Z shoppers, the work has to earn its place with a real insight, said simply, made with care.",
      note: "Reach you can buy. Attention you have to earn.",
      pieces: [
        {
          client: "Amazon.in · Shoes category",
          year: "Q3 2026",
          title: "Sneaker Street",
          desc: "Amazon.in had the brands. Sneaker Street gave them a stage. It's a storefront that scrolls like a walk through the city: one street, eight stops, lit like a street lamp. I led the concept, creative direction and traffic strategy.",
          result: ["+27%", "click-through vs. the quarter before"],
          tags: ["Creative direction", "Concept", "Storefront"],
          tilt: -2.5,
          // art.type "image" shows a real picture. Clicking it opens the first of `links` (the line under the tags); an optional `art.href` sends it somewhere else instead.
          // `ratio` is the shape of the frame, `still` the frame shown when motion is off. (An optional `caption` adds a small line under the banner.)
          art: { type: "image", src: "assets/sneaker-street-header.gif", still: "assets/sneaker-street-header-still.jpg", ratio: "309 / 100", alt: "The Sneaker Street logo over moving street lights" },
          links: [
            { label: "See the full case study", url: "https://docs.google.com/presentation/d/16EsnFieWhbNXerUkqgTvPbr88let1ie6x4oeH8Emgpw/edit?usp=sharing" },
          ],
        },
        {
          client: "Buyhatke · Bitbns",
          year: "2021",
          title: "#DoYourBit",
          desc: "Five thirty-second films for a trading platform, each making one promise and then getting out of the way. I helped shape the storyboards and the copy, then worked with an agency to bring them to life. This one borrows a famous TV detective's catchphrase.",
          result: ["5", "thirty-second films, one promise each"],
          tags: ["Film", "Storyboard & copy", "Agency management"],
          tilt: 2.5,
          art: { type: "image", src: "assets/bitbns-doyourbit-still.jpg", ratio: "16 / 9", alt: "A still from the Bitbns #DoYourBit films: two men seated on a talk-show set, mid-conversation, under a glowing Bitbns logo" },
          links: [
            { label: "Watch the film", url: "https://www.youtube.com/watch?v=bHVwQZvPqFM&list=PLys_QYcCmGsEwzcSee21akxWU0FYiOYnD&index=2" },
            { label: "See all five", url: "https://www.youtube.com/playlist?list=PLys_QYcCmGsEwzcSee21akxWU0FYiOYnD" },
          ],
        },
        {
          client: "Amazon.in · Fashion & Beauty",
          year: "Since\u00a02025",
          title: "Serve",
          desc: "Gen Z don't search for what's next, they stumble on it. Amazon.in's Next Gen store wasn't built for that. Every category browsed differently, and nothing about it stuck. So it became Serve, with one pattern, one mark and a name Gen Z voted for, plus a new look every month to keep up with the trends. I collaborated on the creative direction and the rebrand, and led marketing for the program.",
          result: ["+46%", "click-through vs. goal, H1 2026"],
          tags: ["Rebrand", "Gen Z", "Creative direction"],
          tilt: -2.5,
          art: { type: "image", src: "assets/serve-well-served.gif", still: "assets/serve-well-served-still.jpg", ratio: "256 / 79", alt: "Serve banner: the words 2026, well and served flip onto lime tiles on a violet background, ending on the line: the wins worth celebrating" },
          links: [
            { label: "See the full case study", url: "https://docs.google.com/presentation/d/1g1hEX3oBUHB2aRmYA9zgluNRRN8vUUuyi0AMuyqkz8Q/edit?usp=sharing" },
          ],
        },
        {
          client: "Amazon.in · Fashion",
          year: "2026",
          title: "The Fashion Situation",
          desc: "You don't have a wardrobe problem, you have a situation: the music festival is this weekend. This thirty-second film for Amazon Fashion starts there, with the face of the brand, and ends on a line every Indian shopper already uses. Aur dikhao, show me more. An agency made it as one film to run everywhere. I worked on the marketing that spread it across YouTube ads, organic and paid social, and advertising online, offline and in print.",
          result: ["359M+", "views on YouTube"],
          tags: ["Brand film", "Integrated campaign", "Agency"],
          tilt: 2.5,
          // The picture and the link both open the film on YouTube.
          art: { type: "image", src: "assets/amazon-fashion-situation.jpg", ratio: "16 / 9", alt: "A frame from Amazon India's film The Fashion Situation: two women walking down a wood-panelled hallway, one holding up her phone, the other framed like a product listing on amazon.in labelled Boxy Shirt" },
          links: [{ label: "Watch the film", url: "https://www.youtube.com/watch?v=UWwz7350Uow" }],
        },
      ],
    },
  ],

  about: {
    bio: [
      "Hi, I'm Srujana. I'm a marketer based in Bengaluru who has spent 4+ years moving between three desks that don't always talk to each other: growth, brand and creative.",
      "I started on the creative side of a lean startup, writing the briefs and telling the stories, and got nosy about what actually made people act. That pulled me into growth, first helping founders stretch small budgets, then brand campaigns for Amazon Fresh, and now growth marketing for Amazon Fashion & Beauty.",
      "These days I own the plan and the money behind it, and I still fuss over the creative. I think the best marketing happens when the person deciding where the budget goes also cares what the ad says.",
    ],
    experience: [
      { years: "2024 to now", role: "Executive, Growth Marketing", company: "Amazon Fashion & Beauty", blurb: "Built performance marketing from scratch, across paid, organic, affiliate and outbound. Scaled paid spend 8× for 5× the paid traffic, and turned brand partnerships into 10× more brand-funded budget." },
      { years: "2023 to 2024", role: "Associate, Brand Marketing & Advertising", company: "Amazon Fresh (via Polkadot Creative)", blurb: "Built campaigns with emerging consumables brands around cultural moments, and worked with support and UX to fix what customers kept tripping over." },
      { years: "2023", role: "Growth Consultant", company: "Freelance", blurb: "Helped founders and family businesses work out who they were for, then make a small budget go a long way." },
      { years: "2021 to 2023", role: "Marketing & Creative Lead", company: "Buyhatke", blurb: "Led brand and creative at a lean startup, from the briefs and the stories to the campaigns, plus a fair bit of PR on the side." },
    ],
  },

  toolkit: {
    quote: ["Everything you make,", "make it with care."],
    // Skills only. No longer shown on the home page (section removed Dec 2026). The résumé PDF still reads these groups.
    groups: [
      { name: "Performance & Growth Marketing", tone: "yellow", items: ["Paid social", "Paid search", "SEO & organic growth", "Affiliate marketing", "Outbound marketing", "Creative testing", "Lifecycle & CRM", "Measurement & attribution", "Budget management"] },
      { name: "GTM, Brand & Advertising", tone: "blue", items: ["Go-to-market planning", "Brand strategy", "Messaging & narrative", "Brand partnerships", "Consumer marketing", "Consumer insights", "Print, online & offline ads"] },
      { name: "Creative Direction & Integrated Marketing", tone: "coral", items: ["Concepting", "Creative briefing", "Art direction", "Campaign planning", "Creative strategy", "Agency management", "Cross-functional collaboration"] },
    ],
  },

};
