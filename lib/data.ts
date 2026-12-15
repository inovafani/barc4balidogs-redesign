const U = "https://barc4balidogs.org/wp-content/uploads/2026/";

export const LOGO = U + "02/NEW-LOGO-1.png";

export const HERO = [
  U + "05/WhatsApp-Image-2024-12-05-at-10.01.06_89d97964-scaled-1.jpg",
  U + "05/WhatsApp-Image-2024-12-02-at-08.08.40_e7edbf70-1-scaled-1.jpg",
  U + "05/WhatsApp-Image-2024-12-02-at-08.06.02_5838f631-scaled-1.jpg",
];

export const STATS = [
  { value: 2500, label: "Dogs rescued" },
  { value: 8000, label: "Dogs sterilised" },
  { value: 20, label: "Years of service" },
  { value: 500, label: "Volunteers" },
];

export const REALITY = [
  { title: "Rescue operations", text: "24/7 emergency rescue for injured, sick and abandoned street dogs across Bali.", icon: U + "03/security.png", tone: "pink" },
  { title: "Veterinary care", text: "Full medical treatment, surgery and rehabilitation to restore dogs to health.", icon: U + "03/stetoscop.png", tone: "mint" },
  { title: "Sterilisation programs", text: "Humane population control to reduce suffering and prevent more homeless puppies.", icon: U + "03/scissors.png", tone: "butter" },
  { title: "Sanctuary protection", text: "A safe, loving sanctuary home for dogs who cannot be returned to the streets.", icon: U + "03/home.png", tone: "green" },
] as const;

export const STORY = {
  before: U + "03/rescue-before-CghARlM8.jpg",
  after: U + "03/rescue-after-DYFdFunl.jpg",
};

export const TIERS = [
  { amt: 10, title: "Feed a dog", desc: "Nutritious meals for one rescue dog for an entire month.", icon: U + "03/meat.png" },
  { amt: 25, title: "Vaccinate & protect", desc: "Vaccinations, deworming and parasite prevention for one dog.", icon: U + "03/syringe.png" },
  { amt: 50, title: "Sterilise & save", desc: "One sterilisation surgery, preventing hundreds of future strays.", icon: U + "03/scissors-1.png" },
  { amt: 100, title: "Rescue a life", desc: "Emergency rescue, surgery and initial rehab for an injured dog.", icon: U + "03/ambulance.png" },
];

export type Dog = { slug: string; name: string; note: string; img: string; facts?: string[] };
// Roster from barc4balidogs.org/dogs (deduped). Facts only where the original site states them.
export const DOGS: Dog[] = (
  [
    ["Bee", "07/Bee.jpg", "Our girl Bee", ["Girl"]],
    ["Ray Ray", "07/rayray-1024x768.jpg", "Meet Ray Ray"],
    ["Lucky", "07/lucky.jpg", "Lucky! Our lucky boy!", ["Boy"]],
    ["Daisy", "07/DaisyMarch-918x1024.jpeg", "Our playful girl Daisy", ["Girl"]],
    ["Malika", "07/Malika-768x1024.jpeg", "Gorgeous and friendly Malika"],
    ["Rocco", "07/rocco-768x1024.jpeg", "Our sweet Rocco"],
    ["Amelia", "07/Amelia.jpg", "Beautiful Amelia"],
    ["Charlie", "07/Charlie.jpg", "Our life-loving Charlie"],
    ["Sylvie", "07/Sylvie.jpg", "Our young Sylvie"],
    ["Semmy", "07/Semmy-1024x576.jpg", "Meet Semmy!"],
    ["Poppy", "07/poppy-461x1024.jpg", "Our ol' girl Poppy, full of life and character!", ["Girl", "Senior"]],
    ["Donna", "07/Donna-768x1024.jpeg", "Beautiful Donna"],
    ["Snoopy", "07/Snoopy-768x1024.jpeg", "Our lil fighter Snoopy"],
    ["Hope", "07/hope.jpeg", "Our gorgeous girl Hope", ["Girl"]],
    ["Shanti", "07/shanti.jpeg", "Playful Shanti"],
    ["Patton", "07/patton-1024x1024.jpg", "Our gentle boy Patton", ["Boy"]],
    ["Pate", "07/pate-1024x1024.jpg", "A gorgeous girl with a great loving nature", ["Girl"]],
    ["Macan", "07/macan-1024x1024.jpg", "Our playful Macan!"],
    ["Kinta", "07/kinta-1024x1024.jpg", "Cheeky and playful Kinta!"],
    ["Leo", "07/leo-1024x1024.jpg", "Our sweet Leo"],
    ["Senang", "07/senang-768x1024.jpg", "Our girl Senang!", ["Girl"]],
    ["Shadow", "07/shadow-768x1024.jpg", "Our chilled boy Shadow", ["Boy"]],
    ["Luna", "07/Luna-768x1024.jpg", "Adventurous Luna"],
    ["Putih", "07/putih-1024x768.jpg", "Loves to explore, and then cuddle!"],
    ["Magda", "07/magda-1024x1024.jpg", "Sweet lil Mags!"],
    ["Jacky", "05/jacky9monthsmaledumped-768x1024.jpg", "Our boy Jacky", ["9 months", "Boy"]],
    ["Isla", "05/Isla2yearsfemaledumed-768x1024.jpg", "Our sweet and playful Isla", ["2 years", "Girl"]],
    ["Lola", "07/lola-768x1024.jpg", "Sweet eyes Lola", ["8 years", "Girl"]],
    ["Chika", "05/Chika1yearsfemaledumped-768x1024.jpg", "Meet our chiquitita Chika", ["1 year", "Girl"]],
    ["Cheeky", "07/cheeky-768x1024.jpg", "Our lil cheeky girl… Cheeky!", ["Girl"]],
    ["Endi", "05/Endi10yearsfemaledumped-768x1024.jpg", "Our kind and sweet soul Endi", ["10 years", "Girl"]],
    ["Amora", "02/Amora9monthsfemale-768x1024.jpg", "Just look at those eyes!", ["9 months", "Girl"]],
    ["Pisang", "07/Pisang.jpg", "Waiting to meet you"],
    ["Lizzy", "07/lizzy.jpg", "Waiting to meet you"],
    ["Levi", "07/levi.jpg", "Waiting to meet you"],
    ["Leila", "07/leila.jpg", "Waiting to meet you"],
    ["Molly", "07/molly.jpg", "Waiting to meet you"],
    ["Blacky", "07/blacky.jpg", "Waiting to meet you"],
    ["Rainy", "03/Rainy-461x1024.jpg", "Gentle soul"],
    ["Mira", "03/Mira-e1773368747842-705x1024.jpg", "Curious & bright"],
    ["Foxy", "03/Foxy-461x1024.jpg", "Ready for a home"],
    ["Uled", "03/Uled-1024x1024.jpg", "Loyal companion"],
  ] as [string, string, string, string[]?][]
).map(([name, f, note, facts]) => ({ slug: name.toLowerCase().replace(/\s+/g, "-"), name, note, img: U + f, facts }));

export const MODES = {
  Adopt: { text: "Tell us a little about you and our adoption team will set up a meet-and-greet.", cta: "Start adoption", thanks: "Our adoption team will email you within 48 hours to arrange a meet-and-greet." },
  Sponsor: { text: "Sponsor monthly and receive photo updates as they thrive at the sanctuary.", cta: "Sponsor monthly", thanks: "We'll send your sponsorship link and the first photo update." },
  Visit: { text: "Come say hello at the sanctuary in Bali. We'll confirm a time.", cta: "Book a visit", thanks: "We'll email you to confirm a visiting time." },
};
export type Mode = keyof typeof MODES;

export const ABOUT = {
  main: U + "03/volunteer-Dn_Wf2DS.jpg",
  inset: U + "03/barc-volunteer.jpg",
};

export const TRANSFORMS = (
  [
    ["Winston", "Winston-New"], ["Cassie", "cassie-new"], ["Alice", "Alice-New"], ["King", "KingvNew"], ["Anzac", "Anzac-New"],
    ["Blackstone", "Blackstone-New"], ["Devon", "devon-new"], ["Crusty", "crusty-new"], ["Bobby", "Bobby-new"], ["Bistix", "Bistix-New"],
    ["Bandi", "Bandi-New"], ["David", "David-New"], ["Petey", "Petey"], ["Gigi", "Gigi"], ["Frankie", "Frankie-New"],
  ] as const
).map(([name, f]) => ({ name, src: U + "03/" + f + "-300x300-1.jpg" }));

export const VOICES = [
  { quote: "Volunteering at BARC changed my life. Seeing these dogs go from suffering to joy is the most rewarding experience.", name: "Sarah M.", role: "Volunteer, Australia", initials: "SM", tone: "white", avatar: "pink" },
  { quote: "I sponsored a dog named Dewi, and the updates I receive warm my heart every month. BARC does incredible work.", name: "James L.", role: "Monthly donor, UK", initials: "JL", tone: "yellow", avatar: "white" },
  { quote: "We adopted our beautiful Bali dog through BARC. She's the best thing that ever happened to our family.", name: "Yuki T.", role: "Adopter, Japan", initials: "YT", tone: "white", avatar: "mint" },
] as const;

export const HELP = {
  donate: U + "03/heart-1.png",
  adopt: U + "03/dog.png",
  sponsor: U + "03/home.png",
  volunteer: U + "03/user-2.png",
};

export const TEAM = [
  { name: "Linda Buller", role: "Founder & rescue leader", src: U + "03/barc-bali-dog-refuge-bali-dog-and-adoption-centre-Patria-Jannides-Photography-linda-buller-e1670152938772.jpg" },
  { name: "Murja", role: "Team leader", src: U + "03/murja-e1657859170780-300x300-2.jpg" },
  { name: "Dessy", role: "Coordinator", src: U + "03/dessy-sq0000.jpg" },
  { name: "Dwi", role: "Staff", src: U + "05/WhatsApp-Image-2025-05-26-at-12.37.11_f6cd63b1.jpg" },
  { name: "Ketut", role: "Staff", src: U + "05/ketut-sq0000.jpg" },
  { name: "Desak", role: "Staff", src: U + "05/desak-sq0000.jpg" },
  { name: "Hendra", role: "Staff", src: U + "05/hendra-sq0000.jpg" },
  { name: "Pari Ada", role: "Staff", src: U + "05/WYN-PARI-ADA-crop.jpg" },
];

export const VOLUNTEER_IMG = U + "03/Rainy-461x1024.jpg";
export const CTA_IMGS = [
  { name: "Luna", img: U + "03/Luna-e1773368766536-818x1024.jpg" },
  { name: "Mira", img: U + "03/Mira-e1773368747842-705x1024.jpg" },
];

// Same two photos as the original contact page header slideshow.
export const CONTACT_SLIDES = [U + "05/WYN-PARI-ADA-crop.jpg", HERO[2]];

export const CONTACT = {
  phone: "+61 458 498 097",
  whatsapp: "https://wa.me/61458498097",
  email: "balidogrefuge@gmail.com",
  address: "Serenity House, Jalan Sandat No. 24, Ubud, Bali 80571",
  map: "https://www.google.com/maps/search/?api=1&query=Jalan+Sandat+No.+24+Ubud+Bali",
};

// From barc4balidogs.org/about
export const ABOUT_STATS = [
  { value: 2500, label: "Dogs saved", icon: "rating" },
  { value: 270, label: "Yearly volunteers", icon: "teamwork" },
  { value: 3150, label: "Yearly vet donations", icon: "donation" },
  { value: 8700, label: "Product donations", icon: "volunteering" },
] as const;
export const VIDEO = "https://www.youtube.com/embed/dyoCoF9tO7o?autoplay=1";

// ---- Ways to help + Volunteer (copy from barc4balidogs.org/ways-to-help and /become-a-volunteer) ----
export const IMG = {
  generalItems: U + "05/barc-bali-dog-refuge-bali-dog-and-adoption-centre-Patria-Jannides-Photography-general-items-500x280-1.jpg",
  heroDog: U + "03/hero-dog-QHyB-rEx.jpg",
  guests: U + "05/barc-guests2.jpg",
  petey: U + "03/Petey-300x300-1.jpg",
  endi: U + "02/Endi10yearsfemaledumped-768x1024.jpg",
  volunteer: U + "03/barc-volunteer.jpg",
  volunteerTall: U + "03/volunteer-Dn_Wf2DS-768x1024.jpg",
};

export const HELP_STATS = [
  { value: 2500, label: "Dogs helped", icon: "rating" },
  { value: 270, label: "Volunteers", icon: "teamwork" },
  { value: 3150, label: "Donations", icon: "donation" },
  { value: 780, label: "Donors", icon: "volunteering" },
] as const;

export type HelpPath = { key: string; ask: string; title: string; text: string; img: string; cta: { label: string; href?: string; sponsor?: true } };
export const HELP_PATHS: HelpPath[] = [
  { key: "foster", ask: "I'm in Bali for a little while", title: "Short or long-term foster", img: HERO[2],
    text: "You can foster and help a dog, even if you're just here for a week or two. Opening your home gives a dog safety, comfort and companionship while they wait for their forever family.",
    cta: { label: "Ask about fostering", href: CONTACT.whatsapp } },
  { key: "furever", ask: "I want a best friend for life", title: "Become a Furever Friend", img: U + "07/lucky.jpg",
    text: "Ready to expand your lifestyle to provide daily care, love and attention to a furever friend? Adoption gives a rescued dog a second chance at a happy, loving life.",
    cta: { label: "Meet the dogs", href: "/dogs" } },
  { key: "virtual", ask: "I live far away", title: "Virtual adoption", img: HERO[0],
    text: "Really want to give a dog a home, but can't adopt right now? Virtual adoption lets you support a rescue dog's care, food, shelter and medical needs from anywhere in the world.",
    cta: { label: "Adopt virtually", sponsor: true } },
  { key: "shop", ask: "I love a good souvenir", title: "Shop the Charity Store", img: IMG.generalItems,
    text: "Buy BARC products and souvenirs through the BARC Charity Store. Proceeds help fund ongoing rescue and rehabilitation.",
    cta: { label: "Ask about the store", href: CONTACT.whatsapp } },
];

export const DONATION_TYPES = [
  { title: "Money donations", tone: "pink", items: ["PayPal", "Bank transfer", "Fundraising"] },
  { title: "Item donations", tone: "butter", items: ["Dry food", "Toys", "Shelter", "Food", "Medicine"] },
  { title: "General items", tone: "mint", items: ["Shelter", "Food", "Medicine"] },
] as const;

export const VOLUNTEER_ROLES = [
  { role: "Remote Volunteer Work", blurb: "Help with campaigns from wherever you are", icon: U + "03/user-2.png" },
  { role: "Onsite Volunteer", blurb: "Walk, feed and socialise the dogs", icon: U + "03/dog.png" },
  { role: "Volunteer Veterinary", blurb: "Lend your medical skills", icon: U + "03/stetoscop.png" },
  { role: "Onsite Grounds Keeping", blurb: "Keep the sanctuary safe and tidy", icon: U + "03/home.png" },
  { role: "Onsite Farming", blurb: "Help out on the sanctuary land", icon: U + "03/meat.png" },
];

// ---- Gallery (from barc4balidogs.org/gallery) ----
// Same 9 photos, same order as the original gallery page.
const g = (f: string) => ({ src: U + f + "-600x680.jpg", full: U + f + ".jpg", name: "Our fur family" });
export const GALLERY = [
  g("05/unnamed-1"),
  g("05/SIN_7597-scaled-1"),
  { src: U + "03/Lola8yearsfemaledumped-768x1024-1.jpg", name: "Our fur family" },
  g("05/Endi10yearsfemaledumped"),
  g("05/Chika1yearsfemaledumped"),
  g("05/WhatsApp-Image-2024-12-01-at-13.55.35_e89926e5"),
  g("05/jacky9monthsmaledumped"),
  g("05/Isla2yearsfemaledumed"),
  g("05/WhatsApp-Image-2024-12-02-at-08.06.02_5838f631-scaled-1"),
];
export const GALLERY_INSPIRE = { main: U + "05/barc-guest4.jpg", inset: U + "03/barc-volunteer.jpg", video: "https://www.youtube.com/embed/QmfVLaBan5I?autoplay=1" };

// ---- Campaigns (copy from barc4balidogs.org/campaigns) ----
export const CAMPAIGN_SLIDES = [U + "05/WYN-PARI-ADA-crop.jpg", U + "05/hendra-sq0000.jpg"];
export const usd = (n: number) => "$" + n.toLocaleString("en-US");
export const pct = (raised: number, goal: number) => Math.min(100, Math.round((raised / goal) * 100));
export type Campaign = {
  id: string; slug: string; title: string; img: string; raised: number; goal: number; donations: number;
  tagline?: string; heading: string; intro?: string; slides: string[];
  about: (string | string[])[]; signoff?: [string, string];
  side: string[]; details: { img: string; text: string[]; checks: string[] };
  giveTitle?: string;
  faq?: { imgs: [string, string]; title: string; items: { q: string; a: string }[] };
  gallery?: string[];
};
export const CAMPAIGNS: Campaign[] = [
  {
    id: "renovations", slug: "raise-funds-for-sanctuary-renovations-and-restorations",
    title: "Raise Funds for The Sanctuary Renovations & Restorations", img: U + "05/renovation2-1024x1024-1-560x370.jpg", raised: 0, goal: 44000, donations: 0,
    heading: "Raise Funds for Sanctuary Renovations and Restorations",
    intro: "Thanks to the incredible support of friends and donors, we were able to start with the renovation in our sanctuary.",
    slides: [U + "05/renovation2-1024x1024-1.jpg", U + "05/renovation1-1024x1024-1.jpg"],
    about: [
      "We have already rebuilt two more houses for our rescues that previously had fallen apart because of harsh rain and flooding that we are experiencing throughout this whole year.",
      "There is still a lot more renovation work to accomplish to improve the sanctuary to better serve our close to 170 dogs. Many more roofs, floorings and drainage systems need to be fixed and we continue to need help.",
      "If you feel called to support especially now in the time of giving, please could you donate to help us with these additional but necessary expenses. We would really appreciate it so much.",
      "With gratitude, thank you so much",
    ],
    signoff: ["With Love From Linda", "Founder"],
    side: [U + "05/Screenshot-2022-11-28-171628.png", U + "05/jacky9monthsmaledumped.jpg"],
    details: {
      img: U + "05/barc-bali-dog-refuge-bali-dog-and-adoption-centre-Patria-Jannides-Photography-linda-buller-e1670152938772-1.jpg",
      text: ["For more details reach out, we can share our plans"],
      checks: ["Restore the buildings", "Repair the Road from the main street all throughout the property", "Plant vegetables that can help feed the dogs", "Improve the Volunteer Quarters"],
    },
    giveTitle: "Support by Raising Valuable Donations",
    gallery: [U + "05/renovation1-1024x1024-1.jpg", U + "05/renovation2-1024x1024-1.jpg"],
  },
  {
    id: "sterilisation", slug: "help-end-the-cycle-of-suffering-through-sterilisation",
    title: "Help End the Cycle of Suffering Through Sterilisation", img: U + "06/Sterilisation-4-560x370.jpg", raised: 0, goal: 25000, donations: 0,
    tagline: "Give Today", heading: "Help End the Cycle of Suffering Through Sterilisation",
    slides: [U + "06/Sterilisation-5.jpg", U + "06/Sterilisation-4.jpg"],
    about: [
      "Every day across Bali, countless puppies are born into a world where there are simply not enough homes, food, medical care, or resources to support them. Many are abandoned, left to fend for themselves on the streets, vulnerable to disease, injury, starvation, and neglect.",
      "Sterilisation is the single most effective and humane solution to reducing animal suffering in the long term.",
      "Thanks to the generosity of our supporters, our mobile street sterilisation team recently travelled to the rural community of Mengwi, where we provided vital veterinary care to dogs that would otherwise have had no access to treatment.",
      "Among them was Rudi, a street dog we had previously treated for severe mange and continue to monitor and care for. Alongside Rudi, we sterilised four female dogs belonging to families with very limited financial means, as well as rescued stray dogs that had found refuge with compassionate local residents.",
      "One of these dogs was Pony, who not only underwent sterilisation but also received her first chemotherapy treatment for Transmissible Venereal Tumour (TVT), a painful and contagious cancer affecting many street dogs throughout Bali.",
      "Every sterilisation prevents future generations of unwanted puppies from being born into hardship. It reduces the number of dogs abandoned on the streets, lowers the spread of disease, decreases pressure on overcrowded rescue organisations, and improves the overall health and welfare of both owned and stray dogs.",
      "The benefits extend far beyond the individual animals we help:",
      ["Fewer unwanted litters and abandoned puppies", "Reduced suffering, starvation, and preventable deaths", "Improved community and public health", "Lower strain on local shelters, rescuers, and veterinary services", "Healthier, longer lives for dogs", "Sustainable population management through humane methods"],
      "Sterilisation is not just a medical procedure—it is an investment in a kinder future for Bali\u2019s animals.",
      "While rescue efforts save lives today, sterilisation prevents suffering tomorrow.",
      "There is still so much work to be done. Thousands of dogs remain unsterilised and at risk of contributing to the ongoing cycle of overpopulation and suffering. With your support, we can continue reaching remote communities, helping families who cannot afford veterinary care, and ensuring more dogs receive the treatment they deserve.",
      "Your donation will directly fund:",
      ["Mobile sterilisation clinics", "Veterinary supplies and medications", "Transportation to remote villages", "Cancer treatments and follow-up care where needed", "Community education and responsible pet ownership programs"],
      "Together, we can create lasting change.",
      "Please donate today and help us prevent suffering before it begins. Every dog sterilised is one step closer to a future where fewer animals are abandoned, neglected, or left to struggle for survival.",
    ],
    signoff: ["A humane solution. A healthier community.", "A better future for Bali\u2019s dogs."],
    side: [U + "06/Sterilisation-4.jpg"],
    details: {
      img: U + "06/Sterilisation-2.jpg",
      text: [
        "Every day across Bali, countless puppies are born into a world where there are simply not enough homes, food, medical care, or resources to support them. Many are abandoned, left to fend for themselves on the streets, vulnerable to disease, injury, starvation and neglect.",
        "Sterilisation is the single most effective and humane solution to reducing animal suffering in the long term.",
        "Here are the benefits:",
      ],
      checks: ["Fewer unwanted litters and abandoned puppies", "Improved community and public health", "Lower strain on local shelters, rescuers, and veterinary services", "Healthier, longer lives for dogs", "Sustainable population management through humane methods"],
    },
    faq: {
      imgs: [U + "06/Sterilisation-3.jpg", U + "06/Sterilisation-4.jpg"],
      title: "Find out why this is so important and how your donations help change lives!",
      items: [
        { q: "Why is sterilisation so important?", a: "Sterilisation is the most effective and humane way to reduce the number of unwanted puppies being born into difficult conditions. It helps prevent abandonment, reduces suffering, lowers the spread of disease, and improves the overall health and welfare of both owned and stray dogs. Every dog sterilised helps break the cycle of overpopulation and suffering in Bali." },
        { q: "How will my donation be used?", a: "Your donation directly supports our sterilisation program, including veterinary procedures, medications, mobile clinic operations, transportation to remote communities, and follow-up care. In some cases, donations also help fund additional medical treatment for vulnerable dogs requiring urgent care alongside their sterilisation." },
        { q: "Is sterilisation safe and humane for dogs?", a: "Yes. Sterilisation is a routine veterinary procedure performed by qualified professionals under proper medical supervision. It not only prevents unwanted litters but can also provide significant health benefits, including reducing the risk of certain diseases and improving the long-term wellbeing of dogs. It is widely recognised by animal welfare organisations worldwide as the most humane method of population control." },
      ],
    },
  },
];
export const CAMPAIGN_TOTAL = { raised: 0, goal: 38000 };
export const CAMPAIGN_IMG = {
  bequest: U + "05/barc-bali-dog-refuge-bali-dog-and-adoption-centre-Patria-Jannides-Photography-bequest-500x280-1.jpg",
  cassie: U + "03/cassie-new-300x300-1.jpg",
  reno1: U + "05/renovation1-1024x1024-1.jpg",
  reno2: U + "05/renovation2-1024x1024-1.jpg",
  volunteers: U + "05/barc-volunteers1.jpg",
  blackstone: U + "03/Blackstone-New-300x300-1.jpg",
};
export const TRUST = [
  { tab: "Dedicated team", title: "Dedicated team", icon: "rating", img: U + "05/WhatsApp-Image-2024-12-02-at-08.06.02_5838f631-scaled-1.jpg",
    text: "A dedicated team made up of paid employees and volunteers", checks: ["Caring Staff", "Qualified in the industry", "Dedicated"] },
  { tab: "Medical support", title: "Medical support", icon: "call", img: U + "02/barc-bali-dog-refuge-bali-dog-and-adoption-centre-Patria-Jannides-Photography-pjp-c-steriliztion-500x280-1.jpg",
    text: "Qualified staff who put the pups first. Doing the right thing with what tools & medicine is available.", checks: ["Many years of experience", "Heart-centered approach", "Making life-saving decisions"] },
  { tab: "Healthy Food", title: "Healthy Food", icon: "healthyFood", img: U + "05/barc-dogs.jpg",
    text: "We are starting to prepare the property to plant our own vegetables so we can cook and prepare our own dog food onsite.", checks: ["100% Satisfaction Guarantee", "Accurate Testing Processes", "Award Winning Company"] },
  { tab: "Funds for the Purpose", title: "Proper Use of Funds", icon: "teamwork", img: U + "06/Sterilisation-5.jpg",
    text: "It is a long established fact that we use the funds for the purpose it is collected.", checks: ["Accurate Recording", "100% Clear use of funds", "Self Funded any gaps"] },
] as const;
