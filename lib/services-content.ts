import type { ServiceSlug } from './constants'
import type { FaqItem } from './schema'

export interface ServiceBlock {
  title: string
  body: string
}

export interface ServiceHero {
  src: string
  alt: string
}

/** Hero photography per service page (full-bleed background). Alt text follows the SEO alt-text formula. */
export const SERVICE_HERO: Record<ServiceSlug, ServiceHero> = {
  'outdoor-fireplaces-pizza-ovens': {
    src: '/images/hero/service-outdoor-fireplaces-pizza-ovens.jpg',
    alt: 'outdoor brick fireplace melbourne — custom built freestanding fireplace eastern suburbs',
  },
  'blocklaying-blockwork': {
    src: '/images/blockwork/structural-blockwork-scaffold-block-wall-melbourne-02.jpg',
    alt: 'Blocklayer on scaffolding building a large structural block wall, structural blockwork, Melbourne',
  },
  'block-retaining-walls': {
    src: '/images/hero/service-block-retaining-walls.jpg',
    alt: 'block retaining wall melbourne, concrete core fill steel reinforced wall eastern suburbs',
  },
  'garage-basement-blockwork': {
    src: '/images/blockwork/blocklaying-crew-garage-block-wall-melbourne.jpg',
    alt: 'Blocklayers building a block wall at the rear of a house, garage and extension blockwork, Melbourne',
  },
  'remedial-brickwork': {
    src: '/images/hero/service-remedial-brickwork.jpg',
    alt: 'crack stitching melbourne — helical bar remedial brickwork eastern suburbs',
  },
  'custom-mortar-matching': {
    src: '/images/hero/service-custom-mortar-matching.jpg',
    alt: 'custom mortar matching melbourne — colour matched brick mortar joints eastern suburbs',
  },
  'heritage-brickwork-restoration': {
    src: '/images/hero/service-heritage-brickwork-restoration.jpg',
    alt: 'heritage brickwork restoration melbourne — period home facade jc brick and blocklaying',
  },
  'feature-walls-front-fences': {
    src: '/images/hero/service-feature-walls-front-fences.jpg',
    alt: 'feature wall and front fence melbourne — sandstone garden wall jc brick and blocklaying',
  },
  'new-builds-architectural-brickwork': {
    src: '/images/hero/service-new-builds-architectural-brickwork.jpg',
    alt: 'architectural brickwork melbourne — new build cream brick facade eastern suburbs',
  },
}

export interface ServiceLink {
  slug: ServiceSlug
  /** Short blurb shown beside the link. */
  blurb: string
}

export interface ServiceContent {
  slug: ServiceSlug
  /** Page H1 — verbatim, do not alter. */
  h1: string
  /** Lead intro paragraph. */
  intro: string
  /** Further intro paragraphs, rendered as an opening body section under the hero. */
  introParagraphs?: string[]
  /** Heading for the detail section. */
  sectionHeading: string
  /** Sub-section blocks (title + body). */
  blocks: ServiceBlock[]
  /** Service areas paragraph. */
  serviceAreas: string
  /** Blockwork pages only: show the "Where Jamie Works" framing block (brief section 7). */
  whereJamieWorks?: boolean
  /** Hub page: child pages signposted in-body. */
  children?: ServiceLink[]
  /** Spoke page: parent pillar linked in-body. */
  parent?: ServiceLink
  /** FAQs (verbatim) — drive both the on-page accordion and FAQPage schema. */
  faqs: FaqItem[]
  /** Service schema (blockwork pages). Omit to skip the Service JSON-LD block. */
  schema?: {
    serviceType: string
    description: string
  }
}

/** Service area framing copy for the three blockwork pages only (brief section 7, verbatim). */
export const WHERE_JAMIE_WORKS = {
  heading: 'Where Jamie Works',
  body: "Based in Croydon and working right across Melbourne's eastern suburbs. For larger structural blockwork projects, JC Brick & Blocklaying travels further afield across greater Melbourne. If you're outside the eastern suburbs and have a sizeable blockwork job, get in touch and Jamie will let you know if he can help.",
} as const

export const SERVICE_CONTENT: Record<ServiceSlug, ServiceContent> = {
  'outdoor-fireplaces-pizza-ovens': {
    slug: 'outdoor-fireplaces-pizza-ovens',
    h1: 'Outdoor Fireplaces & Pizza Ovens Melbourne: Custom Built, Full Supply & Install',
    intro:
      "Jamie at JC builds outdoor fireplaces and pizza ovens across Melbourne's eastern suburbs, and both are among his favourite jobs. When you get the design right and the build right, a fireplace or pizza oven is something a family uses for decades. That's what Jamie aims for on every one he builds.",
    sectionHeading:
      'Outdoor Fireplaces & Pizza Ovens Built to Last: Yarra Valley & Eastern Melbourne',
    blocks: [
      {
        title: 'Full Supply and Install',
        body: 'Jamie sources all materials for every fireplace or pizza oven project. Brick, block, mortar, and structural components. All of it. You get one quote, one tradie, one finished build.',
      },
      {
        title: 'Custom Design and Mortar Matching',
        body: "Every fireplace and pizza oven is built to suit the existing outdoor space. If there's existing brickwork to match, Jamie uses his custom mortar range of 80 colours to ensure the new work blends seamlessly.",
      },
      {
        title: 'Pizza Ovens',
        body: "A well-built pizza oven gets used year-round, not just for special occasions. Jamie builds custom pizza ovens as standalone features or as part of a larger outdoor fireplace and entertaining area. Each one is built to retain heat properly and finished to match the rest of your outdoor space. It's a popular addition across Melbourne's east, especially in the Yarra Valley.",
      },
      {
        title: 'Structural and Architectural Work',
        body: "Jamie's fireplaces and pizza ovens aren't just decorative. They're structurally sound and built to Australian standards, with fully insured work, a clean finish, and a proper foundation.",
      },
    ],
    serviceAreas:
      'Jamie builds outdoor fireplaces and pizza ovens throughout Chirnside Park, Mount Evelyn, Mooroolbark, Lilydale, Healesville, Warranwood, and across the Yarra Valley. He also works regularly in Croydon, Ringwood, Doncaster, and Balwyn.',
    faqs: [
      {
        question: 'Does JC Brick & Blocklaying build outdoor fireplaces in Melbourne?',
        answer:
          "Yes. Outdoor fireplaces are one of JC Brick & Blocklaying's most in-demand services across Melbourne's eastern suburbs. JC Brick & Blocklaying handles the full project, from design through to supply and build, so clients don't have to coordinate multiple trades. Every fireplace is built to a high standard, fully insured, and completed with Jamie on-site for the duration of the work.",
      },
      {
        question: 'Does JC Brick & Blocklaying build pizza ovens in Melbourne?',
        answer:
          "Yes. Pizza ovens are a popular standalone build or addition to an outdoor fireplace project across Melbourne's eastern suburbs. Jamie designs and builds each pizza oven to suit the space, with full supply and install included. Whether it's part of a larger entertaining area or a feature on its own, the result is built to last and finished to match the rest of your outdoor area.",
      },
      {
        question: 'How long does it take to build an outdoor fireplace or pizza oven?',
        answer:
          'Most residential outdoor fireplace and pizza oven projects are completed within one week. The exact timeframe depends on the complexity of the design, access to the site, and weather. JC Brick & Blocklaying provides a clear timeline as part of the initial quote. Jamie and his crew work efficiently to minimise disruption and complete the project on schedule.',
      },
      {
        question: 'Can JC Brick & Blocklaying match the existing brickwork and mortar?',
        answer:
          'Yes. JC Brick & Blocklaying carries a custom mortar range of 80 colours, allowing Jamie to match existing brickwork and mortar on most projects. This is particularly important when adding an outdoor fireplace or pizza oven to a period home or an established outdoor space where the new work needs to blend with existing brick or render. Jamie assesses the match on-site before the build begins.',
      },
      {
        question: 'Is JC Brick & Blocklaying insured for outdoor fireplace and pizza oven builds?',
        answer:
          "Yes, JC Brick & Blocklaying is fully insured on every project, including outdoor fireplace and pizza oven builds. This gives homeowners across Melbourne's eastern suburbs complete peace of mind. Insurance details are available on request, and Jamie is happy to confirm coverage before any work begins.",
      },
      {
        question:
          'What areas does JC Brick & Blocklaying service for outdoor fireplaces and pizza ovens?',
        answer:
          "JC Brick & Blocklaying builds outdoor fireplaces and pizza ovens across Melbourne's eastern suburbs and the Yarra Valley, including Chirnside Park, Mount Evelyn, Mooroolbark, Lilydale, Healesville, Croydon, Ringwood, Doncaster, Balwyn, and surrounding areas.",
      },
    ],
  },

  'blocklaying-blockwork': {
    slug: 'blocklaying-blockwork',
    h1: 'Blocklaying & Structural Blockwork Melbourne',
    intro:
      "Blocklaying is half the name on the truck, and it's half of what Jamie at JC does. JC Brick & Blocklaying builds structural blockwork across Melbourne: core-filled and steel-reinforced besser block walls, retaining walls, garage and basement walls, and structural walls built to an engineer's drawings. Full supply and install on every job.",
    introParagraphs: [
      "Structural blockwork is a different job from laying face brick. The walls are holding something back, holding something up, or both. That means the steel has to be in the right place, the cores have to be filled properly, the footings have to be right, and the whole thing has to match what the engineer has drawn. Jamie has been laying block for 21 years, on everything from a single-course garden wall to multi-storey structural walls, and he builds every one of them the same way: to spec, with no shortcuts on the structural work.",
      "Most of the blockwork Jamie takes on is residential. Retaining walls on sloping blocks, basement walls under new homes, garage and boundary walls, and dividing walls between units. If you're a homeowner with a set of engineering drawings and a block wall that needs building properly, or you've been told your project needs a blocklayer rather than a bricklayer, this is the page for you.",
    ],
    sectionHeading: 'Structural Blockwork Done Properly: What Jamie Builds',
    blocks: [
      {
        title: 'Core-Filled and Reinforced Blockwork',
        body: "The strength of a structural block wall comes from what's inside it. Jamie sets vertical steel starter bars into the footing, threads reinforcement through the block cores as the wall goes up, and fills the cores with concrete once the courses are laid. Horizontal steel goes in where the engineer calls for it. The result is a solid, reinforced concrete wall inside a block skin, which is what a retaining wall, basement wall or load-bearing wall needs to do its job for decades.",
      },
      {
        title: 'Besser Block Construction',
        body: 'Besser block (concrete masonry block) is the standard material for structural walls in Melbourne. Jamie works with the full range: standard grey block for retaining and structural walls, split-face and coloured block where the wall will be seen, and the right block sizes and core configurations for the engineering. He sets out every wall with a stringline and level so the courses run true, the cores line up for the steel, and the finished wall is straight, plumb and ready to render, paint or leave as face block.',
      },
      {
        title: "Structural Walls Built to Engineering Spec",
        body: "Structural blockwork almost always comes with an engineer's drawing, and Jamie builds to it. Bar sizes, bar spacing, core fill strength, wall height, footing dimensions and drainage details are all followed exactly as drawn. If something on site doesn't match the drawing, Jamie raises it before he lays a block, not after. That's how the wall passes inspection and how you avoid expensive rework down the track.",
      },
      {
        title: 'Full Supply and Install',
        body: "Jamie sources everything for the job: block, steel, concrete for the core fill, drainage aggregate and ag pipe, and any lintels or capping. You get one quote covering materials and labour, and one tradie managing the whole build from the first course to the final clean-up. No coordinating separate suppliers, no surprises on the invoice.",
      },
    ],
    serviceAreas:
      "Jamie builds structural blockwork throughout Croydon, Ringwood, Mooroolbark, Lilydale, Bayswater, Wantirna, Knox, Doncaster, Blackburn, Mitcham, and surrounding eastern suburbs.",
    whereJamieWorks: true,
    schema: {
      serviceType: 'Structural blockwork and blocklaying',
      description:
        'Structural blocklaying across Melbourne: core-filled and steel-reinforced besser block walls, retaining walls, garage and basement walls, and structural walls built to engineering specification. Full supply and install. Fully insured.',
    },
    children: [
      {
        slug: 'block-retaining-walls',
        blurb:
          'Core-filled, steel-reinforced block retaining walls for sloping sites, cut batters and garden terraces. Built with proper drainage so they hold for the long term.',
      },
      {
        slug: 'garage-basement-blockwork',
        blurb:
          "Block walls for garages, basements and below-ground rooms. Built to the engineer's drawings and council requirements, with waterproofing details done right.",
      },
    ],
    faqs: [
      {
        question: "What's the difference between a bricklayer and a blocklayer?",
        answer:
          'A bricklayer lays clay bricks, usually as a veneer or feature finish. A blocklayer lays concrete masonry blocks (besser blocks) to build structural walls, which are then reinforced with steel and filled with concrete. Many bricklayers do not take on structural blockwork because it involves engineering drawings, steel placement and core filling. Jamie at JC Brick & Blocklaying does both, and has been laying structural block across Melbourne for 21 years.',
      },
      {
        question: 'Does JC Brick & Blocklaying build structural blockwork in Melbourne?',
        answer:
          "Yes. Structural blockwork is one of JC Brick & Blocklaying's core services. Jamie builds core-filled and steel-reinforced besser block walls, retaining walls, garage and basement walls, and structural walls to engineering specification across Melbourne's eastern suburbs, and travels further across greater Melbourne for larger blockwork projects.",
      },
      {
        question: 'What is core-filled blockwork?',
        answer:
          'Core-filled blockwork is a block wall where the hollow cores of the blocks are filled with concrete, usually around vertical and horizontal steel reinforcement. This turns the block wall into a reinforced concrete structure. It is the standard method for retaining walls, basement walls and any block wall that carries a structural load, and it is how Jamie builds every structural wall.',
      },
      {
        question: 'Do I need engineering drawings for a block wall?',
        answer:
          'For most structural block walls, yes. Retaining walls over a certain height, basement walls and load-bearing walls generally need an engineer to specify the steel, footings and core fill, and your council may require a permit. If you already have drawings, Jamie will build to them. If you do not, he can point you in the right direction before quoting so the wall is designed properly from the start.',
      },
      {
        question: 'Is JC Brick & Blocklaying insured for structural blockwork?',
        answer:
          'Yes. JC Brick & Blocklaying is fully insured on every project, including structural blockwork, retaining walls, and garage and basement blockwork. Insurance details are available on request before any work begins.',
      },
    ],
  },

  'block-retaining-walls': {
    slug: 'block-retaining-walls',
    h1: 'Block Retaining Walls Melbourne: Full Supply & Install',
    intro:
      "JC Brick & Blocklaying builds block retaining and dividing walls across Melbourne's eastern suburbs. These are structural builds. Jamie does them properly, with concrete core fill, steel reinforcement, and full supply and install. No cutting corners, no shortcuts on the structural work.",
    introParagraphs: [
      "A retaining wall is holding back tonnes of earth, and often water with it. If the footing is undersized, the steel is missing, the cores aren't filled or the drainage is an afterthought, the wall will lean, crack or fail. Jamie has seen plenty of them. Every retaining wall he builds starts with a proper footing, vertical steel starter bars set into it, reinforcement through the block cores, concrete core fill, and drainage behind the wall so water never builds up against it.",
      "Most of Jamie's retaining wall work is on residential blocks across Melbourne's east: sloping backyards in Croydon and Ringwood, cut batters on new builds in Mooroolbark and Lilydale, and terraced gardens in Doncaster and Balwyn. He also builds block dividing walls between units and along boundaries. Whatever the site, the method is the same. Build it to the engineer's drawings, build it to hold, and finish it clean.",
    ],
    sectionHeading: 'Retaining Walls Built to Hold: Melbourne Eastern Suburbs',
    blocks: [
      {
        title: 'Structural Retaining Walls',
        body: "Full-height structural block retaining walls with concrete core fill and steel reinforcement. Built to last and compliant with Australian standards. Jamie sets the steel starter bars into the footing at the spacing the engineer has specified, runs the vertical bars up through the block cores, adds horizontal reinforcement where it's called for, and core fills the wall with concrete once the courses are laid. On sloping sites he steps the wall with the ground so the footing stays at the right depth the whole way along.",
      },
      {
        title: 'Drainage Done Right',
        body: "Drainage is what separates a retaining wall that lasts from one that fails. Behind every wall Jamie builds there is an ag drain at the base, drainage gravel backfilled against the wall, and a waterproof membrane on the earth side so moisture doesn't wick through the block. Weep holes are placed where they're needed. Water gets out, pressure never builds up, and the wall stays put through a wet Melbourne winter.",
      },
      {
        title: 'Dividing Walls',
        body: 'Block dividing walls for residential and commercial properties. Clean finish, solid construction, full supply and install. Jamie builds dividing walls along boundaries and between units, set out straight off a stringline and finished ready to render, paint or leave as face block.',
      },
      {
        title: 'Fire-Rated Walls',
        body: 'Fire-rated block wall construction for properties where required by council or building regulations. Jamie builds to spec and ensures compliance, so the wall passes inspection the first time.',
      },
      {
        title: 'Full Supply and Install',
        body: 'Jamie sources all block, steel, and concrete for every retaining wall job, plus the drainage aggregate, ag pipe, membrane and capping. You get one clear quote and one tradie managing everything from materials to completion. If you want the wall rendered, painted or capped to match the rest of the garden, that can be quoted at the same time.',
      },
    ],
    serviceAreas:
      'JC Brick & Blocklaying builds retaining and dividing walls in Croydon, Ringwood, Bayswater, Wantirna, Knox, Boronia, Ferntree Gully, Scoresby, Kilsyth, Warranwood, and surrounding eastern suburbs.',
    whereJamieWorks: true,
    schema: {
      serviceType: 'Block retaining walls',
      description:
        'Structural block retaining and dividing walls across Melbourne. Concrete core fill, steel reinforcement, drainage and waterproofing, full supply and install. Fully insured.',
    },
    parent: {
      slug: 'blocklaying-blockwork',
      blurb:
        'Block retaining walls are one part of the structural blockwork Jamie builds. See the full range of core-filled and reinforced blocklaying, including garage and basement walls.',
    },
    faqs: [
      {
        question: 'Does JC Brick & Blocklaying build structural retaining walls in Melbourne?',
        answer:
          "Yes. Structural block retaining walls are one of JC Brick & Blocklaying's core services across Melbourne's eastern suburbs. Every retaining wall is built with concrete core fill and steel reinforcement, ensuring long-term stability and compliance with Australian building standards.",
      },
      {
        question: 'What types of retaining walls does JC Brick & Blocklaying build?',
        answer:
          'JC Brick & Blocklaying builds a range of retaining and dividing wall types, including structural block retaining walls, dividing walls for residential and commercial properties, and fire-rated block walls. All work includes full supply and install.',
      },
      {
        question: 'How much does a block retaining wall cost in Melbourne?',
        answer:
          'Retaining wall costs vary depending on height, length, site access, and ground conditions. JC Brick & Blocklaying provides free, itemised quotes for every retaining wall project. Jamie can usually assess and quote within one to two business days of an enquiry.',
      },
      {
        question: 'Does JC Brick & Blocklaying work with builders on retaining wall projects?',
        answer:
          "Yes. JC Brick & Blocklaying works with residential builders and developers on block retaining wall and dividing wall projects across Melbourne's eastern suburbs. Jamie is reliable, communicates well, and delivers structural work to the standard that builders need.",
      },
      {
        question: 'Do I need a permit for a block retaining wall in Melbourne?',
        answer:
          'It depends on the height of the wall and how close it is to a boundary or building. In most Victorian councils a retaining wall over one metre high, or one that supports a structure or a driveway, needs a building permit and engineering. Jamie will tell you upfront whether your wall is likely to need a permit and can build to the engineering drawings once they are in place.',
      },
      {
        question: 'Is JC Brick & Blocklaying insured for retaining wall work?',
        answer:
          'Yes. JC Brick & Blocklaying is fully insured on all retaining wall and dividing wall projects.',
      },
    ],
  },

  'garage-basement-blockwork': {
    slug: 'garage-basement-blockwork',
    h1: 'Garage & Basement Blockwork Melbourne',
    intro:
      "Garages, basements and below-ground rooms need walls that carry load and keep water out. JC Brick & Blocklaying builds them in core-filled, steel-reinforced besser block across Melbourne, to the engineer's drawings and the council's requirements, with full supply and install.",
    introParagraphs: [
      "More Melbourne homes are being built with basements, undercroft garages and split-level lower floors, especially on sloping blocks in the east where the land falls away from the street. Those lower walls are doing two jobs at once: they hold back the earth on the outside and carry the house on top. That's structural blockwork, and it's exactly what Jamie has been building for 21 years.",
      "Jamie works directly with homeowners and their engineers on garage and basement blockwork. He reads the drawings, sets out the steel, lays the block, core fills the walls and coordinates with your waterproofer and slab contractor so each stage happens in the right order. If you're building a new home with a basement, adding a garage under an extension, or replacing a failed brick or timber lower wall with block, get in touch.",
    ],
    sectionHeading: "Garage and Basement Walls Built to the Engineer's Drawings",
    blocks: [
      {
        title: 'Garage Walls',
        body: "Block garage walls, whether freestanding, attached to the house, or built along a boundary. Jamie builds them plumb and square off a proper footing, with steel and core fill where the engineer calls for it, and integrated piers where the wall needs extra stiffness or has to carry a roof beam. The finished wall is ready for the roof framing, render or paint, and built to take the knocks a garage gets.",
      },
      {
        title: 'Basement and Retaining Walls Below Ground',
        body: "Basement walls are retaining walls with a house sitting on them. Jamie builds them from the footing up in reinforced, core-filled block, with the waterproof membrane and drainage detail on the earth side done exactly as the engineer and waterproofer specify. He sets out the wall so the timber or steel floor framing above lands where it should, and leaves clean, straight block for the internal finish.",
      },
      {
        title: 'Core Fill and Steel Reinforcement',
        body: "Every garage and basement wall Jamie builds is core-filled and reinforced. Vertical starter bars are set into the footing, steel is threaded through the cores as the wall goes up, horizontal bars go in at the courses the drawings call for, and the cores are filled with concrete at the specified strength. That's what turns a stack of blocks into a structural wall that can hold back earth and carry a floor.",
      },
      {
        title: 'Built to Engineer and Council Spec',
        body: "Below-ground and load-bearing walls need engineering, and usually a building permit. Jamie builds to the drawings exactly: bar sizes, spacing, core fill strength, wall thickness and footing dimensions. He's used to working alongside building surveyors and inspectors, and he keeps the site tidy and the work visible so inspections go smoothly.",
      },
    ],
    serviceAreas:
      "Jamie builds garage and basement blockwork in Croydon, Ringwood, Doncaster, Balwyn, Mooroolbark, Chirnside Park, Lilydale, Warranwood, Blackburn, and surrounding eastern suburbs.",
    whereJamieWorks: true,
    schema: {
      serviceType: 'Garage and basement blockwork',
      description:
        'Structural garage and basement blockwork across Melbourne. Core-filled, steel-reinforced besser block walls built to engineering and council specification. Full supply and install. Fully insured.',
    },
    parent: {
      slug: 'blocklaying-blockwork',
      blurb:
        'Garage and basement walls are one part of the structural blockwork Jamie builds. See the full range of core-filled and reinforced blocklaying, including block retaining walls.',
    },
    faqs: [
      {
        question: 'Does JC Brick & Blocklaying build basement walls in Melbourne?',
        answer:
          "Yes. Jamie builds basement and below-ground block walls for new homes and extensions across Melbourne's eastern suburbs, and travels further across greater Melbourne for larger projects. Every basement wall is built in core-filled, steel-reinforced besser block to the engineer's drawings, with the waterproofing and drainage detail followed exactly.",
      },
      {
        question: 'Can you build a block garage wall on a boundary?',
        answer:
          'Yes. Boundary garage walls are common in Melbourne and Jamie builds them regularly. Boundary walls usually have specific requirements around height, setbacks and fire rating, so they need to be built to the engineering and the permit conditions. Jamie builds to spec and will flag anything on site that does not match the drawings before he starts.',
      },
      {
        question: 'Who waterproofs a basement block wall?',
        answer:
          "Waterproofing is usually applied by a licensed waterproofer once the block wall is complete and core filled, and before the wall is backfilled. Jamie builds the wall with a clean, straight face on the earth side so the membrane can be applied properly, and coordinates the timing with your waterproofer and builder so nothing is backfilled before it's protected.",
      },
      {
        question: 'How long does garage or basement blockwork take?',
        answer:
          'A single garage wall can be laid and core filled within a few days. A full basement usually takes one to two weeks of blocklaying, depending on the size, the amount of steel, and how many core fill pours are needed. Jamie gives you a clear timeline with the quote and lets you know as each stage is completed.',
      },
      {
        question: 'Is JC Brick & Blocklaying insured for garage and basement blockwork?',
        answer:
          'Yes. JC Brick & Blocklaying is fully insured on every project, including garage, basement and below-ground structural blockwork. Insurance details are available on request before work begins.',
      },
    ],
  },

  'remedial-brickwork': {
    slug: 'remedial-brickwork',
    h1: 'Remedial Brickwork Melbourne: Crack Stitching & Masonry Repairs',
    intro:
      "Cracked or deteriorating brickwork doesn't improve on its own. JC Brick & Blocklaying provides specialist remedial brickwork and crack stitching across Melbourne's eastern suburbs. Jamie at JC diagnoses the issue, fixes it properly, and leaves you with a result that holds.",
    sectionHeading: 'Crack Stitching and Masonry Repairs',
    blocks: [
      {
        title: 'Crack Stitching',
        body: 'Specialist crack stitching to stabilise and repair cracked masonry walls. Jamie uses the correct stainless steel helical bar system to reinforce the crack zone and prevent further movement. The repair is solid, structural, and nearly invisible once complete.',
      },
      {
        title: 'Dampcourse Rectification',
        body: 'Rising damp in brickwork is a mortar problem as much as a moisture problem. Jamie removes the deteriorated mortar, applies a waterproof additive, and reinstates new mortar that properly manages water ingress.',
      },
      {
        title: 'Mortar Removal and Reinstatement',
        body: "Old or failed mortar removed and replaced with fresh mortar, colour-matched where needed using Jamie's 80-colour custom mortar range.",
      },
      {
        title: 'Structural Masonry Assessment',
        body: "Before any remedial work begins, Jamie assesses the brickwork to understand what's actually happening. Not every crack needs the same solution, and Jamie won't quote you more work than the job requires.",
      },
    ],
    serviceAreas:
      "JC Brick & Blocklaying handles remedial brickwork and crack stitching in Croydon, Ringwood, Doncaster, Blackburn, Balwyn, Vermont, Mitcham, Boronia, Kilsyth, Wantirna, and throughout Melbourne's eastern suburbs.",
    faqs: [
      {
        question: 'Does JC Brick & Blocklaying specialise in crack stitching?',
        answer:
          "Yes. Crack stitching and remedial brickwork are among JC Brick & Blocklaying's most requested services across Melbourne's eastern suburbs. Jamie uses the correct stainless steel helical bar method to stabilise cracked masonry and prevent further movement.",
      },
      {
        question: 'What causes cracks in brick walls?',
        answer:
          'Cracks in brick walls are commonly caused by foundation movement, thermal expansion and contraction, failing mortar joints, tree root pressure, or inadequate structural support. JC Brick & Blocklaying assesses each crack individually before recommending a repair method.',
      },
      {
        question: 'What is dampcourse rectification?',
        answer:
          'Dampcourse rectification involves removing deteriorated mortar from affected brick joints, treating the area with a waterproof additive, and reinstating new mortar to properly manage moisture ingress.',
      },
      {
        question: 'How long does crack stitching take?',
        answer:
          'Most residential crack stitching jobs are completed within one day. Larger projects involving multiple walls or significant structural movement may take longer. JC Brick & Blocklaying provides a clear timeframe with every quote.',
      },
      {
        question: "Is remedial brickwork covered by JC Brick & Blocklaying's insurance?",
        answer:
          "Yes. All remedial brickwork services, including crack stitching and dampcourse rectification, are covered by JC Brick & Blocklaying's full insurance.",
      },
    ],
  },

  'custom-mortar-matching': {
    slug: 'custom-mortar-matching',
    h1: 'Custom Mortar Matching Melbourne: 80 Colours, Exact Results',
    intro:
      'Most bricklayers in Melbourne will use whatever mortar is closest to the original. Jamie Craig carries a chart with 80 custom mortar colours, and he uses it on every restoration, extension, or repair job where the match matters. The difference is visible. And it lasts.',
    sectionHeading: 'How Custom Mortar Matching Works',
    blocks: [
      {
        title: 'On-Site Assessment',
        body: 'Before any work begins, Jamie assesses the existing mortar at the job site. He looks at colour, texture, and composition. He uses his 80-colour mortar chart to identify the closest match, often within millimetres of the original, even on century-old brickwork.',
      },
      {
        title: '80 Custom Mortar Colours',
        body: "JC Brick & Blocklaying's mortar colour range covers the full spectrum of brickwork colours found across Melbourne, from the light buff tones common in Balwyn and Kew through to the dark grey and charcoal mortars found in more contemporary builds.",
      },
      {
        title: 'Sampling Before Committing',
        body: "On restoration and heritage work, Jamie will sample the matched mortar on a small section of the wall before the main job begins. You get to see the result before anything is locked in. If it's not right, he adjusts.",
      },
      {
        title: 'Applied Across All Services',
        body: "Custom mortar matching isn't just for heritage work. Jamie applies it on fireplace builds, retaining wall extensions, crack stitching repairs, and any job where new brickwork needs to sit alongside existing work.",
      },
    ],
    serviceAreas:
      "JC Brick & Blocklaying provides custom mortar matching on jobs throughout Croydon, Balwyn, Doncaster, Mitcham, Vermont, Ringwood, Mooroolbark, Lilydale, Blackburn, and across Melbourne's eastern suburbs.",
    faqs: [
      {
        question: 'Does JC Brick & Blocklaying offer custom mortar matching in Melbourne?',
        answer:
          "Yes. Custom mortar matching is one of JC Brick & Blocklaying's premium services and a key differentiator from other bricklayers in Melbourne's eastern suburbs. Jamie at JC carries a chart of 80 custom mortar colours and uses on-site sampling to ensure an accurate match before work begins.",
      },
      {
        question: 'How does Jamie match mortar on heritage or period brickwork?',
        answer:
          'Jamie assesses the existing mortar at the job site, analysing colour, texture, and composition. He then references his 80-colour mortar chart to identify the closest match. For heritage and restoration projects, he applies a sample to a small section of the wall for client review before the main work begins.',
      },
      {
        question: 'Can mortar be matched on very old brickwork?',
        answer:
          "In most cases, yes. JC Brick & Blocklaying has successfully matched mortar on brickwork dating back to the early 1900s across Melbourne's eastern suburbs. The 80-colour range covers the heritage reds, creams, buffs, and grey tones common in Melbourne period homes.",
      },
      {
        question: 'Is custom mortar matching available on crack stitching and repair jobs?',
        answer:
          'Yes. JC Brick & Blocklaying applies custom mortar matching on all remedial and repair work. This means repairs blend with the surrounding brickwork rather than standing out as obvious patches.',
      },
      {
        question: 'Does mortar matching work on rendered brickwork?',
        answer:
          'Custom mortar matching is primarily used on exposed brick surfaces. For rendered brickwork where the mortar is not visible, JC Brick & Blocklaying will discuss the best approach depending on the scope of the repair.',
      },
    ],
  },

  'heritage-brickwork-restoration': {
    slug: 'heritage-brickwork-restoration',
    h1: 'Heritage Brickwork Restoration Melbourne: 80 Mortar Colours, Exact Matches',
    intro:
      "Restoring a period home takes more than bricklaying skill. It takes an eye for the original work and the patience to get the match right. Jamie Craig has 21 years of experience on period homes across Melbourne's eastern and inner suburbs, and he carries 80 custom mortar colours to back it up.",
    sectionHeading: "Heritage Restoration Done Properly: Melbourne's Eastern & Inner Suburbs",
    blocks: [
      {
        title: 'Facade Restoration',
        body: 'Jamie restores brick facades on period homes, replacing damaged or deteriorated brick and rebuilding sections to match the original design. The goal is always the same: a result that looks like it was never touched.',
      },
      {
        title: '80 Custom Mortar Colours',
        body: "Getting the mortar right is what separates a restoration from a patch job. Jamie's 80-colour mortar range covers the heritage reds, creams, and buffs common across Melbourne's period homes, matched on-site before any work begins.",
      },
      {
        title: 'Crack Stitching on Heritage Homes',
        body: 'Older brickwork moves and cracks over time. Jamie uses the correct stainless steel helical bar system to stabilise cracked masonry on period homes without disturbing more of the original brickwork than necessary.',
      },
      {
        title: 'Dampcourse Rectification',
        body: "Rising damp is common in older homes and it's a mortar problem as much as a moisture one. Jamie removes the deteriorated mortar, treats the area, and reinstates new mortar that's matched to the existing brickwork.",
      },
    ],
    serviceAreas:
      "Jamie carries out heritage brickwork restoration across Melbourne's eastern and inner-eastern suburbs, including Balwyn, Kew, Camberwell, Doncaster, Mitcham, Vermont, Blackburn, Box Hill, and Ringwood.",
    faqs: [
      {
        question: 'Does JC Brick & Blocklaying do heritage brickwork restoration?',
        answer:
          "Yes. Heritage brickwork restoration is one of JC Brick & Blocklaying's specialist services. Jamie Craig has 21 years of experience working on period homes across Melbourne's eastern and inner suburbs, and every restoration job is approached with the same goal: a result that blends seamlessly with the original brickwork.",
      },
      {
        question: 'What suburbs does JC Brick & Blocklaying cover for heritage restoration?',
        answer:
          "JC Brick & Blocklaying carries out heritage restoration work across Melbourne's eastern and inner-eastern suburbs, including Balwyn, Kew, Camberwell, Doncaster, Mitcham, Vermont, Blackburn, Box Hill, and Ringwood. Period homes are common across these areas, and Jamie is familiar with the brick and mortar styles typical of each.",
      },
      {
        question: 'Can JC Brick & Blocklaying match mortar on old brickwork?',
        answer:
          "Yes. Jamie carries a chart of 80 custom mortar colours and assesses the existing mortar on-site before any restoration work begins. This covers colour, texture, and composition, and means new and old work sit side by side without an obvious seam, even on brickwork that's a century old.",
      },
      {
        question: 'Does JC Brick & Blocklaying do crack stitching on heritage homes?',
        answer:
          'Yes. Crack stitching is a regular part of heritage restoration work. Jamie uses the correct stainless steel helical bar system to stabilise cracked masonry on period homes, addressing the underlying movement rather than just patching the surface.',
      },
      {
        question: 'Is JC Brick & Blocklaying insured for heritage restoration work?',
        answer:
          'Yes. JC Brick & Blocklaying is fully insured on all heritage restoration projects, including facade restoration, crack stitching, and dampcourse rectification on period homes.',
      },
    ],
  },

  'feature-walls-front-fences': {
    slug: 'feature-walls-front-fences',
    h1: 'Feature Walls & Front Fences Melbourne: Custom Brickwork, Full Supply & Install',
    intro:
      "A good feature wall or front fence sets the tone for the whole property. JC Brick & Blocklaying builds both, from internal feature walls to architectural front fences, across Melbourne's eastern suburbs, with full supply and install on every job.",
    sectionHeading: 'Feature Walls & Front Fences Built to Suit Your Property',
    blocks: [
      {
        title: 'Custom Brick Feature Walls',
        body: 'Jamie builds feature walls for inside the home and out. Entertaining areas, garden walls, and architectural statement pieces. Each one is designed to suit the space and built to the same standard as his structural work.',
      },
      {
        title: 'Front Fences: Brick and Block',
        body: 'From a simple rendered block fence to a full architectural brick frontage, Jamie builds front fences that match the style of the home. He works directly with homeowners and architects to get the design right before any brick is laid.',
      },
      {
        title: 'Architectural Detailing and Mortar Matching',
        body: "Feature walls and front fences often need to blend with an existing home, and that's where Jamie's mortar matching comes in. He can also incorporate bluestone elements and architectural detailing for a more custom finish.",
      },
      {
        title: 'Full Supply and Install',
        body: 'Jamie sources all materials for every feature wall and front fence project: brick, block, mortar, and any bluestone or architectural elements. One quote, one tradie, one finished result.',
      },
    ],
    serviceAreas:
      'Jamie builds feature walls and front fences across Croydon, Ringwood, Doncaster, Blackburn, Balwyn, Mooroolbark, and surrounding eastern suburbs.',
    faqs: [
      {
        question: 'Does JC Brick & Blocklaying build front fences in Melbourne?',
        answer:
          "Yes. Front fences are a regular part of JC Brick & Blocklaying's work across Melbourne's eastern suburbs. Jamie builds everything from simple rendered block fences to full architectural brick frontages, with full supply and install included.",
      },
      {
        question: 'What types of feature walls does JC Brick & Blocklaying build?',
        answer:
          "JC Brick & Blocklaying builds custom brick feature walls for both inside and outside the home, including entertaining area walls, garden walls, and architectural statement pieces. Each wall is designed to suit the property and built to the same structural standard as Jamie's other work.",
      },
      {
        question: 'Can JC Brick & Blocklaying match existing brickwork on a feature wall or fence?',
        answer:
          'Yes. Where a new feature wall or front fence needs to sit alongside existing brickwork, Jamie uses his 80-colour custom mortar range to match the existing work. This is assessed on-site before the build begins.',
      },
      {
        question: 'Does JC Brick & Blocklaying work with architects on feature walls and fences?',
        answer:
          'Yes. Jamie works directly with homeowners and architects on feature wall and front fence projects, particularly where architectural detailing or bluestone elements are involved.',
      },
      {
        question: 'Is JC Brick & Blocklaying insured for feature wall and front fence work?',
        answer:
          'Yes. JC Brick & Blocklaying is fully insured on all feature wall and front fence projects, whether residential or working alongside an architect.',
      },
    ],
  },

  'new-builds-architectural-brickwork': {
    slug: 'new-builds-architectural-brickwork',
    h1: 'New Builds & Architectural Brickwork Melbourne: Quality Masonry, Done Right',
    intro:
      "JC Brick & Blocklaying takes on new residential builds and architectural brickwork projects across Melbourne's eastern suburbs, selectively. Jamie at JC isn't chasing volume. He's after jobs where the brickwork matters, where the client cares about the finish, and where there's room to do the work properly.",
    sectionHeading: "What's Included",
    blocks: [
      {
        title: 'New Residential Home Builds',
        body: 'Full brickwork package for new home builds: external cladding, internal structural walls, veneer, and cavity construction. Full supply and install.',
      },
      {
        title: 'Architectural Feature Brickwork',
        body: "Custom bond patterns, feature facades, exposed brick interiors, and architectural detailing for residential projects across Melbourne's east. Designed to spec, built to last.",
      },
      {
        title: 'Boutique Builder Packages',
        body: "Reliable bricklaying for boutique builders who need consistent quality and communication on residential projects in Melbourne's eastern suburbs.",
      },
      {
        title: 'Custom Mortar Matching on New Builds',
        body: 'Even on new builds, mortar colour matters. Jamie carries 80 custom mortar colours to ensure new brickwork complements the overall design.',
      },
      {
        title: 'Full Supply and Install',
        body: 'Jamie sources all materials for every new build project: brick, block, mortar, ties, and structural components.',
      },
    ],
    serviceAreas:
      "JC Brick & Blocklaying takes on new build and architectural brickwork projects in Croydon, Mooroolbark, Ringwood, Doncaster, Balwyn, Blackburn, Chirnside Park, Lilydale, Mount Evelyn, Warranwood, and throughout Melbourne's eastern suburbs.",
    faqs: [
      {
        question: 'Does JC Brick & Blocklaying take on new residential home builds in Melbourne?',
        answer:
          "Yes. JC Brick & Blocklaying takes on new residential home builds across Melbourne's eastern suburbs on a selective basis. Jamie works with homeowners, architects, and boutique builders who value quality workmanship and clear communication.",
      },
      {
        question: 'Does JC Brick & Blocklaying work with architects on new build projects?',
        answer:
          "Yes. JC Brick & Blocklaying has experience working alongside architects and designers on residential new build and renovation projects across Melbourne's eastern suburbs.",
      },
      {
        question: 'What types of new build brickwork does JC Brick & Blocklaying offer?',
        answer:
          'JC Brick & Blocklaying offers full brickwork packages for new residential homes, architectural feature brickwork, boutique builder packages, and custom mortar matching for new builds. All services include full supply and install.',
      },
      {
        question: 'How do I get a quote for new build brickwork in Melbourne?',
        answer:
          'Fill in the enquiry form on the contact page or use the Click-to-Call button to ring Jamie directly. Jamie responds to all new enquiries within one business day.',
      },
      {
        question: 'Is JC Brick & Blocklaying insured for new residential builds?',
        answer:
          'Yes. JC Brick & Blocklaying is fully insured on all projects, including new residential home builds and architectural brickwork.',
      },
    ],
  },
}
