// Centralized site data — toter home insurance

export const SITE = {
  name: "Toter Home Insurance",
  legalName: "Toter Home Insurance (by Contractors Choice Agency)",
  domain: "toterhomeinsurance.com",
  url: "https://toterhomeinsurance.com",
  tagline: "Insurance for Toter Homes & Race Team Haulers",
  description:
    "Specialty insurance for toter homes and race team haulers — combined auto and dwelling, race hauler coverage, living quarters rider, scheduled equipment, custom conversion coverage, liability, physical damage, and inland marine. Programs for semi-tractors converted to living quarters, luxury motor coaches, and competition team haulers. Licensed all 50 states.",
  phone: "844-967-5247",
  phoneHref: "tel:+18449675247",
  email: "josh@contractorschoiceagency.com",
  founded: 2005,
  npn: "8608479",
  address: {
    street: "12220 E Riggs Road, Suite #105",
    city: "Chandler",
    state: "AZ",
    zip: "85249",
    country: "US",
  },
  hours: "Mon–Fri 8am–5pm (MST)",
  claimsSla: "2-hour claims response",
  quoteSla: "15-minute quote turnaround",
  statesLicensed: "All 50 states",
} as const;

export const BRAND = {
  brandShort: "Toter Home",
  brandSub: "Insurance",
  tagline: "Insurance for Toter Homes & Race Team Haulers",
  subTagline: "Combined auto and dwelling coverage for semi-tractors with living quarters and race haulers",
  nicheShort: "toter home",
  nicheShortCap: "Toter Home",
  nichePlural: "toter homes",
  nichePluralCap: "Toter Homes",
  operator: "toter home owner",
  operatorCap: "Toter Home Owner",
  industry: "toter homes and race haulers",
  industryCap: "Toter Homes and Race Haulers",
  audience: "race teams and toter home owners",
  audienceCap: "Race Teams and Toter Home Owners",
  ownerTitle: "toter home owner",
  regionPill: "Charlotte · Indianapolis · National",
  ctaMain: "Get a Toter Home Quote",
  ctaSecondary: "Talk to a Specialist",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Coverage", href: "/coverage" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  {
    slug: "combined-auto-dwelling",
    title: "Combined Auto & Dwelling Coverage",
    description:
      "A single policy that insures your toter home as both a commercial vehicle and a residential dwelling — covering the tractor, conversion, and living quarters under one program. Eliminates the dangerous gaps between separate auto and homeowners policies.",
    icon: "Home",
  },
  {
    slug: "race-hauler-coverage",
    title: "Race Team Hauler Coverage",
    description:
      "Commercial vehicle coverage for race transporters, enclosed car haulers, and competition team haulers — whether you're moving cars, bikes, boats, or equipment. Physical damage, liability, and cargo coverage for competition teams on the circuit.",
    icon: "Truck",
  },
  {
    slug: "living-quarters-rider",
    title: "Living Quarters Rider",
    description:
      "Adds residential coverage to your vehicle policy for the living quarters portion of your toter — protecting interior fixtures, personal property, appliances, and the dwelling structure inside the converted cab or sleeper.",
    icon: "BedDouble",
  },
  {
    slug: "scheduled-equipment",
    title: "Scheduled Equipment Coverage",
    description:
      "Blanket or itemized coverage for high-value equipment transported with your hauler — race cars, motorcycles, ATVs, toolboxes, generators, and specialty equipment worth listing individually on your policy.",
    icon: "ClipboardList",
  },
  {
    slug: "custom-conversion-coverage",
    title: "Custom Conversion Coverage",
    description:
      "Specialty coverage for the conversion work that makes your toter home unique — custom cabinetry, premium fixtures, electronics systems, exterior paint and graphics, and the craftsmanship value that standard vehicle policies ignore.",
    icon: "Wrench",
  },
  {
    slug: "liability-coverage",
    title: "Liability Coverage",
    description:
      "Commercial and residential liability for toter home owners — protecting against third-party bodily injury and property damage at racetracks, show grounds, campgrounds, and wherever your toter is parked or in transit.",
    icon: "ShieldCheck",
  },
  {
    slug: "physical-damage",
    title: "Physical Damage",
    description:
      "Comprehensive and collision coverage for your tractor and trailer at agreed or stated value — insuring the vehicle, conversion, and attached equipment against accidents, theft, fire, flood, and weather events.",
    icon: "Car",
  },
  {
    slug: "inland-marine",
    title: "Inland Marine Coverage",
    description:
      "Covers high-value movable property in transit — race cars, specialty equipment, and competition gear hauled on your transporter. Broader than cargo and designed for the unique property risks of competition teams.",
    icon: "Package",
  },
] as const;

export const LOCATIONS = [
  {
    slug: "north-carolina",
    name: "North Carolina",
    state: "NC",
    region: "Charlotte · Mooresville · Concord",
    metaTitle: "Toter Home Insurance North Carolina | NC Race Hauler Coverage",
    metaDescription: "Toter home and race hauler insurance in North Carolina — combined auto and dwelling, race team hauler, scheduled equipment for NC motorsport teams and toter owners.",
    h1: "Toter Home Insurance in North Carolina",
    intro: "NASCAR country. The Charlotte metro — Mooresville, Concord, Kannapolis — is home to more motorsport teams and toter homes per square mile than anywhere in the country. We write combined auto/dwelling, race hauler, and living quarters programs for North Carolina toter home owners and competition teams.",
  },
  {
    slug: "indiana",
    name: "Indiana",
    state: "IN",
    region: "Indianapolis · Speedway · Brownsburg",
    metaTitle: "Toter Home Insurance Indiana | IN Race Hauler Programs",
    metaDescription: "Indiana toter home and race hauler insurance — IndyCar, NHRA, and dirt track team coverage. Combined auto and dwelling, living quarters rider for IN motorsport owners.",
    h1: "Toter Home Insurance in Indiana",
    intro: "Indianapolis is the epicenter of open-wheel racing and home to hundreds of motorsport teams from IndyCar to NHRA. Indiana toter home owners and race teams need coverage that understands competition environments — from IMS infield to rural sprint car tracks. We write specialty programs for Indiana's motorsport community.",
  },
  {
    slug: "florida",
    name: "Florida",
    state: "FL",
    region: "Daytona · Sebring · Homestead",
    metaTitle: "Toter Home Insurance Florida | FL Race Team Hauler Coverage",
    metaDescription: "Florida toter home and race hauler insurance — Daytona, Sebring, and Homestead circuit coverage. Combined auto/dwelling and race team programs for FL motorsport owners.",
    h1: "Toter Home Insurance in Florida",
    intro: "Florida hosts year-round motorsport — Daytona 500, Sebring 12 Hours, NASCAR at Homestead. Florida-based race teams and toter home owners who follow the circuit need coverage that travels with them. We write programs that cover your toter and hauler across every track on the schedule.",
  },
  {
    slug: "texas",
    name: "Texas",
    state: "TX",
    region: "Fort Worth · Austin · Houston",
    metaTitle: "Toter Home Insurance Texas | TX Toter and Race Hauler Coverage",
    metaDescription: "Texas toter home insurance — combined auto and dwelling, race team hauler, and living quarters programs for TX toter owners and motorsport teams.",
    h1: "Toter Home Insurance in Texas",
    intro: "Texas motorsport ranges from dirt track racing to F1 at the Circuit of the Americas. Texas toter home owners include weekend race enthusiasts and full-time motorsport teams. We write combined auto/dwelling and race hauler programs for Texas-based toter owners across all competition disciplines.",
  },
  {
    slug: "ohio",
    name: "Ohio",
    state: "OH",
    region: "Columbus · Eldora · Mid-Ohio",
    metaTitle: "Toter Home Insurance Ohio | OH Race Hauler Programs",
    metaDescription: "Ohio toter home and race hauler insurance — sprint car, dirt track, and road course team coverage. Combined auto/dwelling programs for OH motorsport owners.",
    h1: "Toter Home Insurance in Ohio",
    intro: "Ohio's dense network of dirt tracks, the legendary Eldora Speedway, and Mid-Ohio Sports Car Course make it a motorsport hub in the Midwest. Ohio toter home owners and race teams need coverage that handles both the competition environment and the living quarters they call home between events.",
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    state: "PA",
    region: "Pocono · Reading · Pittsburgh",
    metaTitle: "Toter Home Insurance Pennsylvania | PA Race Hauler Coverage",
    metaDescription: "Pennsylvania toter home and race hauler insurance — Pocono and dirt track team coverage. Combined auto/dwelling and living quarters programs for PA motorsport owners.",
    h1: "Toter Home Insurance in Pennsylvania",
    intro: "Pennsylvania's motorsport calendar includes Pocono Raceway, the Tuscarora 50, and a rich dirt track circuit. Pennsylvania-based race teams and toter home owners travel the circuit in homes on wheels that need specialty combined auto and dwelling coverage.",
  },
  {
    slug: "california",
    name: "California",
    state: "CA",
    region: "Los Angeles · Sonoma · Fontana",
    metaTitle: "Toter Home Insurance California | CA Race Hauler Programs",
    metaDescription: "California toter home and race hauler insurance — Sonoma, Fontana, and circuit racing coverage. Combined auto/dwelling specialty programs for CA motorsport owners.",
    h1: "Toter Home Insurance in California",
    intro: "California's motorsport scene spans NASCAR at Fontana, endurance racing at Sonoma, and a vibrant grassroots racing circuit. California toter home owners need specialty programs that cover both the commercial vehicle aspect and the living quarters — through carriers who understand California's regulatory environment.",
  },
  {
    slug: "georgia",
    name: "Georgia",
    state: "GA",
    region: "Atlanta · Talladega area · Savannah",
    metaTitle: "Toter Home Insurance Georgia | GA Race Hauler Coverage",
    metaDescription: "Georgia toter home and race hauler insurance — Atlanta Motor Speedway area and circuit racing coverage. Combined auto/dwelling programs for GA motorsport owners.",
    h1: "Toter Home Insurance in Georgia",
    intro: "Atlanta Motor Speedway and the surrounding motorsport community in Georgia include NASCAR teams, dirt track racers, and road course enthusiasts. Georgia toter home owners and race teams need combined auto/dwelling programs that travel the southeastern racing circuit and back.",
  },
] as const;

export const CREDENTIALS = [
  { label: "Licensed in all 50 states", icon: "MapPin" },
  { label: "Founded 2005 — 20+ years", icon: "CalendarCheck" },
  { label: "Toter home specialists", icon: "Home" },
  { label: "15-minute quote turnaround", icon: "Timer" },
  { label: "2-hour claims response", icon: "Zap" },
  { label: "A.M. Best A+ carrier partners", icon: "Award" },
] as const;

export const SOCIAL = {
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",
} as const;

export const STATS = [
  { value: 300, suffix: "+", label: "Toter homes and race haulers insured", prefix: "" },
  { value: 20, suffix: "+", label: "Years insuring specialty vehicles", prefix: "" },
  { value: 15, suffix: " min", label: "Average quote turnaround", prefix: "" },
  { value: 50, suffix: "", label: "States licensed & writing", prefix: "" },
] as const;

export const TESTIMONIALS = [
  {
    quote: "My toter is a converted Peterbilt sleeper with a full living quarters build — kitchen, bath, bedroom, the works. Every standard insurer quoted it as a commercial truck and ignored the dwelling entirely. Toter Home Insurance built a combined program that actually covers both. First time I've felt properly insured.",
    name: "Randy V.",
    role: "Toter Home Owner",
    location: "North Carolina",
  },
  {
    quote: "We haul two sprint cars to 60+ events a year. The hauler is worth $350,000 and the cars and equipment are another $200,000. Standard cargo policies had sub-limits that would've left us exposed. Inland marine and scheduled equipment through CCA gave us the right limits for what we actually haul.",
    name: "Kim D.",
    role: "Sprint Car Team Owner",
    location: "Indiana",
  },
  {
    quote: "Parked at Daytona infield and somebody backed into my toter. Three insurers argued about whether the damage was auto or dwelling — my combined policy paid without a fight. One call, one adjuster, one check. That's the difference.",
    name: "Bruce T.",
    role: "NASCAR Enthusiast",
    location: "Florida",
  },
] as const;
