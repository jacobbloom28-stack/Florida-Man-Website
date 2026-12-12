export const RUBRIC = [
  {
    category: "Absurdity",
    points: 25,
    weight: "25%",
    color: "#FF6B35",
    measures: "How ridiculous or irrational the situation is",
  },
  {
    category: "Humor",
    points: 25,
    weight: "25%",
    color: "#FFC93C",
    measures: "How genuinely funny the incident is",
  },
  {
    category: "Florida Factor",
    points: 20,
    weight: "20%",
    color: "#00B8A9",
    measures: "How uniquely Florida the story feels",
  },
  {
    category: "Unexpectedness",
    points: 15,
    weight: "15%",
    color: "#2563EB",
    measures: "How surprising or bizarre the incident or outcome is",
  },
  {
    category: "Headline Quality",
    points: 10,
    weight: "10%",
    color: "#FF3E7F",
    measures: "How strong and entertaining the headline is",
  },
  {
    category: "Source Quality",
    points: 5,
    weight: "5%",
    color: "#0F9B6E",
    measures: "How well documented and reliable the source is",
  },
] as const;

export type Rubric = {
  absurdity: number;
  humor: number;
  floridaFactor: number;
  unexpectedness: number;
  headlineQuality: number;
  sourceQuality: number;
};

export type Story = {
  id: string;
  date: string;
  year: string;
  month: string;
  day: string;
  city: string;
  // Always the literal sum of `rubric`'s six category scores (0-100).
  score: number;
  rubric: Rubric;
  title: string;
  description: string;
  fullStory: string;
  source: string;
  sourceUrl: string;
  // Set only for stories involving real injury, animal harm, or a serious
  // crime with no comedic angle — shown as a visible warning on the story
  // page rather than silently blending into the "funny" archive.
  contentNote?: string;
  // A real photo tied to the incident (booking photo where available,
  // otherwise a news photo), pulled from the original source article and
  // stored under /public/photos. Omitted when no confident, rights-clear
  // photo could be found — those stories fall back to the illustrated card.
  photo?: {
    src: string;
    // Who took/released it — shown as a small credit line under the image,
    // linked back to sourceUrl.
    credit: string;
  };
};

const RUBRIC_KEY_BY_CATEGORY: Record<string, keyof Rubric> = {
  Absurdity: "absurdity",
  Humor: "humor",
  "Florida Factor": "floridaFactor",
  Unexpectedness: "unexpectedness",
  "Headline Quality": "headlineQuality",
  "Source Quality": "sourceQuality",
};

// The rubric bar chart on the story page reads straight from the story's
// own authored numbers — no derivation, no guessing, so the displayed
// total is always exactly what these bars add up to.
export function getCategoryBreakdown(story: Story): Record<string, number> {
  return Object.fromEntries(
    Object.entries(RUBRIC_KEY_BY_CATEGORY).map(([category, key]) => [
      category,
      story.rubric[key],
    ])
  );
}
export const stories: Story[] = [

    {
      id: "flock-camera-decoy",
      date: "August 20, 2026",
      year: "2026",
      month: "August",
      day: "20",
      city: "Oviedo",
      score: 86,
      rubric: { absurdity: 22, humor: 21, floridaFactor: 17, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Smashes Fake Police Camera, Only to Discover It Was a Decoy",
      description:
        "A Florida man allegedly tried to destroy a police surveillance camera, only to discover it was a 3D-printed decoy.",
      fullStory:
        "Shortly before 1 a.m. on August 20, police say a man approached a Flock license-plate camera in Oviedo wearing dark clothing, gloves, and a face covering, then used pruning shears to cut it from its pole and smash it. The camera was actually a 3D-printed replica installed by Oviedo police as bait after several real Flock cameras had been stolen.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/man-arrested-oviedo-smashing-fake-police-flock-camera/DGVJZWV5QNAVDDLGAIFBPUXNGY/",
      photo: { src: "/photos/flock-camera-decoy.jpg", credit: "WFTV" },
    },
    {
      id: "taco-bell-roof",
      date: "August 25, 2026",
      year: "2026",
      month: "August",
      day: "25",
      city: "Hialeah",
      score: 77,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 14, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Smashes Taco Bell Ordering Kiosks, Then Flees to a Roof",
      description:
        "Florida Man allegedly destroys Taco Bell ordering equipment before fleeing to a roof.",
      fullStory:
        "A Hialeah man allegedly smashed two Taco Bell ordering kiosks and a television menu before fleeing onto a nearby roof. He later surrendered with the help of first responders.",
      source: "Local 10",
      sourceUrl:
        "https://www.local10.com/news/local/2026/08/26/man-accused-of-smashing-taco-bell-kiosks-tv-menu-in-hialeah/",
      photo: { src: "/photos/taco-bell-roof.jpg", credit: "Local 10" },
    },
    {
      id: "alex-boom-bomb-threat",
      date: "August 19, 2026",
      year: "2026",
      month: "August",
      day: "19",
      city: "Hialeah",
      score: 76,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 13, unexpectedness: 12, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Calls in Bomb Threat Using Phone Registered as 'Alex Boom'",
      description:
        "Florida Man allegedly makes a bomb threat using a phone registered under the name Alex Boom.",
      fullStory:
        "Authorities say a Hialeah man allegedly called the Salvation Army and claimed a bomb was inside. The building was evacuated and searched before investigators traced the call to a phone registered under the name Alex Boom.",
      source: "Local 10",
      sourceUrl:
        "https://www.local10.com/news/local/2026/08/20/man-with-phone-registered-under-name-alex-boom-calls-in-bomb-threat-to-salvation-army-cops-say/",
      photo: { src: "/photos/alex-boom-bomb-threat.jpg", credit: "Local 10" },
    },
    {
      id: "junk-man-carjacker",
      date: "August 17, 2026",
      year: "2026",
      month: "August",
      day: "17",
      city: "Longwood",
      score: 83,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 15, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Calls 911 to Claim He Is Being Carjacked by the Officer Pulling Him Over",
      description:
        "Florida Man allegedly calls 911 on the police officer who pulled him over.",
      fullStory:
        "A Longwood man nicknamed 'The Junk Man' allegedly ran a stop sign, could not provide a driver's license, and then called 911 claiming the deputy who stopped him was an armed carjacker.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/man-nicknamed-junk-man-arrested-after-misuse-911-longwood/STX44MVE3RACBMHZBIJE7AZN3M/",
      photo: { src: "/photos/junk-man-carjacker.jpg", credit: "WFTV" },
    },
    {
      id: "lawn-mower-meth",
      date: "August 19, 2026",
      year: "2026",
      month: "August",
      day: "19",
      city: "Old Town",
      score: 84,
      rubric: { absurdity: 22, humor: 20, floridaFactor: 17, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Pulled Over While Driving a Riding Lawn Mower Has Meth and Other Drugs in a Bag",
      description:
        "Florida Man is pulled over while driving a riding lawn mower and allegedly has drugs in a bag.",
      fullStory:
        "A deputy stopped a man after spotting him driving a red riding lawn mower on a public road in Old Town. Deputies said a gray bag between his feet contained marijuana, clonazepam, drug paraphernalia, and suspected methamphetamine.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-pulled-over-lawn-mower-busted-meth-weed.amp",
    },
    {
      id: "i-eat-ass-sticker",
      date: "May 5, 2019",
      year: "2019",
      month: "May",
      day: "5",
      city: "Lake City",
      score: 80,
      rubric: { absurdity: 20, humor: 23, floridaFactor: 14, unexpectedness: 11, headlineQuality: 9, sourceQuality: 3 },
      title: "Florida Man Arrested for Refusing to Remove an 'I Eat Ass' Sticker From His Truck",
      description:
        "Florida Man refuses to remove a vulgar sticker from his truck after being stopped by police.",
      fullStory:
        "A Columbia County man was arrested after refusing to remove a vulgar sticker from his truck. He argued that removing it would violate his First Amendment rights; the charges were later dropped.",
      source: "The Smoking Gun",
      sourceUrl:
        "https://www.thesmokinggun.com/buster/florida-man/ieatass-sticker-bust-285903",
      photo: { src: "/photos/i-eat-ass-sticker.jpg", credit: "The Smoking Gun" },
    },
    {
      id: "easter-bunny-fight",
      date: "April 21, 2019",
      year: "2019",
      month: "April",
      day: "21",
      city: "Orlando",
      score: 91,
      rubric: { absurdity: 23, humor: 24, floridaFactor: 16, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Gets Beat Up by the Easter Bunny",
      description:
        "A downtown Orlando street fight takes an absurd turn when the Easter Bunny jumps in.",
      fullStory:
        "A person dressed as the Easter Bunny joined a street fight on Orange Avenue in downtown Orlando on April 21, 2019, repeatedly punching one of the men involved before a bike officer helped break up the fight.",
      source: "Miami Herald",
      sourceUrl: "https://www.miamiherald.com/news/state/florida/article229534964.html",
    photo: { src: "/photos/easter-bunny-fight.jpg", credit: "Miami Herald" },
    },
    {
      id: "tutu-farmers-market",
      date: "November 1, 2016",
      year: "2016",
      month: "November",
      day: "1",
      city: "Tampa",
      score: 81,
      rubric: { absurdity: 21, humor: 21, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Tutu-Wearing Florida Man Breaks Into Farmers Market, Eats Fruit and Drinks Soda",
      description:
        "A tutu-wearing Florida Man breaks into a Tampa farmers market and stops for snacks.",
      fullStory:
        "Two men broke into a Tampa farmers market around 1 a.m. on November 1, 2016. Deputies said one wore a tutu and wig; surveillance showed the men covering a camera with a cardboard box before eating fruit and drinking soda.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/strange-florida/2016/11/02/tutu-wearing-florida-man-breaks-into-farmers-market/",
      photo: { src: "/photos/tutu-farmers-market.jpg", credit: "ABC Action News" },
    },
    {
      id: "26-cars-jail-parking",
      date: "July 1, 2019",
      year: "2019",
      month: "July",
      day: "1",
      city: "Land O' Lakes",
      score: 84,
      rubric: { absurdity: 22, humor: 21, floridaFactor: 15, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Tries to Steal 26 Cars From Jail Parking Lot Right After Being Released",
      description:
        "Florida Man allegedly tries to steal 26 cars from a jail parking lot immediately after being released.",
      fullStory:
        "Dennis Libonati was released from the Land O' Lakes jail on the night of July 1, 2019. Deputies said surveillance later showed him trying door handles on 26 vehicles, along with attempts involving sheriff's vehicles and an ATV.",
      source: "Tampa Bay Times",
      sourceUrl:
        "https://www.tampabay.com/florida/2019/07/04/deputies-man-tries-to-steal-26-cars-from-pasco-jail-parking-lot-just-after-being-released/",
      photo: { src: "/photos/26-cars-jail-parking.jpg", credit: "Tampa Bay Times" },
    },
    {
      id: "naked-basketball-skills",
      date: "May 12, 2019",
      year: "2019",
      month: "May",
      day: "12",
      city: "Longwood",
      score: 80,
      rubric: { absurdity: 20, humor: 23, floridaFactor: 15, unexpectedness: 11, headlineQuality: 8, sourceQuality: 3 },
      title: "Florida Man Plays Basketball Naked at Public Park and Says He Was Working on His Skills",
      description:
        "A naked Florida Man tells police he was only working on his basketball skills.",
      fullStory:
        "A Longwood police officer responded to Candy Land Park around 7:30 p.m. on May 12, 2019, after reports of a naked man. Officers identified the suspect, who allegedly said he was working on his basketball skills.",
      source: "FOX 51 Gainesville",
      sourceUrl:
        "https://www.wogx.com/news/florida-man-accused-of-playing-basketball-in-the-nude",
      photo: { src: "/photos/naked-basketball-skills.jpg", credit: "FOX 51 Gainesville" },
    },
    {
      id: "75-pool-floats",
      date: "June 13, 2019",
      year: "2019",
      month: "June",
      day: "13",
      city: "Palm Bay",
      score: 82,
      rubric: { absurdity: 21, humor: 21, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Steals 75 Pool Floats to Use for Himself Instead of Committing a Worse Crime",
      description:
        "Florida Man is arrested after admitting to a months-long spree of pool-float thefts across Palm Bay.",
      fullStory:
        "Palm Bay police stopped a 35-year-old man on a bicycle carrying a bag of deflated pool floats around 1:25 a.m. on June 13, 2019. He led officers to a vacant home where roughly 75 stolen inflatables were stashed, capping a seven-month string of more than a dozen backyard burglaries in the city. He was charged with burglary, criminal mischief, and petit theft.",
      source: "CBS Miami / Florida Today",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/florida-man-pool-floats-sex-instead-raping-women-police",
      photo: { src: "/photos/75-pool-floats.jpg", credit: "CBS Miami" },
    },
    {
      id: "33000-coinstar-coins",
      date: "February 1, 2019",
      year: "2019",
      month: "February",
      day: "1",
      city: "North Palm Beach",
      score: 86,
      rubric: { absurdity: 24, humor: 23, floridaFactor: 11, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Trades $33,000 in Rare Coins for About $30 at a Coinstar Machine",
      description:
        "Florida Man allegedly steals a friend's rare coin collection, then cashes it in for a fraction of a percent of its value.",
      fullStory:
        "A 40-year-old Riviera Beach man was charged with grand theft after investigators said he stole a friend's collection of commemorative presidential dollar coins, worth roughly $33,000, along with other items totaling $350,000. He reportedly sold some coins to a pawn shop for a few thousand dollars, then ran the rest through Coinstar change machines at grocery stores, which paid out only face value, leaving him with about $30.",
      source: "WFTV / CBS Miami (AP)",
      sourceUrl:
        "https://www.wftv.com/news/trending-now/florida-man-steals-33000-in-rare-coins-uses-them-in-change-machines/924780854/",
      photo: { src: "/photos/33000-coinstar-coins.jpg", credit: "WFTV" },
    },
    {
      id: "atlantic-hamster-wheel",
      date: "August 26, 2023",
      year: "2023",
      month: "August",
      day: "26",
      city: "Atlantic Ocean (Florida resident)",
      score: 95,
      rubric: { absurdity: 25, humor: 23, floridaFactor: 18, unexpectedness: 15, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Arrested Trying to Cross the Atlantic Ocean in a Giant Hamster Wheel",
      description:
        "A Florida marathon runner is intercepted by the Coast Guard while attempting to 'run' to London in a homemade floating hamster wheel.",
      fullStory:
        "The U.S. Coast Guard found a 44-year-old Florida man about 70 nautical miles off Tybee Island, Georgia, inside a homemade 'hydro-pod' built from wiring and buoys, as Hurricane Franklin approached. He told officers he was trying to run all the way to London. During a three-day standoff he claimed to be armed and threatened to detonate a bomb, which he later admitted did not exist. It was not his first attempt to cross open water in a human-powered vessel. He tried a similar trip toward New York in 2021.",
      source: "NBC News / NPR / Coast Guard",
      sourceUrl:
        "https://www.nbcnews.com/news/us-news/florida-man-arrested-attempting-cross-atlantic-human-powered-hamster-w-rcna103873",
      photo: { src: "/photos/atlantic-hamster-wheel.jpg", credit: "NBC News" },
    },
    {
      id: "kindness-machete",
      date: "January 10, 2019",
      year: "2019",
      month: "January",
      day: "10",
      city: "Milton",
      score: 88,
      rubric: { absurdity: 23, humor: 23, floridaFactor: 15, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Threatens to 'Kill 'Em With Kindness,' the Name of His Machete",
      description:
        "A Florida man takes the phrase 'kill them with kindness' literally, deputies say.",
      fullStory:
        "A 30-year-old Milton man was arrested after neighbors said he threatened to 'kill 'em with kindness' during a loud dispute, then emerged from his home with a machete-style knife that had the word 'kindness' etched into the blade. One neighbor sustained a cut trying to block the attack. He was charged with aggravated assault and aggravated battery with a deadly weapon.",
      source: "Fox News / Pensacola News Journal",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-threatens-to-kill-neighbor-with-kindness-thats-the-name-of-his-machete",
      photo: { src: "/photos/kindness-machete.jpg", credit: "Fox News" },
    },
    {
        id: "horse-blames-break-in",
        date: "July 25, 2019",
        year: "2019",
        month: "July",
        day: "25",
        city: "Pasco County",
        score: 86,
      rubric: { absurdity: 22, humor: 22, floridaFactor: 16, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
        title: "Florida Man Breaks Into Home and Blames the Horse",
        description:
        "A homeowner catches a man breaking into his vacant house, with a horse in tow.",
        fullStory:
        "Homeowner Steve Ferguson got a security alert showing a man wandering his Pasco County property with a horse beside him. When confronted, 52-year-old Lonnie Maddox, known locally as 'Rooster,' said the horse had broken into the yard and he'd followed it in to retrieve it. Surveillance video told a different story: Maddox tried the padlocked front door before breaking a back window to get inside. He didn't own the horse. It had been borrowed and was later returned to its actual owner. Maddox was charged with burglary of a dwelling.",
        source: "Local10 / Bay News 9",
        sourceUrl:
        "https://www.local10.com/news/florida/florida-man-blames-horse-for-breaking-into-home",
      photo: { src: "/photos/horse-blames-break-in.jpg", credit: "WPTV" },
    },
    {
        id: "spiderman-liquor-heist",
        date: "January 2, 2019",
        year: "2019",
        month: "January",
        day: "2",
        city: "Casselberry",
        score: 77,
      rubric: { absurdity: 19, humor: 21, floridaFactor: 13, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
        title: "Florida Man Robs Store Dressed as Spider-Man",
        description:
        "A man shows up unmasked to a liquor store, leaves, then comes back wearing a Spider-Man mask to finish the job.",
        fullStory:
        "Deputies said a man walked into a Winn-Dixie Wine & Spirits store in Casselberry unmasked on January 2, left, and then returned wearing a Spider-Man mask. He made off with roughly $150 in liquor and $420 worth of Newport cigarettes. He was identified as Edward Wilburn and arrested later that month.",
        source: "ABC affiliates (ABC13/ABC7)",
        sourceUrl: "https://abc13.com/florida-man-robs-store-as-spiderman/5194105/",
      photo: { src: "/photos/spiderman-liquor-heist.jpg", credit: "ABC13" },
    },
    {
        id: "gator-convenience-store-beer",
        date: "July 29, 2018",
        year: "2018",
        month: "July",
        day: "29",
        city: "Jacksonville",
        score: 94,
      rubric: { absurdity: 24, humor: 23, floridaFactor: 19, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
        title: "Florida Man Brings Live Alligator into Convenience Store While Buying Beer",
        description:
        "A man walks into a store with a live gator under his arm, then chases a fellow customer with it over the last case of beer.",
        fullStory:
        "Video posted to Facebook showed a man, identified as Robby Stratton, walking into a Jacksonville convenience store holding a live alligator with its jaws taped shut, asking, 'Y'all ain't out of beer, are you?' When he spotted another customer heading for the beer cooler, he charged at him with the gator while onlookers laughed. Stratton later said it was 'all fun and games' and that he didn't remember the incident because he'd been drinking heavily. The Florida Fish and Wildlife Conservation Commission investigated, since capturing an alligator without a permit is a felony.",
        source: "First Coast News / Fox News",
        sourceUrl:
        "https://www.foxnews.com/science/florida-man-wielding-live-gator-chases-people-in-convenience-store-video-shows",
      // No photo: the only available frame grab is a blurry crop of a store
      // sign with no gator, beer, or person in it — the illustrated card
      // (see StoryVisual.tsx) represents the story better than that photo did.
      photo: { src: "/photos/gator-convenience-store-beer.jpg", credit: "First Coast News" },
    },
    {
        id: "scooter-screwdriver-cop",
        date: "June 12, 2019",
        year: "2019",
        month: "June",
        day: "12",
        city: "Clearwater Beach",
        score: 83,
      rubric: { absurdity: 21, humor: 23, floridaFactor: 14, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
        title: "Florida Man Asks Cop to Help Him Start the Scooter He Was Stealing",
        description:
        "A man caught pushing a scooter he doesn't own asks the responding officer for a screwdriver so he can hot-wire it.",
        fullStory:
        "A witness spotted 30-year-old Raymond Millwater pushing a scooter down Coronado Drive in Clearwater Beach around 5:30 a.m. When an officer approached, Millwater said the scooter belonged to his friend 'Chad' and asked to borrow a screwdriver since he didn't have the key. The scooter's actual owner had never heard of a 'Chad.' Millwater was arrested on a felony grand theft motor vehicle charge.",
        source: "Tampa Bay Times / RideApart",
        sourceUrl: "https://www.rideapart.com/news/355174/florida-man-asks-cops-for-theft-help/",
    },
    {
        id: "anti-christ-helicopter-theft",
        date: "June 19, 2026",
        year: "2026",
        month: "June",
        day: "19",
        city: "Brooksville",
        score: 86,
      rubric: { absurdity: 23, humor: 20, floridaFactor: 15, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
        title: "Florida Man Who Says He Saw the Anti-Christ Tries to Steal a Medical Helicopter",
        description:
        "After crashing his truck, a man runs past first responders and attempts to steal the medevac helicopter that landed for the crash victims.",
        fullStory:
        "Just after midnight on I-75 in Hernando County, 28-year-old Riley Johnson Ferrer lost control of his pickup truck, struck another vehicle, and flipped into the woods, seriously injuring the two people inside the other car. As a medical helicopter landed to airlift the victims, Ferrer ran past fire rescue crews and attempted to steal it, telling troopers he had seen 'the anti-Christ' moments before the crash. He was taken into custody and later resisted deputies at the hospital and detention center. He was charged with burglary of an occupied conveyance and three counts of resisting an officer without violence.",
        source: "FOX 13 Tampa Bay / WFLA / News4JAX",
        sourceUrl:
        "https://www.fox13news.com/news/florida-man-tries-steal-medical-helicopter-waiting-transport-patients-after-i-75-crash-fhp",
      photo: { src: "/photos/anti-christ-helicopter-theft.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
        id: "prosthetic-breasts-gun",
        date: "December 14, 2025",
        year: "2025",
        month: "December",
        day: "14",
        city: "Polk County",
        score: 93,
      rubric: { absurdity: 24, humor: 24, floridaFactor: 17, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
        title: "Florida Man Hides Gun Under Prosthetic Silicone Breasts at Construction Site",
        description:
        "Deputies find a man trespassing in lingerie with a loaded handgun concealed beneath silicone breast forms.",
        fullStory:
        "Around 1 a.m., Polk County deputies approached 39-year-old Matthew Zaccarino, who was standing beside his car at a construction site putting on a red lace bra, silicone breast forms, and a G-string. When ordered to stop, he removed the items instead, revealing a loaded 9mm handgun hidden beneath the prosthetics. He told deputies he was on his way to a costume party but couldn't say where. Sheriff Grady Judd later described the scene in a briefing: 'A lace bra, a G-string, and a hidden gun. Folks, you cannot make this up.' Zaccarino was charged with armed trespassing with a firearm, loitering or prowling, and resisting an officer without violence.",
        source: "FOX 13 Tampa Bay / CBS Miami",
        sourceUrl:
        "https://www.fox13news.com/news/florida-man-dressed-red-lace-bra-accused-hiding-gun-under-prosthetic-silicone-breasts-it-was-ugly",
      photo: { src: "/photos/prosthetic-breasts-gun.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
        id: "110mph-cheating-girlfriend",
        date: "August 1, 2026",
        year: "2026",
        month: "August",
        day: "1",
        city: "DeSoto County",
        score: 75,
      rubric: { absurdity: 18, humor: 22, floridaFactor: 12, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
        title: "Florida Man Clocked at 110 MPH Says He Was Racing to Catch His Cheating Girlfriend",
        description:
        "A deputy pulls a man over for driving nearly double the speed limit, and gets an unusually honest excuse.",
        fullStory:
        "A DeSoto County Sheriff's Office deputy clocked Gavin Ames driving 110 mph in a 60 mph zone around 1 a.m. When asked why he was speeding, Ames didn't make an excuse. He told the deputy he was racing to catch his girlfriend cheating. He was arrested under Florida's 'super speeder' law.",
        source: "Fox News / FOX 13 Tampa Bay",
        sourceUrl:
        "https://www.foxnews.com/outkick-culture/florida-man-arrested-110-mph-tells-deputy-racing-catch-cheating-girlfriend",
      photo: { src: "/photos/110mph-cheating-girlfriend.jpg", credit: "Fox News" },
    },
    {
      id: "cadillac-sunroof",
      date: "May 7, 2019",
      year: "2019",
      month: "May",
      day: "7",
      city: "Bartow",
      score: 81,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 13, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title:
        "Florida Man Drives Cadillac While Standing Through the Sunroof and Says He Would Rather Go to Jail Than Go Home",
      description:
        "Florida Man drives a Cadillac standing through the sunroof and tells police he would rather go to jail.",
      fullStory:
        "Leonard Olsen Jr., 70, of Lakeland, was recorded by an off-duty deputy standing through his Cadillac's sunroof, arms outstretched, while hitting speeds over 100 mph on I-4/US-98 on May 7, 2019. When troopers stopped him, Olsen said he wanted to turn himself in because his wife treats him like a servant, telling them he'd rather go to jail than go back home. He was charged with misdemeanor reckless driving.",
      source: "NBC 6 South Florida",
      sourceUrl:
        "https://nbcmiami.com/news/local/Florida-Man-Stands-Through-Sunroof-While-Driving-on-Highway-509857101.html",
      photo: { src: "/photos/cadillac-sunroof.jpg", credit: "Florida Highway Patrol" },
    },
    {
      id: "salt-walmart-evil-spirits",
      date: "June 2, 2019",
      year: "2019",
      month: "June",
      day: "2",
      city: "Hudson",
      score: 72,
      rubric: { absurdity: 19, humor: 18, floridaFactor: 12, unexpectedness: 11, headlineQuality: 7, sourceQuality: 5 },
      title: "Florida Man Pours Salt on Walmart Floor to Get Rid of Evil Spirits",
      description:
        "Florida Man allegedly covers a Walmart floor with salt to drive away evil spirits.",
      fullStory:
        "Dameon Dean Cantrell, 38, entered a Hudson Walmart on June 2, 2019, pouring salt across the floor and on his own feet to ward off evil spirits, according to Pasco deputies. A manager said Cantrell then walked out into a small wooded area on the property, where deputies found him lying under some trees. He was arrested for trespassing, having previously been barred from the store.",
      source: "WFLA",
      sourceUrl:
        "https://www.wfla.com/news/pasco-county/hudson-man-pours-salt-on-feet-to-ward-off-evil-spirits-at-walmart/2050229439/",
      photo: { src: "/photos/salt-walmart-evil-spirits.jpg", credit: "Patch" },
    },
    {
      id: "poops-couch",
      date: "June 11, 2018",
      year: "2018",
      month: "June",
      day: "11",
      city: "St. Petersburg",
      score: 81,
      rubric: { absurdity: 22, humor: 22, floridaFactor: 13, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title:
        "Florida Man Breaks Into Home, Steals Alcohol, Poops on Floor, Falls Asleep on Couch",
      description:
        "Florida Man allegedly breaks into a home, steals alcohol, poops on the floor and falls asleep.",
      fullStory:
        "A man identified as Houldin broke into a St. Petersburg home on June 11, 2018, stole and drank several bottles of alcohol, defecated throughout the house and back yard, and fell asleep on the couch. Officers found him half-dressed in the backyard still holding a stolen wine bottle. He admitted to entering the home and was charged with burglary of an occupied dwelling.",
      source: "WTXL / WRAL",
      sourceUrl:
        "https://www.wtxl.com/news/florida-man-breaks-into-home-steals-alcohol-falls-asleep-on/article_cf065d28-6e74-11e8-af5c-33f12860f523.html",
      photo: { src: "/photos/poops-couch.jpg", credit: "WTXL" },
    },
    {
      id: "400-pounds-avocados",
      date: "December 22, 2025",
      year: "2025",
      month: "December",
      day: "22",
      city: "Redland",
      score: 76,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Steals 400 Pounds of Avocados to Buy Christmas Presents for His Kids",
      description:
        "A father is caught stealing hundreds of pounds of avocados to fund his kids' Christmas presents.",
      fullStory:
        "Deputies spotted Edel Perez, 29, picking avocados inside a fenced, No Trespassing-posted grove in southwest Miami-Dade around 3:10 a.m. on December 22, 2025. His Mercedes trunk was packed with avocados, and deputies estimated he had taken about 400 pounds worth roughly $800. Perez, who said he was unemployed, told deputies he planned to sell the fruit to buy Christmas presents for his two children. He was charged with grand theft and trespassing on an agricultural site, with bond set at $5,000.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-allegedly-steals-400-pounds-avocados-buy-christmas-presents-children",
      photo: { src: "/photos/400-pounds-avocados.jpg", credit: "Fox News" },
    },
    {
      id: "truck-dont-surf",
      date: "February 6, 2024",
      year: "2024",
      month: "February",
      day: "6",
      city: "New Smyrna Beach",
      score: 85,
      rubric: { absurdity: 20, humor: 22, floridaFactor: 17, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Drives Truck Into the Ocean, Blames the Truck",
      description:
        "Florida Man drives his pickup truck onto a closed beach and into the ocean, then blames the truck.",
      fullStory:
        "Jason Brzuszkiewicz, 49, drove his pickup truck around a 'Do Not Enter' gate onto New Smyrna Beach just before 9 a.m. on February 6, 2024, then steered straight into the surf and attempted doughnuts in the waves. As deputies described how he 'drove through the water,' Brzuszkiewicz shouted, 'It's not my fault the truck don't surf.' He was booked into the Volusia County jail on a $200 bond.",
      source: "WFLA",
      sourceUrl:
        "https://www.wfla.com/news/florida/not-my-fault-the-truck-dont-surf-florida-man-arrested-after-driving-car-into-the-ocean/",
      photo: { src: "/photos/truck-dont-surf.jpg", credit: "WFLA" },
    },
    {
      id: "cell-tower-sunset",
      date: "February 24, 2024",
      year: "2024",
      month: "February",
      day: "24",
      city: "Hillsborough County",
      score: 70,
      rubric: { absurdity: 18, humor: 17, floridaFactor: 12, unexpectedness: 10, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Livestreams Himself Climbing a Cell Tower to Watch the Sunset",
      description:
        "Florida Man climbs a cell phone tower live on social media just to catch the sunset.",
      fullStory:
        "Hillsborough County deputies were called to the 13000 block of Rhodine Road around 7 p.m. on February 24, 2024, after reports of a man scaling a cellular tower. The 19-year-old was livestreaming the climb and later told reporters he just wanted to 'see the sunset.' He was taken into custody the moment he reached the ground.",
      source: "WFLA",
      sourceUrl:
        "https://www.wfla.com/news/hillsborough-county/you-made-all-the-way-to-the-top-man-arrested-after-scaling-cellphone-tower-in-hillsborough-county/",
      photo: { src: "/photos/cell-tower-sunset.jpg", credit: "WFLA" },
    },
    {
      id: "taylor-swift-security-impersonator",
      date: "October 18, 2024",
      year: "2024",
      month: "October",
      day: "18",
      city: "Miami Gardens",
      score: 79,
      rubric: { absurdity: 20, humor: 21, floridaFactor: 11, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title:
        "Florida Man Dresses as Security to Sneak Into Taylor Swift Concert, Gets Caught by His Own 'Clients'",
      description:
        "Florida Man dresses as a security guard to sneak into Taylor Swift's Eras Tour, then gets caught by his own 'clients.'",
      fullStory:
        "Ivan Mariotti, 44, of Key Biscayne, allegedly wore a blue suit with a gold badge around his neck to pose as security and slip into the Eras Tour show at Hard Rock Stadium on October 18, 2024. When an officer asked about the badge, Mariotti said he'd been hired to escort 'his four clients' to their seats, but those four women told police they'd only hired a driver, not a security guard. He was charged with falsely impersonating an officer and interference with a sporting or entertainment event.",
      source: "Local 10",
      sourceUrl:
        "https://www.local10.com/news/local/2024/10/21/man-impersonates-security-guard-to-get-into-taylor-swift-concert-police-say/",
      photo: { src: "/photos/taylor-swift-security-impersonator.jpg", credit: "Local 10" },
    },
    {
      id: "walgreens-junk-food-binge",
      date: "July 15, 2024",
      year: "2024",
      month: "July",
      day: "15",
      city: "New Smyrna Beach",
      score: 84,
      rubric: { absurdity: 21, humor: 23, floridaFactor: 14, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Hides in Walgreens Bathroom for 5 Hours, Then Raids the Snack Aisle",
      description:
        "Florida Man hides in a Walgreens bathroom for five hours, then goes on an after-hours snack raid.",
      fullStory:
        "Christopher Morgan entered a New Smyrna Beach Walgreens around 9:40 p.m. on July 14, 2024, and locked himself in the restroom. Nearly five hours later, police say he emerged and roamed the closed store, helping himself to Tostitos spinach dip, Reese's and Ghirardelli chocolate, a Dr. Pepper, and a pack of Newport cigarettes. Officers arrived after an alarm company reported someone locked inside, and Morgan was arrested on burglary, theft, and battery-on-an-officer charges.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-binges-junk-food-cigarettes-after-hiding-walgreens-bathroom-roam-store-after-hours",
      photo: { src: "/photos/walgreens-junk-food-binge.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "manatee-riding",
      date: "September 20, 2016",
      year: "2016",
      month: "September",
      day: "20",
      city: "Islamorada",
      score: 93,
      rubric: { absurdity: 24, humor: 23, floridaFactor: 19, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Rides a Manatee, Demands to Be Taken to Jail",
      description:
        "Florida Man rides a manatee, tells witnesses he's riding it, then demands to be taken to jail.",
      fullStory:
        "James Massengale Jr., 47, was seen touching and lying on top of two manatees and a calf in the water behind the Islamorada library on September 20, 2016. When a witness told him it was illegal to ride manatees, Massengale replied, 'I'm riding it,' then turned combative with officials and began chanting, 'Take me to jail.' He was charged with molesting, harassing, or disturbing a manatee, a protected species under Florida law.",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/manhandling-a-manatee-lands-man-in-jail/",
      photo: { src: "/photos/manatee-riding.jpg", credit: "WSVN" },
    },
    {
      id: "walmart-scooter-chase",
      date: "July 17, 2024",
      year: "2024",
      month: "July",
      day: "17",
      city: "Lakeland",
      score: 84,
      rubric: { absurdity: 20, humor: 23, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Leads Deputies on 2 MPH Chase on a Stolen Walmart Scooter",
      description:
        "Florida Man leads deputies on a low-speed chase atop a stolen Walmart electric scooter.",
      fullStory:
        "Troyson Raymond, 35, allegedly shoplifted jewelry and handheld games from a Lakeland Walmart on July 17, 2024, then grabbed one of the store's electric scooters as his getaway vehicle. Deputies pursued him along U.S. 98 as the chase topped out around 2 mph before he rolled to a stop in front of a Dunkin'. The Polk County Sheriff's Office said it 'avoided the temptation' to add a fleeing-to-elude charge given the speed involved; Raymond was booked on felony petit theft, grand theft, and unlawful possession of a shopping cart.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-allegedly-leads-deputies-2-mph-chase-stolen-electric-walmart-scooter",
      photo: { src: "/photos/walmart-scooter-chase.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "ronald-mcdonald-clown-arrest",
      date: "March 24, 2025",
      year: "2025",
      month: "March",
      day: "24",
      city: "Palm Bay",
      score: 84,
      rubric: { absurdity: 21, humor: 23, floridaFactor: 14, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Dressed as Ronald McDonald Arrested, Tells Cops 'I Am a Clown, Stupid'",
      description:
        "Florida Man dressed as Ronald McDonald gets arrested for trespassing and has a message for the officer who called him a clown.",
      fullStory:
        "Christopher Wayne Marlowe, 40, was arrested at a Palm Bay shopping plaza on March 24, 2025, after police responded to complaints about a man in full clown makeup and a Ronald McDonald-style costume causing a disturbance. When an officer told him he looked like a clown, Marlowe shot back, 'I am a clown, stupid!' Deputies found a box full of clown noses and extra costume pieces in his bag. He was booked into the Brevard County Jail on trespassing and resisting-an-officer-with-violence charges.",
      source: "NBC 6 South Florida",
      sourceUrl:
        "https://www.nbcmiami.com/news/local/bodycam-shows-clown-tussling-with-officer-calling-him-stupid-in-palm-bay-arrest/3578100/",
      photo: { src: "/photos/ronald-mcdonald-clown-arrest.jpg", credit: "NBC 6 South Florida" },
    },
    {
      id: "lego-booster-target-theft",
      date: "September 23, 2019",
      year: "2019",
      month: "September",
      day: "23",
      city: "Port Orange",
      score: 74,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 11, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Dubbed the 'Lego Booster' Arrested After Months-Long Target Shoplifting Spree",
      description:
        "Florida Man nicknamed the 'Lego Booster' is arrested after stealing over $1,000 in Lego sets from Target stores.",
      fullStory:
        "Sean Nicholas Dunlop, 30, was arrested at a Port Orange Target on September 23, 2019, after deputies connected him to a string of high-value Lego thefts that began at a Flagler County Target earlier that month. Investigators say Dunlop used the same vehicle and method to lift Lego sets worth more than $1,000 from multiple Target and Kohl's locations. He was charged with aggravated retail theft and grand theft.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/news/2019/12/03/lego-thief-charged-with-grand-theft-deputies-say/",
      photo: { src: "/photos/lego-booster-target-theft.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "forklift-atm-joyride",
      date: "November 17, 2025",
      year: "2025",
      month: "November",
      day: "17",
      city: "Tallahassee",
      score: 88,
      rubric: { absurdity: 23, humor: 21, floridaFactor: 16, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Steals a Forklift, Uses It to Drag Away an ATM",
      description:
        "Florida Man allegedly steals a forklift from a school and uses it to make off with an ATM.",
      fullStory:
        "Joshua Hidalgo, 38, allegedly stole a forklift from a Tallahassee school and drove it to a nearby business, where he used it to rip an ATM from a parking lot and haul it through town on a joyride. Officers caught up to him and arrested him after he tried to flee. He was charged with grand theft, trespassing on school grounds, and possession of burglary tools.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/florida-man-took-forklift-steal-atm-police-say/IQULQRELMNFLHOTIRVVXUCUGOI/",
      photo: { src: "/photos/forklift-atm-joyride.jpg", credit: "Tallahassee Police Department" },
    },
    {
      id: "god-18th-birthday-arrest",
      date: "March 4, 2026",
      year: "2026",
      month: "March",
      day: "4",
      city: "Davenport",
      score: 90,
      rubric: { absurdity: 22, humor: 23, floridaFactor: 17, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Turns 18, Claims to Be God, Gets Arrested Minutes Later",
      description:
        "Florida Man allegedly steals cigarettes, declares himself God, then gets caught with meth in his sock.",
      fullStory:
        "Tyler Voisard, freshly 18, allegedly stole two packs of cigarettes worth $19.62 from a Davenport 7-Eleven on March 4, 2026. Confronted outside by deputies, he declared, 'I'm God, and I'm leaving here in two seconds,' before running off; he was caught shortly after. At the Polk County jail, deputies said they found methamphetamine hidden in his sock. He was charged with burglary of an occupied structure, resisting an officer, drug possession, and introducing contraband into a detention facility.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/trending/man-accused-stealing-cigarettes-gas-station-tells-deputies-he-is-god/NO63NIPYAJEJLA5UTEZAX35S6I/",
      photo: { src: "/photos/god-18th-birthday-arrest.jpg", credit: "WFTV" },
    },
    {
      id: "chuck-e-cheese-mascot-fraud",
      date: "July 23, 2025",
      year: "2025",
      month: "July",
      day: "23",
      city: "Tallahassee",
      score: 82,
      rubric: { absurdity: 20, humor: 22, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Arrested Mid-Shift While Dressed as Chuck E. Cheese",
      description:
        "Florida Man is handcuffed and led out of a Chuck E. Cheese in full mascot costume over a stolen credit card.",
      fullStory:
        "Jermell Jones, 41, was arrested just after 6:30 p.m. on July 23, 2025, while working inside the mouse costume at a Tallahassee Chuck E. Cheese. A parent who'd hosted a birthday party there noticed over $100 in fraudulent charges on their card, pulled store surveillance footage, and recognized the mascot performer as the culprit. Officers cuffed Jones and walked him out in full costume as parents and kids watched. He was charged with theft of a credit card, fraudulent use of a credit card, and criminal use of personal identification.",
      source: "WCTV",
      sourceUrl:
        "https://www.wctv.tv/2025/07/25/tallahassee-police-cuff-arrest-florida-man-dressed-chuck-e-cheese-while-kids-watch/",
      photo: { src: "/photos/chuck-e-cheese-mascot-fraud.jpg", credit: "Fox News" },
    },
    {
      id: "hookah-caterpillar-liquor-store",
      date: "August 14, 2017",
      year: "2017",
      month: "August",
      day: "14",
      city: "Crestview",
      score: 87,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 15, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Blames 'Hookah-Smoking Caterpillar' for $100,000 Liquor Store Rampage",
      description:
        "Florida Man causes six figures in damage with a stolen forklift, then blames a hookah-smoking caterpillar.",
      fullStory:
        "Matthew Horace Jones broke into a fenced construction site in Crestview and used a forklift to cause more than $100,000 in damage to a liquor store under construction, at one point aiming the forklift at responding officers before they stopped him at gunpoint. Identifying himself as 'Alice Wonderland,' Jones told police a hookah-smoking caterpillar was behind the rampage and that he had 'a problem with building a place to sell alcohol.' He was charged with felony grand theft and criminal mischief.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/news/2017/08/14/florida-man-blames-hookah-smoking-caterpillar-for-wrecking-liquor-store-police-say/",
      photo: { src: "/photos/hookah-caterpillar-liquor-store.jpg", credit: "Crestview Police Department" },
    },
    {
      id: "gator-in-yoga-pants-traffic-stop",
      date: "August 15, 2019",
      year: "2019",
      month: "August",
      day: "15",
      city: "Punta Gorda",
      score: 86,
      rubric: { absurdity: 21, humor: 21, floridaFactor: 18, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Traffic Stop Turns Up 41 Turtles and a Baby Alligator Hidden in a Passenger's Pants",
      description:
        "A routine traffic stop uncovers dozens of stolen turtles, and a foot-long alligator tucked into a passenger's yoga pants.",
      fullStory:
        "A Charlotte County deputy pulled over a pickup truck driven by Michael Clemons, 22, after it ran a stop sign near Punta Gorda. A search turned up 41 three-striped turtles stuffed in a backpack; when asked if she had anything else, passenger Ariel Machan-Le Quire, 25, pulled a foot-long alligator out of her yoga pants. Machan-Le Quire pleaded guilty to four charges and was sentenced to probation.",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/florida-woman-gator-pants-traffic-stop/",
      photo: { src: "/photos/gator-in-yoga-pants-traffic-stop.jpg", credit: "Charlotte County Sheriff's Office" },
    },
    {
      id: "mcdonalds-ice-cream-machine-gun",
      date: "August 13, 2017",
      year: "2017",
      month: "August",
      day: "13",
      city: "Delray Beach",
      score: 78,
      rubric: { absurdity: 19, humor: 21, floridaFactor: 13, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Pulls Fake Assault Rifle on McDonald's Drive-Thru Over Broken Ice Cream Machine",
      description:
        "Florida Man allegedly brandishes what looks like an AR-15 at a McDonald's drive-thru after being told the ice cream machine was broken.",
      fullStory:
        "Jerry Alexander Henry, 19, was a passenger in a car that pulled up to a Delray Beach McDonald's drive-thru just before midnight when he and the driver were told the ice cream machine was broken. Henry responded by pulling out what turned out to be an unmarked airsoft rifle styled like an AR-15. He was charged with improper exhibition of a dangerous weapon or firearm.",
      source: "NBC 6 South Florida",
      sourceUrl:
        "https://www.nbcmiami.com/news/local/florida-man-displayed-gun-after-learning-delray-beach-mcdonalds-had-broken-ice-cream-machine/21862/",
      photo: { src: "/photos/mcdonalds-ice-cream-machine-gun.jpg", credit: "CBS12" },
    },
    {
      id: "beers-always-gone-dui-shirt",
      date: "August 16, 2023",
      year: "2023",
      month: "August",
      day: "16",
      city: "Ocala",
      score: 75,
      rubric: { absurdity: 17, humor: 22, floridaFactor: 12, unexpectedness: 10, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Arrested for DUI While Wearing 'I'm the Reason the Beer's Always Gone' T-Shirt",
      description:
        "Florida Man is caught driving nearly three times the legal limit, in a shirt that gave the game away.",
      fullStory:
        "A Marion County deputy clocked James Rix Jr., 41, doing 89 mph in a 45 mph zone near Ocala, then watched him flee with his headlights off before catching up. Rix, wearing a shirt reading 'I'm the Reason the Beer's Always Gone,' failed field sobriety tests and blew a .204 and .200, nearly three times the legal limit. He was charged with DUI, fleeing to elude, unlawful speed, and an open container violation.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/james-rix-jr-florida-man-arrested-for-dui-wearing-im-the-reason-the-beers-always-gone-t-shirt-marion-oaks-manor-ocala-marion-county-sheriffs-office-august-23-2023",
      photo: { src: "/photos/beers-always-gone-dui-shirt.jpg", credit: "CBS12" },
    },
    {
      id: "fake-flight-attendant-free-flights",
      date: "June 5, 2025",
      year: "2025",
      month: "June",
      day: "5",
      city: "Fort Lauderdale",
      score: 73,
      rubric: { absurdity: 18, humor: 19, floridaFactor: 9, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Convicted After Posing as a Flight Attendant for Over 120 Free Flights",
      description:
        "Florida Man impersonates flight attendants from seven different airlines to fly for free more than 100 times.",
      fullStory:
        "Tiron Alexander, 35, was convicted by a federal jury on June 5, 2025, of using an airline's internal booking system meant for working crew members to book more than 120 free flights between 2018 and 2024, flying on 34 of them without paying. He falsely claimed to work for seven different airlines, inventing badge numbers and hire dates, and was also convicted of entering the secure area of Fort Lauderdale-Hollywood International Airport under false pretenses. He faces up to 30 years in federal prison at sentencing.",
      source: "Local 10",
      sourceUrl:
        "https://www.local10.com/news/local/2025/06/11/south-florida-man-posed-as-flight-attendant-to-fly-free-120-times-feds-say/",
    },
    {
      id: "naked-cookie-grill-fire",
      date: "August 27, 2018",
      year: "2018",
      month: "August",
      day: "27",
      city: "Niceville",
      score: 83,
      rubric: { absurdity: 22, humor: 23, floridaFactor: 13, unexpectedness: 12, headlineQuality: 9, sourceQuality: 4 },
      title: "Naked Florida Man Starts House Fire Trying to Bake Cookies on a George Foreman Grill",
      description:
        "Florida Man tries baking cookies on an indoor grill after two liters of vodka, and the results are not great.",
      fullStory:
        "A Niceville man answered his door naked around midnight, said 'I'm sorry,' and closed it again as his smoke-filled home burned behind him. He'd been drinking two liters of vodka and smoking marijuana since 9 p.m. when he tried baking cookies on a George Foreman grill; when it caught fire, he tried smothering the flames with dry towels, which also caught fire. Officers removed him from the house after he showed no concern for his own safety.",
      source: "USA Today",
      sourceUrl:
        "https://www.usatoday.com/story/news/nation-now/2018/09/07/florida-man-drunk-and-naked-allegedly-set-house-fire/1228241002/",
    },
    {
      id: "batman-pajamas-burglary-bust",
      date: "August 27, 2025",
      year: "2025",
      month: "August",
      day: "27",
      city: "Cape Coral",
      score: 75,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 12, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man in Batman Pajamas Catches Burglary Suspect Before Police Arrive",
      description:
        "Florida Man's home security alert sends him outside in Batman pajamas to catch a burglar in the act.",
      fullStory:
        "Kyle Myvett was in bed wearing Batman pajamas around 2 a.m. when his home security system alerted him that someone was breaking into his truck. He went outside, spotted the suspect rifling through his truck and then a neighbor's garage, and detained him before Cape Coral police arrived. Officers arrested Justin Schimpl, 20, on burglary charges. Myvett later said the costume 'gave me the confidence I needed.'",
      source: "ABC News",
      sourceUrl:
        "https://abcnews.com/US/florida-man-wearing-batman-pajamas-thwarts-burglary-detains/story?id=125059192",
      photo: { src: "/photos/batman-pajamas-burglary-bust.jpg", credit: "ABC News" },
    },
    {
      id: "roach-spray-nunchucks-noise-complaint",
      date: "August 12, 2019",
      year: "2019",
      month: "August",
      day: "12",
      city: "Daytona Beach",
      score: 79,
      rubric: { absurdity: 23, humor: 17, floridaFactor: 16, unexpectedness: 13, headlineQuality: 6, sourceQuality: 4 },
      title: "Florida Man Sprays Neighbors With Roach Spray, Then Breaks Out Nunchucks Over Loud Music",
      description:
        "Florida Man sprays neighbors with roach spray, then pulls out nunchucks during a noise complaint dispute.",
      fullStory:
        "Larry Darnell Adams, 61, got into an argument with a group of women celebrating a birthday over loud music outside his Daytona Beach home on August 12, 2019. He sprayed roach pesticide directly at them, then produced a pair of nunchucks and swung them at the group, accidentally striking himself in the forehead before throwing the weapon at their car. He was charged with aggravated assault and aggravated battery with a deadly weapon.",
      contentNote:
        "Victims required medical attention during this incident, and deputies found a loaded firearm magazine in the suspect's apartment.",
      source: "WSOC-TV",
      sourceUrl:
        "https://www.wsoctv.com/news/deep-viral/police-florida-man-sprays-women-with-roach-spray-break-out-nunchucks-over-loud-music/976378849/",
      photo: { src: "/photos/roach-spray-nunchucks-noise-complaint.jpg", credit: "WSOC-TV" },
    },
    {
      id: "mcdonalds-drive-thru-worker-punched",
      date: "July 30, 2019",
      year: "2019",
      month: "July",
      day: "30",
      city: "Leesburg",
      score: 59,
      rubric: { absurdity: 17, humor: 10, floridaFactor: 12, unexpectedness: 11, headlineQuality: 5, sourceQuality: 4 },
      title: "Florida Man Allegedly Punches McDonald's Drive-Thru Worker for Taking Too Long",
      description:
        "Florida Man allegedly strikes a McDonald's drive-thru worker after growing impatient with the line.",
      fullStory:
        "Sherman Lee Brown, 34, was a passenger in his girlfriend's car at a Leesburg McDonald's drive-thru around 3:20 a.m. on July 30, 2019, when he grew angry about the slow-moving line. He yelled at the employee to hurry up, and when she refused to serve him without more respectful language, he got out of the car, threatened her, and struck her in the face when she tried to close the window. He was charged with burglary and battery.",
      contentNote:
        "This incident involved a real assault: the worker suffered a cut lip and facial injuries.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/news/2019/08/22/florida-man-hits-mcdonalds-drive-thru-worker-for-taking-too-long-police-say/",
      photo: { src: "/photos/mcdonalds-drive-thru-worker-punched.jpg", credit: "ClickOrlando" },
    },
    {
      id: "cat-shot-bb-gun-chickens",
      date: "August 16, 2026",
      year: "2026",
      month: "August",
      day: "16",
      city: "Fort Myers",
      score: 64,
      rubric: { absurdity: 17, humor: 9, floridaFactor: 12, unexpectedness: 15, headlineQuality: 8, sourceQuality: 3 },
      title: "Florida Man Allegedly Shoots Neighbor's Cat With BB Gun Over Killed Chickens",
      description:
        "Florida Man allegedly shoots a neighborhood cat with a BB gun after it killed his chickens.",
      fullStory:
        "Nicholas Laney allegedly shot a stray cat named Tubby with a BB gun in Lee County after the cat had been killing his chickens. A neighbor heard gunshots and the cat screeching, then found Tubby limping with a broken leg hours later. Tubby survived. Laney was arrested and charged with aggravated animal cruelty.",
      contentNote:
        "This incident involved real harm to an animal: the cat sustained a broken leg but survived.",
      source: "KSN Local 4",
      sourceUrl:
        "https://www.ksnblocal4.com/2026/08/19/man-accused-shooting-neighbors-cat-with-bb-gun-officials-say/",
      photo: { src: "/photos/cat-shot-bb-gun-chickens.jpg", credit: "WBBH" },
    },
    {
      id: "dog-slam-headbutt-patrol-car",
      date: "August 30, 2025",
      year: "2025",
      month: "August",
      day: "30",
      city: "Brevard County",
      score: 62,
      rubric: { absurdity: 19, humor: 10, floridaFactor: 13, unexpectedness: 12, headlineQuality: 5, sourceQuality: 3 },
      title: "Florida Man Accused of Slamming Dog, Then Headbutting a Patrol Car",
      description:
        "Florida Man allegedly slams a small dog to the ground, then headbutts a patrol car while resisting arrest.",
      fullStory:
        "Christopher Stanley, 39, allegedly slammed a small dog to the ground outside a Brevard County tiki bar while intoxicated. When deputies responded, he resisted, made threats, and headbutted a patrol car during his arrest. He was already on probation for stalking at the time. Stanley was charged with animal cruelty, resisting with violence, threats to law enforcement, disorderly intoxication, and criminal mischief.",
      contentNote: "This incident involved real harm to an animal.",
      source: "KATV",
      sourceUrl:
        "https://katv.com/news/nation-world/bodycam-florida-man-accused-of-slamming-dog-headbutting-patrol-car-tiki-bar-brevard-county-sheriffs-office-jail-august-30-2025",
      photo: { src: "/photos/dog-slam-headbutt-patrol-car.jpg", credit: "KATV" },
    },
    {
      id: "counterfeit-passport-check-fraud",
      date: "August 18, 2023",
      year: "2023",
      month: "August",
      day: "18",
      city: "Melbourne",
      score: 51,
      rubric: { absurdity: 14, humor: 7, floridaFactor: 9, unexpectedness: 11, headlineQuality: 5, sourceQuality: 5 },
      title: "Florida Man Sentenced for Counterfeit Passport Check-Cashing Scheme",
      description:
        "Florida Man sentenced to federal prison for a counterfeit passport check-cashing scheme using stolen identities.",
      fullStory:
        "Robert Allen Naber of Melbourne obtained counterfeit U.S. passport cards bearing stolen identities purchased on the dark web, then used them along with stolen bank information to cash forged checks across multiple states. He was sentenced to 48 months in federal prison, to run consecutively with two Iowa state sentences for similar conduct.",
      contentNote:
        "This is a serious identity-theft and fraud case involving real victims, not a lighthearted incident.",
      source: "U.S. Department of Justice",
      sourceUrl: "https://www.justice.gov/usao-wdmi/pr/2023_0818_Naber",
    },
    {
      id: "fentanyl-drone-federal-prisons",
      date: "August 29, 2025",
      year: "2025",
      month: "August",
      day: "29",
      city: "Eustis",
      score: 64,
      rubric: { absurdity: 20, humor: 9, floridaFactor: 11, unexpectedness: 13, headlineQuality: 6, sourceQuality: 5 },
      title: "Florida Man Indicted for Flying Fentanyl Into Federal Prisons by Drone",
      description:
        "Florida Man indicted for conspiring with inmates to smuggle fentanyl into federal prisons using a drone.",
      fullStory:
        "James Key III, 45, of Eustis, was indicted on a federal charge of conspiracy to distribute fentanyl after prosecutors said he conspired with Federal Bureau of Prisons inmates between December 2024 and August 2025 to smuggle fentanyl and contraband cellphones into prisons in California, Florida, and South Carolina. Key and his co-conspirators applied fentanyl to paper, wrapped it in synthetic grass, and delivered it by drone. He faces up to 20 years in federal prison if convicted.",
      contentNote:
        "This is a serious federal drug-trafficking case, not a lighthearted incident.",
      source: "U.S. Department of Justice",
      sourceUrl:
        "https://www.justice.gov/usao-edca/pr/florida-man-indicted-conspiring-distribute-fentanyl-federal-prisons-drone",
    },
    {
      id: "sprinklers-disabled-children-bus-stop",
      date: "August 17, 2025",
      year: "2025",
      month: "August",
      day: "17",
      city: "Ocala",
      score: 54,
      rubric: { absurdity: 17, humor: 6, floridaFactor: 11, unexpectedness: 11, headlineQuality: 5, sourceQuality: 4 },
      title: "Florida Man Rigs Sprinklers to Spray Disabled Children at School Bus Stop",
      description:
        "Florida Man allegedly rigs his sprinklers to spray disabled children waiting for their school bus.",
      fullStory:
        "Antonio Roman, 61, allegedly used surveillance cameras to track when a school bus picked up disabled children in his Ocala neighborhood, then remotely triggered his sprinkler system to spray them twice a day for months, upset that the bus stop used part of his driveway for a wheelchair ramp. A parent began dressing the children in swimsuits for protection before deputies caught him in the act. He was charged with stalking and battery on a disabled person.",
      contentNote:
        "This incident involved deliberate targeting of disabled children, not just eccentric behavior.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2025/08/19/florida-man-arrested-after-using-sprinklers-to-spray-disabled-children-deputies-say/",
      photo: { src: "/photos/sprinklers-disabled-children-bus-stop.jpg", credit: "Marion County Sheriff's Office" },
    },
    {
      id: "walmart-tiktok-dog-bed",
      date: "January 13, 2026",
      year: "2026",
      month: "January",
      day: "13",
      city: "Englewood",
      score: 82,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 14, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title:
        "Florida Man Tries to Spend the Night in a Closed Walmart for a TikTok Challenge, Found Hiding in the Dog Bed Section",
      description:
        "Florida Man allegedly tries to stay overnight inside a closed Walmart for a TikTok challenge and gets caught hiding in the dog bed aisle.",
      fullStory:
        "Charlotte County deputies responded to a reported burglary at a Walmart on McCall Road in Englewood just after 11 p.m. on January 13, 2026, after a caller reported a man livestreaming from inside the closed store. Deputies found 18-year-old Isaac Hurley in the dog bed section; he said he'd entered around 10:15 p.m. planning to stay overnight to complete a TikTok challenge and earn money from the views. Deputies also noted he'd unwrapped an iPhone charger while inside. Hurley was arrested on charges of burglary of an occupied structure and petit theft and bonded out for $1,500.",
      source: "Charlotte County Sheriff's Office / FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/tiktok-challenge-lands-florida-man-jail-trying-spend-night-walmart-after-closed-ccso",
      photo: { src: "/photos/walmart-tiktok-dog-bed.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "prison-costume-dui-halloween",
      date: "October 31, 2025",
      year: "2025",
      month: "October",
      day: "31",
      city: "Port St. Lucie",
      score: 82,
      rubric: { absurdity: 20, humor: 23, floridaFactor: 12, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Arrested for DUI on Halloween While Dressed as a Prison Inmate",
      description:
        "Florida Man leaving a Halloween party dressed as a prison inmate gets arrested for DUI, already dressed the part.",
      fullStory:
        "Port St. Lucie police pulled over 18-year-old Jimmie Glover in the early hours of October 31, 2025, as he drove home from a Halloween party still wearing his costume: a black-and-white striped prison inmate outfit. Glover failed field sobriety tests and was arrested for DUI. The department posted the bodycam footage on social media with the caption, 'Locked up inmate Halloween costume was already dressed for arrest!'",
      source: "Port St. Lucie Police Department / WFLA",
      sourceUrl:
        "https://www.wfla.com/news/florida/florida-man-wearing-inmate-halloween-costume-charged-with-dui/",
      photo: { src: "/photos/prison-costume-dui-halloween.jpg", credit: "WFLA" },
    },
    {
      id: "greased-up-naked-debary-burglar",
      date: "April 7, 2023",
      year: "2023",
      month: "April",
      day: "7",
      city: "DeBary",
      score: 90,
      rubric: { absurdity: 24, humor: 22, floridaFactor: 16, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Naked, Grease-Covered Florida Man Evades Deputies via Pool and Trampoline",
      description:
        "A naked Florida man covered in wheel-bearing grease and peppermint oil breaks into two homes, then tries to escape deputies by jumping in a pool and onto a trampoline.",
      fullStory:
        "Volusia County deputies responded to a burglary in progress on Highbanks Road in DeBary around 2 a.m. on April 7, 2023, and found that 34-year-old Blake Tokman had smashed a window to break into one home before breaking into a second. Bodycam video showed Tokman, naked and covered in wheel-bearing grease, peppermint oil, and his own blood, running from deputies, diving into a backyard pool, then climbing out and jumping onto a trampoline before he was taken into custody. He was charged with two counts of burglary of an occupied dwelling, battery on a law enforcement officer, resisting arrest with violence, and criminal mischief.",
      contentNote:
        "During the struggle to arrest Tokman, one deputy sustained a laceration to his arm.",
      source: "WFTV / Volusia County Sheriff's Office",
      sourceUrl:
        "https://www.wftv.com/news/local/man-covered-grease-blood-peppermint-oil-breaks-into-homes-jumps-into-pool-onto-trampoline/E2DIP5F45NESHDHBG3G3RWEPEA/",
      photo: { src: "/photos/greased-up-naked-debary-burglar.jpg", credit: "WFTV" },
    },
    {
      id: "wet-willy-battery-charge",
      date: "August 31, 2018",
      year: "2018",
      month: "August",
      day: "31",
      city: "St. Lucie County",
      score: 68,
      rubric: { absurdity: 19, humor: 11, floridaFactor: 11, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Arrested for Giving Girlfriend a 'Wet Willy'",
      description:
        "Florida Man is charged with battery after allegedly forcing a 'wet willy' on his girlfriend during an argument.",
      fullStory:
        "Joseph Sireci, 47, was arrested in St. Lucie County in August 2018 after his girlfriend told a deputy he had been drinking and grew belligerent during an outing with her and her daughter. On the way home, she said, Sireci grabbed her arm and stuck his wet finger in her ear, giving her a 'wet willy.' Her daughter corroborated the account. Sireci, who denied being intoxicated and declined to give a statement, was charged with second-degree battery and released on a $2,500 bond.",
      contentNote:
        "This involved a real domestic battery charge: the act was forced on his girlfriend during an argument, not a lighthearted or consensual encounter.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-arrested-after-he-allegedly-gave-girlfriend-a-wet-willy-affidavit-says",
      photo: { src: "/photos/wet-willy-battery-charge.jpg", credit: "Fox News" },
    },
    {
      id: "covid-relief-lamborghini",
      date: "January 12, 2022",
      year: "2022",
      month: "January",
      day: "12",
      city: "Fort Lauderdale",
      score: 76,
      rubric: { absurdity: 20, humor: 18, floridaFactor: 13, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Uses $4 Million in COVID Relief to Buy Lamborghini",
      description:
        "Florida Man allegedly spends millions in fraudulently obtained COVID relief funds on a Lamborghini, Rolex watches, and designer clothes.",
      fullStory:
        "Valesky Barosy, 27, of Fort Lauderdale, was charged with wire fraud, money laundering, and aggravated identity theft after federal prosecutors said he submitted fraudulent Paycheck Protection Program loan applications seeking more than $4.2 million during the COVID-19 pandemic. Barosy received roughly $2.1 million in relief funds and spent it on a Lamborghini Huracán EVO, Rolex and Hublot watches, and designer clothing from Louis Vuitton, Gucci, and Chanel. He faced up to 132 years in prison if convicted on all counts.",
      source: "U.S. Secret Service",
      sourceUrl:
        "https://www.secretservice.gov/newsroom/releases/2022/01/south-florida-man-charged-covid-19-relief-fraud-buying-lamborghini-rolex",
      photo: { src: "/photos/covid-relief-lamborghini.jpg", credit: "Instagram" },
    },
    {
      id: "bra-hat-car-burglar",
      date: "July 14, 2019",
      year: "2019",
      month: "July",
      day: "14",
      city: "New Port Richey",
      score: 74,
      rubric: { absurdity: 20, humor: 18, floridaFactor: 13, unexpectedness: 12, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Wearing Nothing but Bra and Hat Burglarizes Cars",
      description:
        "Surveillance video shows a naked man wearing only a bra, sneakers, and a baseball cap burglarizing cars in a fenced parking lot.",
      fullStory:
        "Pasco County deputies said a man wearing nothing but a black sports bra, sneakers, and a baseball cap was caught on surveillance video climbing into a fenced parking lot and burglarizing several company vehicles at U.S. Water Services Corporation in New Port Richey. The man left drug paraphernalia at the scene and remained unidentified; deputies released the surveillance images publicly in hopes someone would recognize him.",
      source: "WFLA",
      sourceUrl:
        "https://www.wfla.com/news/pasco-county/naked-florida-man-wearing-bra-burglarizes-several-cars-in-new-port-richey-parking-lot/",
      photo: { src: "/photos/bra-hat-car-burglar.jpg", credit: "WFLA" },
    },
    {
      id: "carjacker-cant-drive-stick",
      date: "July 16, 2019",
      year: "2019",
      month: "July",
      day: "16",
      city: "Orlando",
      score: 82,
      rubric: { absurdity: 21, humor: 20, floridaFactor: 14, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Carjacker Arrested Because He Couldn't Drive Stick",
      description:
        "A carjacking attempt on an elderly man falls apart after the suspect realizes he can't operate a manual transmission.",
      fullStory:
        "Deputies said 25-year-old Jaelyn Alexander tried to carjack an elderly man at the intersection of East Colonial Drive and Dean Road in Orange County just before noon. Once inside, Alexander couldn't get the manual-transmission car moving and jumped out, then stole a second vehicle instead. He was arrested a short time later and charged with carjacking, grand theft, and battery on a victim over 65. The elderly victim told deputies he believed the stall was because Alexander didn't know how to drive a stick shift.",
      source: "CNN",
      sourceUrl:
        "https://www.cnn.com/2019/07/18/us/florida-man-arrested-carjacking-stick-shift-trnd",
      photo: { src: "/photos/carjacker-cant-drive-stick.jpg", credit: "CNN" },
    },
    {
      id: "dog-was-driving",
      date: "October 7, 2015",
      year: "2015",
      month: "October",
      day: "7",
      city: "Bradenton",
      score: 78,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 14, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Pulled Over During Traffic Stop Claims Dog Was Driving",
      description:
        "A DUI suspect tells deputies his dog, not him, was actually behind the wheel of the car.",
      fullStory:
        "Manatee County deputies chased down 26-year-old Reliford Cooper III after clocking him speeding around 7:45 p.m. As he was being handcuffed on suspicion of DUI with damage to a person or property, Cooper told deputies, 'I wasn't driving that car.' Pressed for an explanation, he elaborated: 'My dog was driving that car.' There was no dog in the vehicle.",
      source: "HuffPost",
      sourceUrl:
        "https://www.huffingtonpost.com/entry/reliford-cooper-dog-driving-car_us_561bbe80e4b0e66ad4c87505",
      photo: { src: "/photos/dog-was-driving.jpg", credit: "Manatee County Sheriff's Office" },
    },
    {
      id: "forklift-tired-of-walking",
      date: "June 25, 2017",
      year: "2017",
      month: "June",
      day: "25",
      city: "Port Orange",
      score: 76,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 13, unexpectedness: 11, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Steals Forklift Because He Was Tired of Walking",
      description:
        "Florida Man caught driving a stolen forklift says he took it because he was tired of walking, and it wasn't his first time.",
      fullStory:
        "Port Orange police approached 43-year-old Bradley Barefoot (who was, fittingly, barefoot) after spotting him driving a stolen forklift worth roughly $38,000. He initially claimed he thought it was equipment stolen from his boss in Alabama, then admitted he took it because he noticed the keys left in the ignition and was tired of walking. He was found parked in a handicap spot with a mattress loaded on the forklift. It was Barefoot's second forklift theft with the same excuse. He'd taken one from behind a Daytona Beach Best Buy the year before. He was charged with grand theft.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/strange-florida/2017/06/29/florida-man-tired-of-walking-steals-forklift-police-say/",
      photo: { src: "/photos/forklift-tired-of-walking.jpg", credit: "ClickOrlando" },
    },
    {
      id: "naked-school-vandal-24hrs",
      date: "May 25, 2020",
      year: "2020",
      month: "May",
      day: "25",
      city: "Miramar",
      score: 79,
      rubric: { absurdity: 22, humor: 19, floridaFactor: 12, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Naked Florida Man Spends 24 Hours Vandalizing School",
      description:
        "A man breaks into a high school and spends nearly a full day smashing computers and flooding hallways while completely nude.",
      fullStory:
        "Miramar police said 21-year-old Matthew Crandall broke into Miramar High School around 7 a.m. and spent the next 24 hours inside, naked, smashing computers, destroying classrooms, and flooding hallways. The rampage caused more than $100,000 in damage before Crandall, of North Fort Myers, was arrested and charged with burglary and criminal mischief.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/trending/naked-florida-man-spent-24-hours-vandalizing-school-police-say/O22V4K6C7VDLBJZFQ6YCROB5GY/",
      photo: { src: "/photos/naked-school-vandal-24hrs.jpg", credit: "WFTV" },
    },
    {
      id: "diaper-monkey-car-theft",
      date: "June 8, 2018",
      year: "2018",
      month: "June",
      day: "8",
      city: "Holiday",
      score: 88,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 15, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Drives Stolen Car into Ditch with Diaper-Wearing Monkey Attached to Him",
      description:
        "A man is arrested for driving a stolen car into a ditch, with a diaper-wearing pet monkey clinging to his shirt the whole time.",
      fullStory:
        "Pasco County deputies arrested 24-year-old Cody Blake Hesson in Holiday after he drove a stolen vehicle into a ditch and tried to run. When deputies caught up to him, his pet capuchin monkey, named Monk and wearing a diaper, was still clinging to his shirt. Hesson had no permit for the animal and faced additional charges on top of auto theft; deputies had to separate him from Monk, who was confiscated, before the two shared a goodbye hug.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/monkey-in-diaper-found-clinging-to-florida-man-in-stolen-car-police-say/765770525/",
      photo: { src: "/photos/diaper-monkey-car-theft.jpg", credit: "WFTV" },
    },
    {
      id: "wears-womans-clothes-asks-drink",
      date: "May 29, 2019",
      year: "2019",
      month: "May",
      day: "29",
      city: "Jacksonville",
      score: 72,
      rubric: { absurdity: 19, humor: 17, floridaFactor: 12, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Breaks into Woman's Home, Wears Her Clothes, Asks Her for a Drink",
      description:
        "A man fleeing police breaks into a 77-year-old woman's home, changes into her clothes to hide from officers, then casually asks for a drink.",
      fullStory:
        "Jacksonville Sheriff's Office investigators said 37-year-old Kristopher Patterson, being chased by an officer over a robbery, broke into a 77-year-old woman's home and changed into her clothing to avoid being identified. When the homeowner found him, Patterson told her he was hiding from police and asked if he could have a drink from her fridge. He then took her purse and car keys and fled in her Cadillac, which he was later found slumped over the wheel of in a Walmart parking lot on Philips Highway. He was charged with burglary of an occupied dwelling, carjacking, petit theft, and resisting an officer without violence.",
      source: "News4Jax",
      sourceUrl:
        "https://www.news4jax.com/news/2019/05/29/police-burglar-dressed-as-woman-took-her-cadillac-drove-to-walmart/",
      photo: { src: "/photos/wears-womans-clothes-asks-drink.jpg", credit: "News4Jax" },
    },
    {
      id: "mcdonalds-railing-dance",
      date: "June 11, 2019",
      year: "2019",
      month: "June",
      day: "11",
      city: "Naples",
      score: 77,
      rubric: { absurdity: 21, humor: 20, floridaFactor: 12, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Naked Florida Man Dances at McDonald's, Tries to Have Sex with Railing",
      description:
        "A man strips naked in a Naples McDonald's, performs a 'strange dance,' and appears to try to have relations with a railing.",
      fullStory:
        "Collier County deputies responded to a Naples McDonald's on Tamiami Trail East after witnesses reported a man taking off his clothes and dancing strangely, appearing to try to have sexual contact with a railing. The man was identified as 62-year-old John Francis Morgan, who had been warned the night before to stay away from the restaurant after a prior trespass warning. He was arrested and charged with trespass on property other than a structure.",
      source: "Newsweek",
      sourceUrl:
        "https://www.newsweek.com/florida-man-naked-strange-dance-mcdonalds-sex-railing-1443522",
      photo: { src: "/photos/mcdonalds-railing-dance.jpg", credit: "Newsweek" },
    },
    {
      id: "dunkin-donuts-restaurant-chairs",
      date: "June 8, 2019",
      year: "2019",
      month: "June",
      day: "8",
      city: "Naples",
      score: 66,
      rubric: { absurdity: 16, humor: 17, floridaFactor: 10, unexpectedness: 10, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Goes to Restaurant, Stands on Chairs, Flips Off Customers, Tells Cops to Go to Dunkin' Donuts",
      description:
        "A disorderly man standing on chairs and cursing at diners tells the deputies who arrive to instead go get Dunkin' Donuts.",
      fullStory:
        "The manager of Latino America Restaurant in Naples told Collier County deputies that 55-year-old John Toddy slammed the outdoor menu sign, then went inside, stood on chairs, and stuck his middle finger up at patrons while shouting and cursing. When deputies arrived, Toddy, described as having bloodshot, watery eyes and slurred speech, told them to 'get back in your car and go to Dunkin' Donuts.' He was charged with disorderly intoxication.",
      source: "WINK News",
      sourceUrl:
        "https://www.winknews.com/2019/06/09/florida-man-disrupts-restaurant-tells-officers-go-to-dunkin-donuts/",
      photo: { src: "/photos/dunkin-donuts-restaurant-chairs.jpg", credit: "WINK News" },
    },
    {
      id: "cocaine-on-nose",
      date: "June 9, 2019",
      year: "2019",
      month: "June",
      day: "9",
      city: "Hillsborough County",
      score: 66,
      rubric: { absurdity: 15, humor: 18, floridaFactor: 10, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man with Cocaine on His Nose Tells Cops It's Not His",
      description:
        "A passenger with visible white powder around his nose insists to deputies that the cocaine isn't his.",
      fullStory:
        "A Hillsborough County deputy pulled over a car around 4:30 a.m. and noticed a white powdery substance around the nose of 20-year-old passenger Fabricio Tueros Jimenez, which field-tested positive for cocaine. A search also turned up 250 grams of marijuana and 13 Xanax pills in a backpack. Despite the powder on his face, Jimenez told deputies the cocaine was not his.",
      source: "Newsweek",
      sourceUrl:
        "https://www.newsweek.com/florida-man-tells-deputies-cocaine-his-nose-not-his-police-say-1443272",
      photo: { src: "/photos/cocaine-on-nose.jpg", credit: "Newsweek" },
    },
    {
      id: "excavator-walmart-crash",
      date: "September 11, 2023",
      year: "2023",
      month: "September",
      day: "11",
      city: "Gainesville",
      score: 83,
      rubric: { absurdity: 23, humor: 19, floridaFactor: 14, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Steals Excavator, Goes for Joyride, Crashes into Walmart",
      description:
        "A man hot-wires a construction excavator, plows it through several buildings, and finally crashes it into a Walmart loading dock.",
      fullStory:
        "Gainesville police said 47-year-old Jesse Charles Smith hot-wired an excavator from a worksite on Southwest 47th Street and went on a rampage, smashing into buildings at a nearby storage facility before driving the machine into the loading dock wall of a Walmart at Butler Plaza. He then climbed out of the cab and entered the store carrying a machete. The damage was estimated at more than $2 million. Smith, who admitted to being on drugs, was later sentenced to 10 years in prison followed by 10 years of probation.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/suspect-plows-through-florida-walmart-with-stolen-excavator-police",
      photo: { src: "/photos/excavator-walmart-crash.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "street-sweeper-theft",
      date: "September 27, 2023",
      year: "2023",
      month: "September",
      day: "27",
      city: "Ocala",
      score: 74,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 12, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Steals Employer's Street Sweeper to Clean Streets for Another Company",
      description:
        "A former lawn-care employee, denied use of his old boss's street sweeper, steals it anyway to do a job for a competitor.",
      fullStory:
        "A Marion County lawn-care business owner reported his street sweeper stolen from a shop on Northeast 150th Avenue. Deputies identified the suspect as 29-year-old Kevin Rodriguez Aponte, a former employee who had left the company about six months earlier after a dispute over him taking contracts to start his own business. Aponte had called the day before asking to borrow the street sweeper and was refused. In a post-Miranda interview, he admitted he didn't have permission but needed it for a job in Ocala and planned to return it. He was charged with grand theft of a motor vehicle.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-arrested-for-borrowing-ex-employers-street-sweeper-to-do-a-job-with-competing-company-deputies",
      photo: { src: "/photos/street-sweeper-theft.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "trump-trillion-dollars",
      date: "September 9, 2019",
      year: "2019",
      month: "September",
      day: "9",
      city: "Fort Walton Beach",
      score: 80,
      rubric: { absurdity: 21, humor: 19, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Smashes 20 Car Windows, Says Trump Owes Him 1 Trillion Dollars",
      description:
        "A homeless man goes on a window-smashing spree through a hotel parking lot and offers an extraordinary explanation.",
      fullStory:
        "Okaloosa County deputies arrested 30-year-old Justin James Wilson after he used rocks and a belt buckle to smash the windows of at least 20 cars parked at a Holiday Inn Resort on Okaloosa Island, causing roughly $30,000 in damage. When confronted, Wilson admitted to breaking the windows, telling deputies: 'Take me to jail. I did it because Donald Trump owes me one trillion dollars and these vehicles belong to the mafia.' He faced 14 felony and six misdemeanor counts of criminal mischief.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-smashed-windows-trump-trillion-dollars",
      photo: { src: "/photos/trump-trillion-dollars.jpg", credit: "Fox News" },
    },
    {
      id: "breakfast-break-in",
      date: "September 3, 2019",
      year: "2019",
      month: "September",
      day: "3",
      city: "Safety Harbor",
      score: 79,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 12, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Breaks into Home, Cooks Breakfast, Tells Owner to 'Go Back to Sleep'",
      description:
        "A homeowner wakes up before dawn to find a stranger cooking himself breakfast in the kitchen, who calmly tells him to go back to bed.",
      fullStory:
        "A Safety Harbor resident told Pinellas County deputies he woke up after 4 a.m. to find 19-year-old Gavin Crim, a Marine, cooking and eating a meal in his kitchen after entering through an unlocked rear door. When the homeowner confronted him, Crim told him to 'go back to sleep.' Crim fled into a wooded, swampy area when the resident called 911 but was tracked down by deputies nearby. He was charged with burglary of an occupied dwelling and released on a $1,000 bond.",
      source: "Tampa Bay Times",
      sourceUrl:
        "https://www.tampabay.com/news/florida/2019/09/09/florida-man-breaks-into-home-cooks-meal-tells-owner-go-back-to-sleep/",
      photo: { src: "/photos/breakfast-break-in.jpg", credit: "Tampa Bay Times" },
    },
    {
      id: "booty-patrol-truck",
      date: "October 29, 2023",
      year: "2023",
      month: "October",
      day: "29",
      city: "DeSoto County",
      score: 79,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 14, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Gets Citation for 'Booty Patrol' Truck",
      description:
        "A driver is cited after deputies determine his 'Booty Patrol' truck, complete with flashing red and blue lights, too closely resembles a Border Patrol vehicle.",
      fullStory:
        "DeSoto County deputies spotted a white Chevy Silverado with a green stripe, the words 'Booty Patrol' on the back, and red and blue flashing lights on the grille at the Mosaic Arena. When a deputy approached, the driver, later identified as Gabriel Luviano-Renteria, turned off the lights and drove away. He was cited under a law banning vehicles from displaying lights that too closely resemble law enforcement lights, and additional charges of impersonating law enforcement and obstructing police followed weeks later.",
      source: "NBC News",
      sourceUrl:
        "https://www.nbcnews.com/news/us-news/driver-booty-patrol-truck-resembled-border-patrol-cited-florida-rcna123262",
      photo: { src: "/photos/booty-patrol-truck.jpg", credit: "NBC News" },
    },
    {
      id: "rental-car-uber",
      date: "October 24, 2023",
      year: "2023",
      month: "October",
      day: "24",
      city: "Polk County",
      score: 71,
      rubric: { absurdity: 17, humor: 18, floridaFactor: 11, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Stops Paying for Rental Car, Uses It to Give Uber Rides",
      description:
        "An Uber driver keeps a stolen rental car running nonstop for three weeks straight to dodge the remote shutoff device after he stopped making payments.",
      fullStory:
        "Polk County deputies stopped 27-year-old Elijah Mills, of Maitland, on U.S. 27 in Davenport while he was giving an Uber ride to a couple visiting from the United Kingdom for their upcoming wedding. Deputies said Mills had rented the Chevrolet Equinox, stopped making payments, and then kept the vehicle running nonstop for three weeks to avoid a remote shutoff device the rental company could trigger. Mills acknowledged the company had been calling him daily. He was booked on charges of grand theft motor vehicle and driving with a suspended license.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2023/10/26/florida-uber-driver-kept-stolen-rental-car-running-for-3-weeks-to-avoid-payments-deputies-say/",
      photo: { src: "/photos/rental-car-uber.jpg", credit: "ClickOrlando" },
    },
    {
      id: "naked-asleep-punches-cop",
      date: "October 24, 2023",
      year: "2023",
      month: "October",
      day: "24",
      city: "Delray Beach",
      score: 57,
      rubric: { absurdity: 17, humor: 8, floridaFactor: 10, unexpectedness: 11, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Found Drunk, Naked and Asleep Outside, Punches Cop Who Wakes Him",
      description:
        "A naked man passed out face-down in an intersection wakes up and immediately punches the officer trying to help him.",
      fullStory:
        "Delray Beach police found 28-year-old Edward Tuttle lying naked and unconscious, face-down in the grass of an intersection. As an officer shook him awake, Tuttle stood up and, without warning, punched the officer in the nose. He was tased and taken into custody, still naked, and later admitted he had been drunk.",
      contentNote:
        "This incident involved a real injury: a police officer was punched in the face.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/edward-tuttle-naked-drunk-man-punched-cop-intoxicated-lying-face-down-battery-delray-beach-police-department-officer-florida-october-24-2023",
      photo: { src: "/photos/naked-asleep-punches-cop.jpg", credit: "CBS12" },
    },
    {
      id: "hatchet-spilled-beer",
      date: "October 23, 2023",
      year: "2023",
      month: "October",
      day: "23",
      city: "Escambia County",
      score: 52,
      rubric: { absurdity: 16, humor: 6, floridaFactor: 10, unexpectedness: 10, headlineQuality: 6, sourceQuality: 4 },
      title: "Florida Man Hits Other Florida Man in Head with Hatchet Over Spilled Beer",
      description:
        "A dispute over a spilled beer inside a tent leads a man to grab a hatchet and swing it at the person he blamed.",
      fullStory:
        "Escambia County deputies responded to a report of an armed disturbance near tents by a La Quinta Inn on North Davis Highway. Deputies said 56-year-old Danny Tharp accused another man of spilling his beer inside Tharp's tent, then grabbed a hatchet and swung it wildly at him, striking him several times. The victim escaped bleeding from his eye and mouth and found deputies nearby. Tharp was arrested and charged with attempted homicide.",
      contentNote:
        "This incident involved a real injury: the victim was struck in the head with a hatchet and left bleeding.",
      source: "WFLA",
      sourceUrl:
        "https://www.wfla.com/news/florida/florida-man-hits-another-in-the-face-with-a-hatchet-over-spilled-beer-deputies/",
      photo: { src: "/photos/hatchet-spilled-beer.jpg", credit: "WFLA" },
    },
    {
      id: "bucs-jersey-police-impersonator",
      date: "October 22, 2023",
      year: "2023",
      month: "October",
      day: "22",
      city: "Sumter County",
      score: 79,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 14, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man in Bucs Jersey Tries Pulling Over Cars, Arrested for Impersonating Police",
      description:
        "A man wearing a Buccaneers jersey rigs his truck with red and blue lights and tries to pull over other drivers on I-75.",
      fullStory:
        "A Florida Highway Patrol trooper was alerted to a red GMC Sierra pickup trying to pull over other vehicles using flashing red and blue lights on I-75 near Bushnell. A witness said the truck aggressively motioned him to pull over before speeding off. The trooper stopped the truck and identified the driver as 62-year-old Earl Mitchell Cesario, wearing a Rob Gronkowski Buccaneers jersey. A search turned up dashboard-mounted red and blue lights wired to the cigarette lighter. Cesario was charged with false personation of officials.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/tampa-sumter-county-police-officer-impersonator-buccaneers-jersey-interstate",
      photo: { src: "/photos/bucs-jersey-police-impersonator.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "dolphin-headbutt-window",
      date: "October 15, 2023",
      year: "2023",
      month: "October",
      day: "15",
      city: "Marion County",
      score: 79,
      rubric: { absurdity: 21, humor: 20, floridaFactor: 12, unexpectedness: 13, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Headbutts Car Window, Flops Out Like a Dolphin, Says He's 'High as F--k'",
      description:
        "A man fleeing deputies at high speed crashes through a fence, headbutts his own car window open, and flops out onto the ground.",
      fullStory:
        "The Marion County Sheriff's Office said 24-year-old Tyler Fayconsolo led deputies on a chase reaching speeds up to 100 mph after leaving a Circle K, until spike strips deflated his tires and a concrete fence stopped the car. Dashcam video showed Fayconsolo headbutt the passenger window open and come 'flying out like a dolphin' before running from a K-9 officer, who caught him. At the hospital, Fayconsolo told deputies he was 'high as f***' before being booked on charges including DUI and aggravated fleeing.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/high-as-f-dash-cam-video-shows-florida-man-head-butt-car-window-flop-out-of-car-during-high-speed-chase",
      photo: { src: "/photos/dolphin-headbutt-window.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "all-gas-no-brakes-tattoo",
      date: "November 13, 2023",
      year: "2023",
      month: "November",
      day: "13",
      city: "Polk County",
      score: 76,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 13, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man with 'ALL GAS No Brakes' Neck Tattoo Crashes While Fleeing Police",
      description:
        "A man with a neck tattoo reading 'All gas, no brakes' lives up to it, crashing at high speed while fleeing a string of car burglaries.",
      fullStory:
        "Polk County deputies responded to a report of car burglaries in the Preservation Pointe neighborhood around 3:30 a.m. and spotted 37-year-old Timothy Allen Hogue and 31-year-old Rebecca Kozub in a white Cadillac. When a deputy tried to stop them, Hogue sped off and later crashed into a parked car at high speed. Sheriff Grady Judd noted Hogue has a neck tattoo reading 'All gas, no brakes.' Hogue was treated at a hospital and later admitted to the burglaries, blaming the idea on Kozub. He was charged with multiple counts of burglary, fleeing to elude, conspiracy, and drug possession.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/video-florida-man-with-all-gas-no-brakes-neck-tattoo-crashes-after-fleeing-polk-county-crime-scene",
      photo: { src: "/photos/all-gas-no-brakes-tattoo.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "fbi-haunted-house-bb-gun",
      date: "October 31, 2023",
      year: "2023",
      month: "October",
      day: "31",
      city: "Seminole",
      score: 58,
      rubric: { absurdity: 18, humor: 7, floridaFactor: 10, unexpectedness: 12, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Dressed as FBI Pistol-Whips Haunted House Host with BB Gun",
      description:
        "A man dressed as an FBI agent visiting a free haunted house strikes the host in the face with an airsoft handgun, then says he thought he was a statue.",
      fullStory:
        "Deputies said 20-year-old Ingus Schusser, wearing an FBI jacket and body armor and carrying an airsoft handgun resembling a Glock, visited a free haunted house at a Seminole home on Halloween night. Rounding a corner, he struck the 47-year-old host (who was in costume but not actively performing) in the face with the gun's handle, causing significant injury. Schusser reportedly laughed afterward and was unapologetic. He was arrested and charged with aggravated battery and possession of body armor during commission of a felony.",
      contentNote:
        "This incident involved a real injury: the victim was struck in the face and sustained significant injury.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-hits-haunted-house-host-in-eye-with-toy-gun-after-mistaken-them-for-statue-deputies",
      photo: { src: "/photos/fbi-haunted-house-bb-gun.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "dollar-general-voices",
      date: "November 13, 2023",
      year: "2023",
      month: "November",
      day: "13",
      city: "Ocala",
      score: 63,
      rubric: { absurdity: 16, humor: 15, floridaFactor: 10, unexpectedness: 11, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Robs Same Dollar General Twice, Blames Voices in His Head",
      description:
        "A man robs the same Dollar General store on back-to-back days and, when caught, blames voices in his head.",
      fullStory:
        "Marion County deputies said a Dollar General employee on West Highway 26 in Ocala recognized a man who returned to the store a day after allegedly robbing it, and tried to call 911. The man, identified as Matthew Pringle, allegedly grabbed the employee, took the phone from his hand, and knocked him to the ground before fleeing again. Pringle was arrested and told deputies he was 'hearing voices' that directed him to commit the robberies. He was charged with two counts of robbery and resisting an officer without violence.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-claims-voices-made-him-rob-dollar-general-twice-2-days-deputies",
      photo: { src: "/photos/dollar-general-voices.jpg", credit: "Fox News" },
    },
    {
      id: "27-tires-secret-government",
      date: "November 2, 2023",
      year: "2023",
      month: "November",
      day: "2",
      city: "Miami-Dade County",
      score: 74,
      rubric: { absurdity: 20, humor: 18, floridaFactor: 12, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Slashes 27 Tires, Claims He Was Sabotaged by Secret Government Exposure",
      description:
        "A man is caught on home security cameras slashing tires throughout a neighborhood, then claims in court he was targeted by the government.",
      fullStory:
        "Home security cameras captured 41-year-old Juan Pablo Ramos-Nieto walking through the Villas Del Campos community in southwest Miami-Dade County with a knife around 5 a.m., slashing tires on 17 vehicles (including a marked Homestead police cruiser) for a total of 27 slashed tires and about $6,000 in damage. In bond court, Ramos-Nieto claimed he had been exposed to 'secret government information' and was being 'demonized' by the CIA. He was charged with 27 counts of criminal mischief.",
      source: "NBC 6 South Florida",
      sourceUrl:
        "https://www.nbcmiami.com/news/local/florida-man-charged-with-27-counts-for-slashing-tires-claims-hes-being-demonized-and-was-exposed-to-government-info/3151606/",
      photo: { src: "/photos/27-tires-secret-government.jpg", credit: "NBC 6 South Florida" },
    },
    {
      id: "mclovin-motorcycle",
      date: "November 5, 2023",
      year: "2023",
      month: "November",
      day: "5",
      city: "Plant City",
      score: 78,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 14, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man in Police Chase on Motorcycle with Fake MCLOVIN License Plate",
      description:
        "A motorcyclist with a fake Hawaiian 'MCLOVIN' plate, a reference to Superbad, leads troopers on a 110 mph chase across the Gandy Bridge.",
      fullStory:
        "A Florida Highway Patrol trooper spotted 30-year-old Jessie Rivera, of Plant City, swerving between vehicles at high speed on a motorcycle displaying a fake Hawaiian tag reading 'MCLOVIN.' Rivera hit 110 mph in a posted 45 mph zone and fled from the trooper, a St. Petersburg police officer, and a Pinellas deputy before getting onto the Gandy Bridge. The chase ended when the trooper pulled Rivera off the bike, which fell on both of them and broke Rivera's foot. He was booked on a charge of fleeing law enforcement at high speed.",
      source: "WFLA",
      sourceUrl:
        "https://www.wfla.com/news/hillsborough-county/plant-city-motorcyclist-with-mclovin-plate-flees-from-officers-at-over-110-mph-fhp/",
      photo: { src: "/photos/mclovin-motorcycle.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "school-feces-frosting",
      date: "August 26, 2019",
      year: "2019",
      month: "August",
      day: "26",
      city: "Apopka",
      score: 67,
      rubric: { absurdity: 20, humor: 12, floridaFactor: 11, unexpectedness: 12, headlineQuality: 7, sourceQuality: 5 },
      title: "Nearly Naked Florida Man Breaks into School, Smears Feces and Cake Frosting Everywhere",
      description:
        "A half-naked man breaks into an elementary school and smears feces and stolen cake frosting across classrooms and hallways.",
      fullStory:
        "Seminole County deputies said 25-year-old Christian Dominic Shay broke into Bear Lake Elementary School in Apopka while half-naked and spread cake frosting and human feces across a classroom, leaving frosting and bare footprints on the floor, handprints on a window ledge, a stapler in a toilet, and a feces-covered TV remote. Detectives identified Shay through surveillance footage months later; he told them he believed he committed the offenses after smoking a marijuana blunt he suspected had been laced with an unknown substance. He was charged with petit theft, criminal mischief, exposure of sexual organs, and creating a nuisance injurious to health.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/news/2019/11/25/mostly-naked-florida-man-accused-of-spreading-feces-during-school-break-in/",
      photo: { src: "/photos/school-feces-frosting.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "walmart-ceiling-nurse",
      date: "November 19, 2019",
      year: "2019",
      month: "November",
      day: "19",
      city: "New Port Richey",
      score: 56,
      rubric: { absurdity: 18, humor: 6, floridaFactor: 10, unexpectedness: 11, headlineQuality: 7, sourceQuality: 4 },
      title: "Wal-Mart Evacuated After Florida Man Found Crawling Through Ceiling",
      description:
        "A Walmart is evacuated after a man barricades himself in a crawl space above the ceiling, and he later attacks a nurse at the hospital.",
      fullStory:
        "Pasco County deputies said William L. Harrell Jr., 47, entered a New Port Richey Walmart and asked an employee for a phone, claiming his wife was trying to kill him. He then went behind the service desk, threw a stool, barricaded himself in a communications closet, and climbed into the ceiling crawl space, prompting the store's evacuation. Deputies used a stun gun, bean bag gun, and pepper spray to get him down. At the hospital for medical clearance, Harrell punched a nurse in the face, knocked him down, and continued beating him. He was charged with aggravated assault on a law enforcement officer, business burglary, criminal mischief, disorderly conduct, resisting arrest, and battery on a nurse.",
      contentNote:
        "This incident involved a real injury: a nurse was punched, knocked down, and beaten while treating the suspect.",
      source: "Newsweek",
      sourceUrl:
        "https://www.newsweek.com/florida-man-tased-out-ceiling-walmart-1472865",
      photo: { src: "/photos/walmart-ceiling-nurse.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "meth-belly-button",
      date: "November 16, 2019",
      year: "2019",
      month: "November",
      day: "16",
      city: "Clearwater",
      score: 72,
      rubric: { absurdity: 18, humor: 18, floridaFactor: 11, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "380-Pound Florida Man Hides Meth in Belly Button",
      description:
        "A jail intake search turns up a bag of methamphetamine wedged deep inside a 380-pound man's belly button.",
      fullStory:
        "Clearwater police responded to a McDonald's after a report of a suspicious person and arrested 41-year-old Martin Skelly, of St. Petersburg, who was found with a hypodermic needle containing methamphetamine. During intake at the Pinellas County Jail, a deputy discovered a small bag of crystal powder wedged deep within the belly button cavity of Skelly, who weighed 380 pounds. He told an investigator he 'was just being dumb and not thinking.' Skelly faced two additional felony charges for introducing contraband into a correctional facility and narcotics possession.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/strange-florida/2019/11/27/florida-man-stashes-meth-deep-in-belly-button-police-say/",
      photo: { src: "/photos/meth-belly-button.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "fake-cop-pulls-over-undercover-deputy",
      date: "June 24, 2026",
      year: "2026",
      month: "June",
      day: "24",
      city: "Thonotosassa",
      score: 86,
      rubric: { absurdity: 22, humor: 21, floridaFactor: 15, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Impersonating Police Tries to Pull Over an Undercover Sheriff's Deputy",
      description:
        "A man flashing red and blue lights from his SUV tries to pull over an unmarked car on the highway, which turns out to be an undercover deputy.",
      fullStory:
        "Hillsborough County deputies said 46-year-old Nadi Jabari activated red and blue emergency lights on his black Chevrolet Suburban while following an undercover HCSO vehicle on U.S. Highway 301 North in Thonotosassa, appearing to try to pull it over. The undercover deputy alerted other units, who quickly stopped Jabari's SUV. A search turned up the active light setup, a spare light bar, and a handgun. Jabari was charged with false personation, unlawful use of a blue light, and possession of a firearm during the commission of a felony.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/fake-law-enforcement-officer-pulls-over-undercover-hillsborough-county-deputy-hcso",
      photo: { src: "/photos/fake-cop-pulls-over-undercover-deputy.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "key-west-conch-train-birthday-joyride",
      date: "July 4, 2025",
      year: "2025",
      month: "July",
      day: "4",
      city: "Key West",
      score: 90,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 17, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Marks His Birthday by Doing Meth and Stealing a Tourist Train",
      description:
        "A man celebrates his 57th birthday by sneaking onto a parked sightseeing trolley, driving off with it, and picking up random passengers downtown.",
      fullStory:
        "Key West police said 57-year-old Jonathan Patrick Winslow told a Conch Tour Train employee he used to work for the company and asked for a tour, then climbed aboard a trolley parked inside a depot building and drove off in it. Employees tracked the trolley down and told officers Winslow had picked up two random passengers downtown along the way. He was found near the Southernmost Buoy and told police he doesn't steal, he 'borrowed' the trolley, and that it was his birthday. A search after his arrest turned up a glass pipe containing methamphetamine in his swim trunks. He was charged with burglary, grand theft auto, and possession of drug paraphernalia.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-accused-taking-key-west-conch-tour-train-joyride-having-meth",
      photo: { src: "/photos/key-west-conch-train-birthday-joyride.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "vodka-spritzer-police-chase",
      date: "April 19, 2025",
      year: "2025",
      month: "April",
      day: "19",
      city: "Sebring",
      score: 80,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Offers Deputies a Vodka Spritzer Mid-Chase, Asks If They 'Had Fun'",
      description:
        "A man leading deputies on a multi-mile chase holds a stolen can of vodka spritzer out the window and offers them a drink.",
      fullStory:
        "Highlands County deputies said 39-year-old Richard Christopher Smith stole alcohol and other items from the Spring Lake Market in Sebring, then led deputies on a chase that ended in a parking lot at the Sebring Airport. Bodycam video showed Smith holding a can of Ketel One vodka spritzer out his window as he drove past a deputy, saying, 'I was just going to give you a drink, that's it.' Smith allegedly tried to ram two patrol vehicles before his tires were flattened by spike strips; he then got out smoking a cigarette and was tased. Afterward, he asked deputies, 'You guys had fun, though, right?' He faced charges including aggravated assault on law enforcement, battery on law enforcement, resisting arrest, and DUI.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-steals-alcohol-offers-deputies-vodka-spritzer-during-police-chase-officials",
      photo: { src: "/photos/vodka-spritzer-police-chase.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "peacocks-killed-cooked-spite",
      date: "September 29, 2025",
      year: "2025",
      month: "September",
      day: "29",
      city: "Hudson",
      score: 67,
      rubric: { absurdity: 19, humor: 8, floridaFactor: 14, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Kills and Cooks Neighbor's Peacocks to Spite Him for Feeding Them",
      description:
        "A man slits the throats of two pet peacocks and fries them up specifically to spite the neighbor who'd been feeding them.",
      fullStory:
        "Pasco County deputies arrested 61-year-old Craig Vogt of Hudson after he admitted to killing two pet peacocks by cutting their necks with a knife, bleeding them out, and cooking them in a frying pan. Vogt had been in an ongoing dispute with a neighbor over the neighbor feeding the birds, and left a letter in the neighbor's mailbox confessing to the killings and explaining he'd done it 'out of spite' to make his point. While being taken to jail, Vogt told deputies he planned to kill his remaining peacocks too, so no one else could take them. He was charged with aggravated animal cruelty, a third-degree felony.",
      contentNote:
        "This incident involved real harm to animals: two peacocks were killed.",
      source: "WFTV / NBC 6 South Florida / KCBY",
      sourceUrl:
        "https://www.wftv.com/news/local/florida-man-arrested-killing-pet-peacocks-neighbor-dispute-admits-cooking-them/KHOIIW3TCVBZTPXVNCPLBO2NBQ/",
      photo: { src: "/photos/peacocks-killed-cooked-spite.jpg", credit: "Fox News" },
    },
    {
      id: "spider-monkey-home-depot-attack",
      date: "July 16, 2018",
      year: "2018",
      month: "July",
      day: "16",
      city: "Okeechobee",
      score: 72,
      rubric: { absurdity: 19, humor: 14, floridaFactor: 14, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Woman Arrested After Pet Spider Monkey Attacks Home Depot Employees",
      description:
        "A woman's pet spider monkey named Spanky escapes her car and attacks two different Home Depot cashiers in separate incidents.",
      fullStory:
        "Tina Ballard, 56, kept a pet spider monkey named Spanky who twice got loose and attacked employees at a Home Depot in Okeechobee County. In May, the monkey jumped from a shopping cart and grabbed a cashier's shirt, leaving marks on her shoulder and back. The following month, Spanky attacked cashier Marilyn Howard, biting her arm, grabbing her hair, and scratching her face, leaving her bloodied. When Florida Fish and Wildlife Conservation Commission investigators went looking for Ballard, they learned she had fled to Linville Land Harbor, North Carolina, with Spanky in tow; she was arrested there and held for extradition. She faced charges including allowing a wild animal to escape, lacking required wildlife permits, failing to immunize the monkey, and felony tampering with evidence.",
      contentNote:
        "This incident involved real injury to a person: a Home Depot employee sustained bite wounds and scratches.",
      source: "Fox News / Inside Edition",
      sourceUrl:
        "https://www.foxnews.com/us/florida-woman-arrested-after-pet-spider-monkey-allegedly-attacks-home-depot-employees.amp",
      photo: { src: "/photos/spider-monkey-home-depot-attack.jpg", credit: "WPTV" },
    },
    {
      id: "bees-swarm-police-chase",
      date: "May 17, 2023",
      year: "2023",
      month: "May",
      day: "17",
      city: "Indian River County",
      score: 81,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 15, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Police Chase Ends With Deputies and Suspects Swarmed by Bees",
      description:
        "A 20-mile interstate chase ends with deputies and suspects fighting through the woods together, only for both sides to get swarmed by wild bees.",
      fullStory:
        "A Florida Highway Patrol trooper tried to pull over a silver Acura in St. Lucie County; the car fled onto I-95 and into Indian River County, with a sheriff's helicopter and Sebastian police joining a roughly 20-mile pursuit. The three occupants (Joel N. Brown, 20, Markaveli J. Butler, 20, and a 15-year-old boy) abandoned the car and ran into the woods along State Road 60, where K-9 Mako and deputies found them hiding under palmetto bushes. As deputies moved in to make the arrests, a large swarm of bees descended on the area, stinging deputies, the K-9, and the suspects alike as everyone struggled back through chest-deep mud to the road. No one suffered serious injuries from the stings, and all three were booked on felony charges of fleeing and eluding and resisting arrest without violence; Butler also had an active felony warrant and an ICE detainer.",
      source: "WPTV",
      sourceUrl:
        "https://www.wptv.com/news/treasure-coast/region-indian-river-county/bees-attack-deputies-k-9s-3-suspects-during-pursuit",
      photo: { src: "/photos/bees-swarm-police-chase.jpg", credit: "WPTV" },
    },
    {
      id: "raccoon-in-backpack-bike-stop",
      date: "June 18, 2023",
      year: "2023",
      month: "June",
      day: "18",
      city: "Clearwater",
      score: 69,
      rubric: { absurdity: 16, humor: 17, floridaFactor: 13, unexpectedness: 12, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Woman Pulled Over on Bike Found With Baby Raccoon in Her Backpack",
      description:
        "A late-night bike stop over a missing headlight turns up a meth pipe and a week-old raccoon riding along in the woman's backpack.",
      fullStory:
        "Clearwater police stopped 43-year-old Lindsay Rodewald around midnight for riding her bicycle without a headlight. During the stop, officers found a broken glass pipe with methamphetamine residue in her backpack, along with a chittering baby raccoon, believed to be about a week old, tucked inside alongside it. Rodewald told officers she'd 'forgotten' the raccoon was in there. She was charged with possession of drug paraphernalia, while the raccoon was taken to a Tampa veterinary emergency clinic to be cared for alongside other orphaned raccoons before an eventual release into the wild.",
      source: "Fox News / WSVN",
      sourceUrl:
        "https://www.foxnews.com/us/florida-woman-arrested-police-allegedly-find-meth-baby-raccoon-backpack",
      photo: { src: "/photos/raccoon-in-backpack-bike-stop.jpg", credit: "Fox News" },
    },
    {
      id: "deer-run-over-tiktok-video",
      date: "December 31, 2023",
      year: "2023",
      month: "December",
      day: "31",
      city: "Geneva",
      score: 61,
      rubric: { absurdity: 17, humor: 6, floridaFactor: 13, unexpectedness: 13, headlineQuality: 7, sourceQuality: 5 },
      title: "Florida Man Arrested for Intentionally Running Over a Deer to Film a TikTok Video",
      description:
        "A man films himself trying to run down five deer with his SUV for a social media video, connecting with just one.",
      fullStory:
        "Seminole County deputies arrested 27-year-old Clay Kinney after a video surfaced showing him swerving his Chevy Tahoe at a group of deer and posting the footage to TikTok; he managed to strike one of the five deer he targeted. Detectives recognized the SUV from the viral clip and pulled Kinney over, at which point he also admitted to driving on a suspended license. Kinney had a prior wildlife run-in in 2021, when officers responding to a crash he was in found a fawn he'd been illegally keeping in a dog box in his truck. He was charged with five counts of animal torment, one count of animal torture, and a moving traffic violation.",
      contentNote:
        "This incident involved real, intentional harm to an animal.",
      source: "Fox News / Newsweek",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-arrested-deliberately-hitting-deer-filming-tiktok-police",
      photo: { src: "/photos/deer-run-over-tiktok-video.jpg", credit: "Fox News" },
    },
    {
      id: "emu-handcuffed-highway-chase",
      date: "January 9, 2026",
      year: "2026",
      month: "January",
      day: "9",
      city: "St. Johns County",
      score: 82,
      rubric: { absurdity: 19, humor: 21, floridaFactor: 16, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Deputy 'Handcuffs' a Runaway Emu After Wild Highway Chase",
      description:
        "A veteran deputy chases down an escaped pet emu running loose on a Florida road and cuffs its legs to keep it from kicking.",
      fullStory:
        "St. Johns County deputies responded to calls about a large bird running loose on County Road 13 on January 9, 2026, and found an emu that had wandered more than a mile from its owner's property. Corporal Tommy Keisler, a 25-year veteran of the sheriff's office, cornered the bird, which kicked at him repeatedly with its powerful talons and tried to flee before he lassoed it and cuffed its legs together to keep it under control. 'In my 25 years, I've never handcuffed an emu. This is definitely a new one,' Keisler said afterward, joking that all charges against the bird had been dropped. The emu was uninjured and reunited with its owners; bodycam footage of the chase went viral.",
      source: "CBS 12 / First Coast News",
      sourceUrl:
        "https://cbs12.com/news/local/never-handcuffed-an-emu-florida-deputies-chase-down-feathered-fugitive-bodycam-funny-bodycam-watch-st-johns-county-florida-news-video-january-14-2026",
      photo: { src: "/photos/emu-handcuffed-highway-chase.jpg", credit: "CBS12" },
    },
    {
      id: "poops-on-dead-possum-rush-hour",
      date: "November 17, 2023",
      year: "2023",
      month: "November",
      day: "17",
      city: "Clearwater",
      score: 69,
      rubric: { absurdity: 18, humor: 16, floridaFactor: 12, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Arrested for Defecating on a Dead Possum During Rush Hour",
      description:
        "A man is caught squatting over a dead possum in the middle of a busy intersection, in full view of rush-hour traffic.",
      fullStory:
        "A Clearwater police officer patrolling near Belcher Road and Willow Tree Trail around 5:20 p.m. on November 17, 2023, spotted 45-year-old Rudy Wilcox, who had no listed address, defecating on a dead possum with his pants down in full view of passing rush-hour traffic. When questioned after being read his Miranda rights, Wilcox denied it, telling the officer he 'doesn't see straight,' but police said physical evidence at the scene corroborated what they'd witnessed. Wilcox was arrested and booked into the Pinellas County Jail on a charge of exposure of sexual organs.",
      source: "FOX 35 Orlando / Law & Crime",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-arrested-for-pooping-on-dead-possum-on-street-during-rush-hour-police-say",
      photo: { src: "/photos/poops-on-dead-possum-rush-hour.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "kiss-refusal-shooting-granny",
      date: "March 21, 2011",
      year: "2011",
      month: "March",
      day: "21",
      city: "Fort McCoy",
      score: 87,
      rubric: { absurdity: 23, humor: 21, floridaFactor: 16, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "92-Year-Old Florida Woman Fires Gun at Neighbor's House After He Refuses to Kiss Her",
      description:
        "A 92-year-old woman opens fire on her neighbor's house after he won't give her a kiss.",
      fullStory:
        "Marion County deputies said 92-year-old Helen Staudinger showed up at neighbor Dwight Bettner's home in Fort McCoy on March 21, 2011, and refused to leave until he gave her a kiss. When the 53-year-old Bettner said no, Staudinger left angry, then returned with a semi-automatic pistol. She had intended to shoot Bettner's car, 'that he loved so much,' but missed and instead fired four shots at his house. One bullet came through a window while Bettner was on the phone with his father, showering him with glass but not striking him. Staudinger was arrested and charged with aggravated assault with a deadly weapon and shooting into a dwelling.",
      source: "Reuters / NBC News",
      sourceUrl:
        "https://www.nbcnews.com/id/wbna42221634",
    },
    {
      id: "mcnuggets-911-call",
      date: "February 28, 2009",
      year: "2009",
      month: "February",
      day: "28",
      city: "Fort Pierce",
      score: 82,
      rubric: { absurdity: 20, humor: 22, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Woman Calls 911 Three Times Over McDonald's Running Out of McNuggets",
      description:
        "A woman dials 911 three separate times after a McDonald's runs out of Chicken McNuggets and won't give her a refund.",
      fullStory:
        "Latreasa Goodman, 27, of Fort Pierce, called 911 three times on February 28, 2009, after a McDonald's on U.S. 1 told her they'd run out of Chicken McNuggets and refused to refund the $4.20 she'd already paid. 'This is an emergency,' she told the dispatcher on one call. 'If I would have known they didn't have McNuggets, I wouldn't have given my money, and now she wants to give me a McDouble, but I don't want one.' Police cited Goodman for misuse of the 911 system, a misdemeanor. A McDonald's spokesman later said she should have gotten her refund and sent her a gift card for a free meal.",
      source: "NBC News (AP)",
      sourceUrl:
        "https://www.nbcnews.com/id/wbna29498350",
      photo: { src: "/photos/mcnuggets-911-call.jpg", credit: "St. Lucie County Sheriff's Office" },
    },
    {
      id: "snakes-tortoises-in-underwear",
      date: "August 25, 2011",
      year: "2011",
      month: "August",
      day: "25",
      city: "Miami",
      score: 82,
      rubric: { absurdity: 22, humor: 20, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Man Caught Smuggling Baby Pythons and Tortoises in His Underwear at Miami Airport",
      description:
        "TSA officers at Miami International Airport find live baby snakes and tortoises hidden in a traveler's underwear.",
      fullStory:
        "Simon Turola Borges, a 30-year-old Brazilian national, was pulled aside by TSA officers at Miami International Airport on August 25, 2011, after a body scanner flagged him ahead of a flight home. Officers found two hatchling pythons wrapped in pantyhose in his cargo pants pockets, and when he pulled back the waistband of his underwear, more nylon-wrapped snakes and tortoises fell out. In total, agents recovered three ball pythons, three carpet pythons, one children's python, one Indian star tortoise, and two leopard tortoises, all several-week-old hatchlings protected under international wildlife trade law. Borges pleaded guilty to smuggling and was sentenced to time served, two years of supervised release, and a $400 fine paid to the Miami Science Museum.",
      source: "U.S. Department of Justice",
      sourceUrl:
        "https://www.justice.gov/archive/usao/fls/PressReleases/2011/110914-04.html",
      photo: { src: "/photos/snakes-tortoises-in-underwear.jpg", credit: "TSA" },
    },
    {
      id: "whale-tail-for-soup",
      date: "September 2, 2010",
      year: "2010",
      month: "September",
      day: "2",
      city: "Delray Beach",
      score: 74,
      rubric: { absurdity: 19, humor: 18, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Cuts Tail Off Dead Whale on Beach, Planned to Eat It",
      description:
        "A man fishing at dawn finds a dead whale washed ashore and cuts off its tail to take home and cook.",
      fullStory:
        "Chris Hogan, 60, was fishing for blue crabs at dawn on September 2, 2010, when an 8-to-12-foot pygmy sperm whale washed ashore in Delray Beach. Hogan pulled out a knife and cut off the whale's tail, planning to take it home to broil or fry. A lifeguard told him that mutilating a dead whale (a federally protected marine mammal) is a crime even though the animal was already deceased, and Florida Fish and Wildlife agents took him in for questioning. 'I didn't know it was illegal,' Hogan said, adding, 'I apologize to the state of Florida.'",
      source: "WFLX / NBC Miami",
      sourceUrl:
        "https://www.wflx.com/story/13089170/whale-cut-in-half-after-washing-ashore-in-delray/",
      photo: { src: "/photos/whale-tail-for-soup.jpg", credit: "WFLX" },
    },
    {
      id: "dominos-burns-papa-johns",
      date: "October 20, 2011",
      year: "2011",
      month: "October",
      day: "20",
      city: "Lake City",
      score: 76,
      rubric: { absurdity: 20, humor: 18, floridaFactor: 12, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Domino's Managers Arrested for Burning Down Rival Papa John's",
      description:
        "Two Domino's Pizza managers are accused of torching a rival Papa John's to drum up business for their own store.",
      fullStory:
        "Lake City police said Bryan David Sullivan, 22, a general manager at a local Domino's Pizza, and Sean Everett Davidson, 23, set fire to a nearby Papa John's on October 20, 2011, causing roughly $500,000 in damage. Investigators said Sullivan was tired of watching Papa John's delivery cars drive past his store and believed that with the new competitor out of the way, business (and a bonus he stood to split with Davidson) would improve. Police said the pair built a homemade timed ignition device out of a clock, a nine-volt battery, and a golf-ball-sized amount of black powder. Both men were arrested and each charged with one count of arson.",
      source: "NBC News",
      sourceUrl:
        "https://www.nbcnews.com/id/wbna45091289",
      photo: { src: "/photos/dominos-burns-papa-johns.jpg", credit: "News4Jax" },
    },
    {
      id: "waffle-house-truck-through-wall",
      date: "August 15, 2011",
      year: "2011",
      month: "August",
      day: "15",
      city: "Panama City Beach",
      score: 62,
      rubric: { absurdity: 18, humor: 8, floridaFactor: 14, unexpectedness: 10, headlineQuality: 7, sourceQuality: 5 },
      title: "Florida Man Drives Truck Through Waffle House Trying to Run Over Wife",
      description:
        "A man calls ahead to threaten a Waffle House, then drives his truck through the building trying to hit his waitress wife.",
      fullStory:
        "Panama City Beach police said Charles Patrick O'Bryan called the Waffle House where his wife, Danielle Gibbons, worked on the evening of August 15, 2011, and told an employee he was going to 'run his truck through the building and kill everyone.' He then drove his pickup through the restaurant's wall, striking Gibbons, before getting out of the truck and brandishing a knife. A bystander subdued him using a broken piece of the building. Gibbons was hospitalized with injuries described as non-life-threatening. O'Bryan was charged with attempted murder and felony criminal mischief.",
      contentNote:
        "This incident involved a real injury and an attempted-murder charge: the man's wife was struck by his truck and hospitalized.",
      source: "HuffPost",
      sourceUrl:
        "https://www.huffpost.com/2011/08/16/charles-patrick-o-bryan-waffle-house_n_928310.html",
      photo: { src: "/photos/waffle-house-truck-through-wall.jpg", credit: "WFLX" },
    },
    {
      id: "nice-car-bro-punch",
      date: "September 1, 2024",
      year: "2024",
      month: "September",
      day: "1",
      city: "Winter Haven",
      score: 82,
      rubric: { absurdity: 21, humor: 21, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Punches Driver in the Face for Complimenting His Car",
      description:
        "A Florida man allegedly punched a stranger in the face after the man told him he liked his car.",
      fullStory:
        "Polk County deputies say John Sturgeon, 53, stopped his black Dodge Charger on Tindel Camp Road near Dundee on the evening of September 1, 2024, got out, and punched another driver in the face, after that driver had simply told him, 'Nice car, bro! I like your car!' Dashcam video of the unprovoked punch went viral locally. The Polk County Sheriff's Office issued a warrant for Sturgeon's arrest on a battery charge, and he turned himself in after the footage spread online.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/driver-allegedly-punched-in-face-after-complimenting-mans-car-black-dodge-charger-polk-county-sheriffs-office-florida-september-3-2024",
      photo: { src: "/photos/nice-car-bro-punch.jpg", credit: "CBS12" },
    },
    {
      id: "toddler-swallows-heroin-melbourne",
      date: "September 4, 2020",
      year: "2020",
      month: "September",
      day: "4",
      city: "Melbourne",
      score: 55,
      rubric: { absurdity: 15, humor: 5, floridaFactor: 13, unexpectedness: 10, headlineQuality: 7, sourceQuality: 5 },
      title: "Florida Man Charged After His Toddler Daughter Accidentally Swallows Heroin",
      description:
        "A Florida man brought his 16-month-old daughter to a fire station after she ingested heroin, then allegedly threatened the man he blamed for it.",
      fullStory:
        "Nathaniel Clay, 28, walked into a Melbourne Fire Department station on September 4, 2020, and told firefighters his 16-month-old daughter may have swallowed drugs. She was rushed to a hospital and given three doses of Narcan after a brown substance found on her clothing tested positive for heroin. Clay told investigators the girl had been exposed to the drug while visiting an acquaintance elsewhere in the city, then admitted he had pulled a gun on that person and threatened to shoot him if he told anyone what happened. Melbourne police arrested Clay and charged him with child neglect.",
      contentNote:
        "This incident involved a real child ingesting heroin and requiring emergency medical treatment: there is no comedic angle here.",
      source: "Action News Jax",
      sourceUrl:
        "https://www.actionnewsjax.com/news/trending/florida-man-charged-after-toddler-daughter-accidentally-swallows-heroin-police-say/SEHUYIKZYBB6NPJZH4VRZJM6VA/",
    },
    {
      id: "twerking-traffic-stop-rain",
      date: "September 7, 2021",
      year: "2021",
      month: "September",
      day: "7",
      city: "Inverness",
      score: 85,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 16, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Twerks for Deputies in the Rain During Traffic Stop, Gets Tased",
      description:
        "Pulled over for passing cars in a turn lane, a Florida man got out of his SUV and began twerking for deputies in a downpour.",
      fullStory:
        "Citrus County deputies pulled over Richard Wolfe, 57, of Crystal River, on State Road 44 in Inverness on September 7, 2021, after he was seen using a median and a turn lane to pass cars in the rain. Wolfe got out of his SUV, bent over, and began twerking for the deputy in the downpour, then pulled a knife from his waistband and threw it into the grass while continuing to taunt the officer for nearly 20 seconds. When he tried to walk away and then attempted to flee, deputies deployed a Taser to take him into custody. He was booked on charges of resisting an officer without violence, fleeing law enforcement, and reckless driving, and bystander video of the encounter went viral.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2021/09/10/florida-man-twerks-for-officers-during-traffic-stop-gets-tased-report-says/",
      photo: { src: "/photos/twerking-traffic-stop-rain.jpg", credit: "Citrus County Sheriff's Office" },
    },
    {
      id: "chihuahua-thrown-off-balcony",
      date: "September 8, 2024",
      year: "2024",
      month: "September",
      day: "8",
      city: "Fort Myers",
      score: 61,
      rubric: { absurdity: 18, humor: 8, floridaFactor: 12, unexpectedness: 11, headlineQuality: 7, sourceQuality: 5 },
      title: "Florida Man Accused of Throwing a Chihuahua Off a Balcony 'Like a Football'",
      description:
        "A Florida man allegedly hurled a friend's chihuahua off a balcony, leaving the dog with multiple broken bones.",
      fullStory:
        "A stranger brought a badly injured 3-year-old chihuahua named Raven to a Fort Myers animal hospital on Sunday, September 8, 2024, saying a friend had thrown the dog off a balcony 'like a football.' Lee County Sheriff's Office detectives worked overnight with help from the county's Real Time Intelligence Center to trace the dog back to her owner and identify Dalton Chad Sousa, 30, as the man accused of throwing her. Raven suffered a broken leg and a broken jaw but was expected to make a full recovery. Sousa was located and arrested the next day and charged with aggravated animal cruelty.",
      contentNote:
        "This incident involved real, serious harm to a dog, who suffered multiple broken bones.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-accused-animal-cruelty-after-throwing-chihuahua-off-balcony-like-football",
      photo: { src: "/photos/chihuahua-thrown-off-balcony.jpg", credit: "Lee County Sheriff's Office" },
    },
    {
      id: "wendys-break-in-sandwich",
      date: "September 19, 2025",
      year: "2025",
      month: "September",
      day: "19",
      city: "Boynton Beach",
      score: 83,
      rubric: { absurdity: 22, humor: 21, floridaFactor: 14, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Breaks Into Wendy's, Makes Himself a Sandwich Before Police Arrive",
      description:
        "A Florida man allegedly smashed his way into a Wendy's with a sprinkler pipe, then stopped to make himself a sandwich and pocket some chicken nuggets.",
      fullStory:
        "Boynton Beach police say Devin Driver, 28, ripped a sprinkler pipe out of the ground near a Wendy's drive-thru on Woolbright Road on September 19, 2025, used it to smash windows, then hurled a rock through the drive-thru window and climbed inside. Once in the kitchen, Driver made himself a sandwich and pocketed some chicken nuggets before officers arrived. When police tried to arrest him, he swung at them and had to be subdued with a Taser, then spat on and struck an officer while resisting. He was charged with burglary, criminal mischief, throwing a deadly missile, resisting arrest with violence, and three counts of battery on a law enforcement officer.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/armed-burglar-shatters-wendys-window-makes-sandwich-before-arrest-woolbright-road-taser-boynton-beach-police-department-september-19-2025",
      photo: { src: "/photos/wendys-break-in-sandwich.jpg", credit: "CBS12" },
    },
    {
      id: "chimichanga-out-taco-bell-fish",
      date: "May 28, 2026",
      year: "2026",
      month: "May",
      day: "28",
      city: "Flagler County",
      score: 85,
      rubric: { absurdity: 21, humor: 23, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Caught With 'Chimichanga Out' at Taco Bell Had a Pet Fish in His Backpack",
      description:
        "Deputies say a man exposed himself outside a Taco Bell in the middle of the night, then turned out to have a live pet fish swimming in his backpack.",
      fullStory:
        "Flagler County deputies responded to a Taco Bell on State Road 100 just before 1 a.m. on May 28, 2026, after employees reported what the sheriff's office jokingly described as a man with his 'chimichanga out' near a side door. Deputies identified the suspect as Brandon Irizarry, 28, who had multiple pairs of pants pulled down and initially seemed unaware officers had arrived before attempting to cover himself. He was arrested on a charge of unlawful exposure of sexual organs and held on a $5,000 bond. While inventorying his belongings, deputies discovered a live betta fish swimming in a plastic container inside his backpack. They nicknamed the fish 'Baja Blast' and transferred it to the Flagler County Humane Society, where staff said it was doing great.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/his-chimichanga-out-man-arrested-after-lewd-incident-outside-central-florida-taco-bell/L5X6PVN7URG4BCERLUJ5RXC4N4/",
      photo: { src: "/photos/chimichanga-out-taco-bell-fish.jpg", credit: "CBS12" },
    },
    {
      id: "mar-a-lago-car-wash-checkpoint",
      date: "August 25, 2026",
      year: "2026",
      month: "August",
      day: "25",
      city: "Palm Beach",
      score: 80,
      rubric: { absurdity: 21, humor: 15, floridaFactor: 17, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Woman Arrested at Closed Mar-a-Lago Checkpoint, Says She's 'Here for the Car Wash'",
      description:
        "A Florida woman allegedly drove up to a closed Secret Service checkpoint near Mar-a-Lago, turned on a hose, and told officers she was there for a car wash.",
      fullStory:
        "Palm Beach police were stationed at a closed Secret Service security checkpoint near Mar-a-Lago around 6 p.m. on August 25, 2026, when an officer saw a woman exit a gray Hyundai SUV, walk to a hose and sprinkler system in the closed lot, and turn it on. When an agent approached and questioned her, the woman, identified as Alexa Rae Scharf, 29, of Loxahatchee, allegedly said, 'I'm here for the car wash.' Scharf then fled in her SUV, driving toward officers at the checkpoint, before becoming involved in a standoff several blocks away. During her arrest, police shot and killed her pit bull after it attacked and bit an officer. Scharf faces charges including two counts of aggravated assault with a vehicle, fleeing and eluding police, and resisting an officer without violence, and was held on $16,000 bond.",
      contentNote:
        "This incident ended with police shooting and killing the woman's dog after it bit an officer: there is a real animal death here.",
      source: "WPTV",
      sourceUrl:
        "https://www.wptv.com/news/region-c-palm-beach-county/palm-beach/here-for-the-car-wash-woman-arrested-after-high-speed-chase-near-mar-a-lago-security-checkpoint",
      photo: { src: "/photos/mar-a-lago-car-wash-checkpoint.jpg", credit: "CBS12" },
    },
    {
      id: "lobster-spot-air-supply-cutoff",
      date: "July 29, 2026",
      year: "2026",
      month: "July",
      day: "29",
      city: "Miami",
      score: 75,
      rubric: { absurdity: 21, humor: 10, floridaFactor: 17, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Charged With Attempted Murder After Cutting Off Rival Diver's Air Supply Over a Lobster Spot",
      description:
        "A dispute over a coveted lobster diving spot during Florida's mini season escalated when a man allegedly jumped in the water and shut off another diver's air supply.",
      fullStory:
        "About a half-mile east of Fisher Island shortly after 7 a.m. on July 29, 2026, during Florida's annual lobster mini season, a boat allegedly driven by Michael Joseph Simpson, 51, approached another vessel at a high rate of speed and circled it several times before anchoring about 10 feet away. An argument broke out over the diving spot, and Simpson allegedly threatened to turn off the surface-supplied air system feeding an 18-year-old diver below, then jumped into the water and did exactly that. The diver's boat owner jumped in and pulled him to the surface gasping for air and disoriented, though he was not physically injured. Simpson surrendered to the Turner Guilford Knight Correctional Center and was initially charged with attempted felony murder; a judge later agreed with his defense that the charge should be reduced to second-degree attempted murder.",
      contentNote:
        "This incident involved a real attempted-murder charge and put an 18-year-old diver's life in danger underwater: there is no comedic angle to the near-drowning itself.",
      source: "NBC 6 South Florida",
      sourceUrl:
        "https://www.nbcmiami.com/news/local/man-cut-off-divers-air-supply-after-dispute-over-lobster-fishing-spot-in-miami-report-says/3842234/",
      photo: { src: "/photos/lobster-spot-air-supply-cutoff.jpg", credit: "CBS12" },
    },
    {
      id: "dating-app-drugging-black-widow",
      date: "August 27, 2026",
      year: "2026",
      month: "August",
      day: "27",
      city: "Davenport",
      score: 63,
      rubric: { absurdity: 18, humor: 8, floridaFactor: 12, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Woman Accused of Drugging Dating App Match's Drink During Argument Over a Car",
      description:
        "A Florida woman using the pseudonym 'Nala' on a dating app allegedly laced her older match's drink with benzodiazepine after an argument over a car he'd bought her.",
      fullStory:
        "Samantha Adams, 39, of Orlando, met a 69-year-old man from Haines City on a dating app while using the pseudonym 'Nala,' authorities said. After the two got into an argument about a car he had apparently purchased for her, Adams allegedly intentionally laced his drink with benzodiazepine. The victim later passed out and was hospitalized, where medical staff determined he had nearly overdosed on benzodiazepine, a drug he had not been prescribed. Adams was arrested on August 27, 2026, at the Posner Park Shopping Center in Davenport and charged with second-degree attempted murder, tampering with evidence, and possession of oxycodone, hydrocodone, and alprazolam.",
      contentNote:
        "This incident involved a real near-fatal drug overdose: there is no comedic angle here.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/trending/florida-woman-accused-drugging-man-she-met-through-dating-app/TVYF2WY63BCJLA5T6GDNSJAFBQ/",
      photo: { src: "/photos/dating-app-drugging-black-widow.jpg", credit: "WFTV" },
    },
    {
      id: "foot-fetish-hotel-hit-and-run",
      date: "August 29, 2025",
      year: "2025",
      month: "August",
      day: "29",
      city: "Aventura",
      score: 69,
      rubric: { absurdity: 20, humor: 10, floridaFactor: 14, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Runs Over Woman With Car After She Refuses to Let Him Smell Her Feet",
      description:
        "A Florida man allegedly ran over a woman in a hotel parking garage after she, a professional foot model, quoted him her $1,000 rate instead of letting him smell her feet for free.",
      fullStory:
        "Elmoncy Sercle, 28, connected with a woman through Seeking.com and arranged to meet her at the Serena Hotel in Aventura on August 29, 2025. Once inside his room, Sercle asked to smell her feet and offered to buy her worn sneakers; she explained she was a professional foot model and quoted her standard rate of $1,000. When she stepped into the bathroom, Sercle fled the room, and believing he had taken something of hers, she chased him into the hotel's parking garage. Police said Sercle drove past her in a red Mercedes SUV before making a three-point turn and striking her with the vehicle, leaving her with bruises and abrasions across her chest, arms, and back that required immediate treatment. Sercle fled the scene but was arrested days later, on Thursday, August 29, when he returned to book another hotel room, and was charged with aggravated battery.",
      contentNote:
        "This incident involved the victim being struck by a car and suffering real injuries requiring treatment: there is no comedic angle to the assault itself.",
      source: "Complex",
      sourceUrl:
        "https://www.complex.com/life/a/bernadette-giacomazzo/florida-man-arrested-after-assaulting-a-woman-smell-feet",
      photo: { src: "/photos/foot-fetish-hotel-hit-and-run.jpg", credit: "Local 10" },
    },
    {
      id: "pelican-tackling-tourist-key-west",
      date: "March 3, 2019",
      year: "2019",
      month: "March",
      day: "3",
      city: "Key West",
      score: 80,
      rubric: { absurdity: 22, humor: 18, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Maryland Man Convicted After Viral Video Shows Him Tackling a Pelican in Key West",
      description:
        "A tourist used a fish to lure a wild pelican close on a Key West dock, then leaped directly on top of it and into the water in a video that went viral.",
      fullStory:
        "Video that went viral around March 3, 2019, showed a man on a dock at the Key West Historic Seaport luring a wild pelican closer with a fish, then leaping on top of the bird and into the water with it, surfacing with the pelican in both hands. The Florida Fish and Wildlife Conservation Commission identified the man as William Hunter Hardesty, 31, of Riva, Maryland, and issued a warrant charging him with animal cruelty and the intentional feeding of pelicans. Maryland State Police caught up with Hardesty after a tip that he was staying at a hotel in Ocean City, Maryland, and had been bragging to people there about being wanted for feeding and tackling a pelican in the Florida Keys. He was arrested at the hotel on March 15, 2019, and later found guilty in Monroe County Court on four charges, including two counts of violating the Migratory Bird Treaty Act and two counts of animal cruelty, and was sentenced to 90 days in the Monroe County Detention Center.",
      contentNote:
        "This incident involved real animal cruelty convictions for physically harming a wild pelican.",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/man-jumping-on-pelican-florida-keys-arrested-maryland",
      photo: { src: "/photos/pelican-tackling-tourist-key-west.jpg", credit: "Chesapeake Bay Magazine" },
    },
    {
      id: "stolen-ambulance-drunken-joyride-beer",
      date: "March 15, 2025",
      year: "2025",
      month: "March",
      day: "15",
      city: "Tampa",
      score: 91,
      rubric: { absurdity: 23, humor: 23, floridaFactor: 17, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Steals Ambulance, Leads Police on Chase, Then Finishes His Beer Before Getting Out",
      description:
        "After a hospital wouldn't give him a ride home, a Florida man allegedly stole an ambulance, led troopers on a multi-mile chase, and calmly finished a beer once he finally stopped.",
      fullStory:
        "Michael J. Esquilin, 43, was refused a ride home by emergency personnel at HCA South Tampa Hospital on March 15, 2025, so he allegedly stole an ambulance from the hospital instead. Florida Highway Patrol troopers chased him for several miles through South Tampa as he ran stop signs, drove on the wrong side of the road, and nearly hit multiple vehicles. When the chase finally ended at South Hubert Avenue and West Empedrado Street, video showed Esquilin sitting in the ambulance drinking a beer before troopers pulled him out. He was charged with burglary and grand theft of an emergency vehicle, fleeing and eluding, driving with a suspended license, DUI, and resisting arrest; prosecutors noted he had four prior DUI convictions. A judge ordered GPS monitoring and a ban on alcohol while he awaits trial, and he was held on $33,000 bond.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/tampa-man-accused-taking-stolen-ambulance-drunken-joyride-makes-first-court-appearance",
      photo: { src: "/photos/stolen-ambulance-drunken-joyride-beer.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "just-take-me-away-golf-cart-dui",
      date: "December 22, 2023",
      year: "2023",
      month: "December",
      day: "22",
      city: "Lady Lake",
      score: 74,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 14, unexpectedness: 10, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Pulled Over for Drunk Golf Cart Driving Tells Deputy 'Just Take Me Away'",
      description:
        "A 71-year-old Florida man failed to stop at a flashing red light in his golf cart, then skipped the small talk and told the deputy to just arrest him.",
      fullStory:
        "A Sumter County deputy in Lady Lake saw David Clifford Roach, 71, staggering before he climbed into a silver and white golf cart, which then blew through a flashing red signal and drifted across lane dividers multiple times. When the deputy stopped him, Roach had bloodshot, watery eyes and smelled of alcohol. Asked to perform field sobriety tests, Roach replied, 'Just take me away.' He went on to call the deputy a name and threatened that if he weren't in handcuffs he'd 'kick my a**,' before eventually conceding, 'I agree with ya.' He was charged with DUI and given a written warning for the flashing-light violation, and was released from jail in less than 12 hours.",
      source: "KMPH / NBC affiliate wire",
      sourceUrl:
        "https://kmph.com/news/nation-world/just-take-me-away-dui-stop-florida-driving-under-influence-david-roach-golf-cart-lady-lake-arrest-sumter-county-emergency-lights-sheriff-office-deputy",
      photo: { src: "/photos/just-take-me-away-golf-cart-dui.jpg", credit: "KMPH" },
    },
    {
      id: "flamingo-pinky-busch-gardens-slam",
      date: "August 3, 2016",
      year: "2016",
      month: "August",
      day: "3",
      city: "Tampa",
      score: 60,
      rubric: { absurdity: 18, humor: 5, floridaFactor: 14, unexpectedness: 10, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Reaches Into Pen at Busch Gardens, Slams a Flamingo Named Pinky to the Ground",
      description:
        "A Busch Gardens visitor reached into the Jambo Junction habitat, picked up a Chilean flamingo named Pinky, and slammed her into the ground in a rage.",
      fullStory:
        "Around 6:45 p.m. on August 3, 2016, Joseph Carrao, 45, was visiting Busch Gardens Tampa Bay's Jambo Junction animal viewing area with his family when witnesses say he reached into the pen, picked up a Chilean flamingo named Pinky, and slammed her into the ground in a rage. Pinky suffered severe injuries, and park veterinarians made the decision to humanely euthanize her because of the extent of the harm. Carrao was arrested and charged with felony animal cruelty.",
      contentNote:
        "This incident involved a real, fatal animal cruelty attack: the flamingo, named Pinky, did not survive her injuries.",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/man-accused-of-attacking-flamingo-at-busch-gardens-tampa-bay/",
      photo: { src: "/photos/flamingo-pinky-busch-gardens-slam.jpg", credit: "Busch Gardens" },
    },
    {
      id: "key-largo-swatting-bomb-hostage-snapchat",
      date: "September 6, 2025",
      year: "2025",
      month: "September",
      day: "6",
      city: "Key Largo",
      score: 68,
      rubric: { absurdity: 19, humor: 12, floridaFactor: 11, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man's Fake 911 Call Claims Bomb, Hostages, and Suicidal Gunman: He Just Wanted to Prank a Stranger's House",
      description:
        "A hoax 911 caller tells Monroe County dispatchers he's suicidal, armed with a Glock, rigged to detonate a bomb, and holding family hostage in the basement of a Key Largo home, then brags about it on Snapchat.",
      fullStory:
        "The Monroe County Sheriff's Office swarmed a home on Third Road in Key Largo on September 6, 2025, after a 911 caller claimed to be inside, suicidal, and armed with a Glock. The caller escalated the hoax further, telling dispatchers that if anyone tried to open the door he would detonate a bomb, and that he had family members tied up in the basement. None of it was true. Deputies determined it was a 'swatting' call, a prank meant to draw a massive police response to an address with no real emergency. Detectives traced the call using online communications and digital evidence, eventually identifying 20-year-old Leonardo Javier Barrera of Ruskin as the culprit after he admitted to the stunt on Snapchat. Barrera was arrested in October 2025 and charged with unlawful use of a two-way communication device and giving false information concerning the commission of a felony.",
      contentNote:
        "This incident involved a hoax bomb and hostage threat that triggered a real emergency law enforcement response; no one was actually harmed.",
      source: "Keys Weekly / Keys News",
      sourceUrl:
        "https://keysweekly.com/42/florida-man-arrested-in-reported-swatting-incident-in-key-largo/",
      photo: { src: "/photos/key-largo-swatting-bomb-hostage-snapchat.jpg", credit: "Keys Weekly" },
    },
    {
      id: "smart-car-parked-in-kitchen-dorian",
      date: "September 3, 2019",
      year: "2019",
      month: "September",
      day: "3",
      city: "Jacksonville",
      score: 82,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 14, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Parks His Smart Car in the Kitchen So Hurricane Dorian Won't Blow It Away",
      description:
        "With the garage already full, a Jacksonville man drives his two-seat Smart car through the kitchen's double doors to keep it safe from Hurricane Dorian.",
      fullStory:
        "As Hurricane Dorian skirted Florida's coast in early September 2019, Jacksonville resident Patrick Eldridge decided he wasn't taking any chances with his tiny Smart car. With a sedan and a pickup truck already filling the family's two-car garage, Eldridge drove the Smart car through his kitchen's double doors and parked it next to the stove. His wife, Jessica Eldridge, posted photos of the car parked among the kitchen cabinets on Facebook that Tuesday, joking that he was 'afraid his car might blow away.' The post went viral, racking up tens of thousands of shares, before the couple moved the car back outside once the storm passed well clear of Jacksonville.",
      source: "Associated Press",
      sourceUrl:
        "https://calgary.citynews.ca/2019/09/04/florida-man-parks-smart-car-in-kitchen-so-it-wont-blow-away/",
      photo: { src: "/photos/smart-car-parked-in-kitchen-dorian.jpg", credit: "The Drive" },
    },
    {
      id: "sports-grill-dine-and-dash-blazer",
      date: "May 14, 2025",
      year: "2025",
      month: "May",
      day: "14",
      city: "Doral",
      score: 79,
      rubric: { absurdity: 20, humor: 21, floridaFactor: 13, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man in Blazer and Sunglasses Dines and Dashes at Five Sports Grill Locations",
      description:
        "Dressed to impress, a Miami-Dade man orders wings and top-shelf liquor at five different Sports Grill locations, then tells staff he's stepping out to deliver food to his wife and never comes back.",
      fullStory:
        "Doral police arrested 40-year-old Juan Carlos Rivera on the night of Wednesday, May 14, 2025, identifying him as a serial 'dine-and-dasher' who'd hit five different Sports Grill locations across Miami-Dade County over the previous two weeks, racking up roughly $650 in unpaid tabs. Surveillance video showed Rivera, dressed in a blazer and sunglasses, camped out at the bar for hours at each stop ordering the same order of Space Dust beer, grilled wings, mozzarella sticks, and Jameson, before telling staff he needed to step outside to bring food to his wife and simply never returning. At the chain's Doral location on May 10, he racked up a $260 tab before vanishing; at one location he left a declined credit card on the bar as a parting gesture. It wasn't Rivera's first alleged dine-and-dash. He was accused of pulling the same routine at an Outback Steakhouse in 2024. He was charged with organized scheme to defraud and defrauding an innkeeper and held without bond.",
      source: "Local 10 News (WPLG)",
      sourceUrl:
        "https://www.local10.com/news/local/2025/05/15/sharp-dressed-serial-dine-and-dasher-had-taste-for-sports-grill-wings-beer-staffers-say/",
      photo: { src: "/photos/sports-grill-dine-and-dash-blazer.jpg", credit: "Hoodline" },
    },
    {
      id: "publix-steak-heist-jealous-boyfriend",
      date: "January 5, 2026",
      year: "2026",
      month: "January",
      day: "5",
      city: "Palm Coast",
      score: 83,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title:
        "Florida Man Steals $4,000 in Steaks From Two Publix Stores, Then Dumps Them All After Catching Girlfriend Cooking With Another Man",
      description:
        "Florida Man allegedly steals thousands of dollars in steaks from two Publix stores, then throws the whole haul away after finding his girlfriend cooking with someone else.",
      fullStory:
        "Flagler County deputies say 30-year-old Heannys O. Alvarez Reyna hit two Palm Coast Publix stores within twenty minutes on the evening of January 5, 2026, filling his backpack with premium beef, lamb, and pork before walking out without paying. Surveillance video captured him lifting $1,574.86 in steaks and lamb from the Belle Terre Crossings Publix around 7:43 p.m., then $2,084 more in pork, top sirloin, brisket, and tenderloin from the Island Walk Publix minutes later. Deputies say he told them he'd planned to bring the meat to his girlfriend's house, but when he got there and found her cooking with another man, he dumped the whole haul instead. Alvarez Reyna was booked on felony retail theft charges and held on a $5,000 bond, plus an ICE detainer.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-meat-thief-tosses-4k-stolen-steaks-after-catching-girlfriend-cooking-another-man-fcso",
      photo: { src: "/photos/publix-steak-heist-jealous-boyfriend.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "corvette-donuts-first-date",
      date: "January 10, 2026",
      year: "2026",
      month: "January",
      day: "10",
      city: "Englewood",
      score: 81,
      rubric: { absurdity: 20, humor: 22, floridaFactor: 14, unexpectedness: 12, headlineQuality: 9, sourceQuality: 4 },
      title:
        "Florida Man Does Donuts in Church Parking Lot to Impress First Date, Gets Arrested Instead",
      description:
        "A Florida man allegedly spins his Corvette in circles in a church parking lot to impress a first date, and ends the night in handcuffs instead.",
      fullStory:
        "Charlotte County deputies arrested 28-year-old Landon Morris on the night of Saturday, January 10, 2026, after witnesses reported a gray Corvette spinning donuts at the Kingdom Hall of Jehovah's Witnesses on Gulf Coast Boulevard in Englewood, sending up thick blue tire smoke and leaving heavy skid marks across the lot. Morris told deputies he'd driven from Orlando to meet a woman from Rotonda West for their first date, and his passenger admitted she'd asked him to do the donuts to impress her, apologizing to deputies for the stunt. Morris was arrested and charged with racing.",
      source: "Yahoo News",
      sourceUrl:
        "https://www.yahoo.com/news/articles/corvette-driver-does-donuts-church-210000836.html",
      photo: { src: "/photos/corvette-donuts-first-date.jpg", credit: "Gulf Coast News" },
    },
    {
      id: "dress-for-arrest-jail-uniform",
      date: "March 20, 2026",
      year: "2026",
      month: "March",
      day: "20",
      city: "Brevard County",
      score: 85,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title:
        "Florida Man Trespassing at Hotel Gets Arrested While Wearing a Stolen Jail Uniform",
      description:
        "Florida Man allegedly refuses to leave his hotel room after his reservation ends, and deputies find him dressed head to toe in a stolen inmate uniform.",
      fullStory:
        "Brevard County deputies were called to a hotel on March 20, 2026, after staff reported that 53-year-old Farron Fullerton was refusing to leave his room after his reservation had ended. When deputies arrived, they found Fullerton wearing a full jail uniform, later identified as belonging to the Mitchell County Jail, which investigators determined he'd stolen after a previous jail stay rather than escaped from. Fullerton resisted being handcuffed and was arrested on misdemeanor charges of trespassing and resisting arrest without violence, held on a $1,000 bond. Sheriff Wayne Ivey summed up the scene: 'I've heard of dress for success, but never dress for arrest!'",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/brevard-county/man-arrested-trespassing-stolen-inmate-uniform/IHFBBFIZKVANTKWFWCKPSHJXKM/",
      photo: { src: "/photos/dress-for-arrest-jail-uniform.jpg", credit: "WFTV" },
    },
    {
      id: "ai-deepfake-deputy-prank",
      date: "March 24, 2026",
      year: "2026",
      month: "March",
      day: "24",
      city: "Lake Mary",
      score: 80,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 15, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Shows Deputy a Fake AI Video to Make a Bogus Crime Report",
      description:
        "Florida Man allegedly shows a deputy an AI-generated deepfake video to file a fabricated crime report.",
      fullStory:
        "Seminole County deputies say 22-year-old Alexis Martínez-Arizala approached an off-duty deputy at an Academy Sports in Lake Mary on March 24, 2026, and showed him a three-second AI-generated video claiming to show two men breaking into his patrol car. The deputy grew suspicious after noticing the fake video's patrol car was missing 'Seminole Sheriff' markings and its rear door opened and closed on its own, and store surveillance confirmed no one had actually approached the vehicle. Investigators say Martínez-Arizala fabricated the video and report in an attempt to go viral on social media; he was arrested weeks later in Puerto Rico and charged with fabricating physical evidence, filing a false police report, and giving false information to law enforcement.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/04/08/florida-man-arrested-after-pranking-deputy-with-ai-video-in-lake-mary/",
      photo: { src: "/photos/ai-deepfake-deputy-prank.jpg", credit: "ClickOrlando" },
    },
    {
      id: "lawnmower-target-culvers-tiktok",
      date: "April 25, 2026",
      year: "2026",
      month: "April",
      day: "25",
      city: "Ocala",
      score: 84,
      rubric: { absurdity: 22, humor: 22, floridaFactor: 15, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Teens Drive a Riding Lawnmower Through Target's Automatic Doors for a TikTok Video",
      description:
        "Two Florida teens allegedly ride a lawnmower through a Target's front doors to film a viral TikTok stunt.",
      fullStory:
        "Ocala police say 18-year-old Janek Szkaradek drove a riding lawnmower straight through the automatic front doors of a Target on Southwest College Road on April 25, 2026, smashing the entrance while his 18-year-old friend Luke Charske filmed for their TikTok account. The night before, Szkaradek had walked into a nearby Culver's and run a leaf blower through the dining room for another video. Both teens were arrested and released on bond from the Marion County Jail; Szkaradek was charged with criminal mischief and disorderly conduct, and Charske was charged as a principal to disorderly conduct.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/04/26/social-media-stunts-land-two-ocala-teens-in-handcuffs/",
      photo: { src: "/photos/lawnmower-target-culvers-tiktok.jpg", credit: "WCJB" },
    },
    {
      id: "dirty-bomb-soil-gauge",
      date: "December 5, 2025",
      year: "2025",
      month: "December",
      day: "5",
      city: "Davenport",
      score: 86,
      rubric: { absurdity: 22, humor: 21, floridaFactor: 17, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Crashes Into Publix, Claims He Has a 'Dirty Bomb' in His Truck",
      description:
        "Florida Man allegedly tells officers he has a 'dirty bomb' in his truck after crashing into a Publix, triggering a bomb squad response.",
      fullStory:
        "Benjamin Donald Johnson, 43, crashed his truck into a Publix on U.S. 27 in Davenport on the night of December 5, 2025, then refused commands to get out, forcing deputies to physically remove him as multiple firearms sat in plain view inside. While detained in the back of a patrol car, Johnson told officers he had a 'dirty bomb' in the truck, prompting a lockdown and a response from the FBI, ATF, and a bomb squad. The chained, radioactive-warning-labeled container turned out to be a soil-testing moisture density gauge with less radioactivity than a medical X-ray. Johnson was charged with hoax weapon of mass destruction, false report concerning a bomb, and unlawful possession of a controlled substance.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/publix-crash-sparks-dirty-bomb-scare-polk-county/VU6PMMIU6RFLHCPJOOGUITQUYQ/",
      photo: { src: "/photos/dirty-bomb-soil-gauge.jpg", credit: "WFTV" },
    },
    {
      id: "superman-boat-burglary",
      date: "July 25, 2026",
      year: "2026",
      month: "July",
      day: "25",
      city: "Ruskin",
      score: 84,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man in Superman Costume Confesses to Boat Burglary Mid-Interview",
      description:
        "Florida Man dressed as Superman allegedly admits to breaking into a boat cabin and stealing power tools when deputies catch up with him.",
      fullStory:
        "A Ruskin boat owner discovered someone had broken into the cabin of their vessel, anchored just behind their home, and made off with several power tools on July 25, 2026. Investigators quickly identified 57-year-old James Tidwell, a convicted felon, and found him wearing a red-and-blue Superman-themed beach coverup, cape included, when they arrived. Body camera video shows Tidwell gesturing toward a nearby boat and admitting he 'only took three items' when deputies mentioned the burglary. He was charged with burglary of an unoccupied conveyance and first-degree petit theft, and was released after posting a $5,500 bond.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/video-superman-busted-ruskin-boat-burglary",
      photo: { src: "/photos/superman-boat-burglary.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "fake-attorney-traffic-stop",
      date: "April 25, 2026",
      year: "2026",
      month: "April",
      day: "25",
      city: "West Melbourne",
      score: 86,
      rubric: { absurdity: 22, humor: 23, floridaFactor: 14, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man in a Suit Shows Up to a Traffic Stop Claiming to Be a Lawyer",
      description:
        "Florida Man allegedly poses as an attorney at a stranger's traffic stop, using a real lawyer's name and website to try to talk officers out of an arrest.",
      fullStory:
        "Derek Zachery Schaufus, 30, of Palm Bay, showed up in a suit and tie to a traffic stop on Interstate 95 in West Melbourne on April 25, 2026, where officers were arresting a woman he didn't know after finding drugs in her car. Schaufus introduced himself as attorney 'Johnathan Mills' and tried to negotiate on her behalf; when officers asked for proof, he pulled up the real Mills's law firm website and claimed he was the firm's secretary using that name. The phone number he gave traced back to his own cellphone, and the actual attorney told investigators he had never heard of Schaufus. The Florida Bar confirmed Schaufus is not a licensed attorney, and he was charged with misrepresenting himself as qualified to practice law, obstruction by a disguised person, and resisting an officer without violence.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-accused-posing-attorney-during-traffic-stop",
      photo: { src: "/photos/fake-attorney-traffic-stop.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "doughnuts-7-eleven-wallet",
      date: "September 12, 2026",
      year: "2026",
      month: "September",
      day: "12",
      city: "Lehigh Acres",
      score: 76,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Does Doughnuts in 7-Eleven Parking Lot, Ditches His Own Wallet Fleeing Troopers",
      description:
        "Florida Man allegedly does doughnuts in a convenience store parking lot, then throws his own wallet under a tree while fleeing troopers.",
      fullStory:
        "Florida Highway Patrol troopers tried to stop a driver performing doughnuts in a 7-Eleven parking lot near State Road 82 and Sunshine Boulevard in Lehigh Acres just before midnight on September 12, 2026. Instead of pulling over, the driver fled on foot within the lot and tossed his wallet under a nearby tree in an apparent attempt to hide his identity; troopers recovered it and identified him as 30-year-old Robins Wilky Alexandre. A search turned up cocaine concealed in his boot. Alexandre was charged with fleeing and eluding, resisting without violence, street racing and stunt driving, tampering with evidence, cocaine possession, habitual driving with a revoked license, and reckless driving.",
      source: "Tampa Free Press",
      sourceUrl:
        "https://www.tampafp.com/late-night-doughnuts-at-lee-county-7-eleven-lead-to-arrest-cocaine-found-in-drivers-boot/",
      photo: { src: "/photos/doughnuts-7-eleven-wallet.jpg", credit: "Tampa Free Press" },
    },
    {
      id: "bb-gun-sheriff-drone",
      date: "June 13, 2026",
      year: "2026",
      month: "June",
      day: "13",
      city: "Lehigh Acres",
      score: 76,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 13, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Shoots BB Gun at Sheriff's Drone, Gets Caught on Its Own Camera",
      description:
        "Florida Man allegedly fires a BB rifle at a sheriff's office drone, which records the entire encounter.",
      fullStory:
        "The Lee County Sheriff's Office was flying a drone as a first responder over a call near Todd Avenue South in Lehigh Acres on June 13, 2026, when a man on the ground pointed a BB rifle loaded with steel projectiles at it and fired twice. The drone's camera captured the whole encounter, and deputies identified the shooter as Elvin Antonio Callejas-Serrato. He was arrested and charged with shooting or throwing a deadly missile into an aircraft.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/aflorida-man-arrested-after-allegedly-shooting-at-sheriffs-office-first-responder-drone-florida-man-lee-county-lehigh-acres-lee-county-sheriffs-office-drone-as-first-responder-drone-shooting-sheriff-drone-elvin-antonio-callejas-serrato-bb-rifle",
      photo: { src: "/photos/bb-gun-sheriff-drone.jpg", credit: "CBS12" },
    },
    {
      id: "hot-dog-costume-toilet-paper",
      date: "August 18, 2025",
      year: "2025",
      month: "August",
      day: "18",
      city: "St. Petersburg",
      score: 85,
      rubric: { absurdity: 21, humor: 24, floridaFactor: 14, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Woman in Hot Dog Costume Arrested for Toilet-Papering Neighbor's Car",
      description:
        "Florida Woman allegedly throws on a hot dog costume to toilet-paper a neighbor's car in a dispute over parking.",
      fullStory:
        "St. Petersburg police say 58-year-old Marcia Morgan was upset that a neighbor kept parking near her yard, so on the afternoon of August 25, 2025, she put on a full hot dog costume, leaned against the neighbor's vehicle, and wrapped it in toilet paper. Officers said Morgan was intoxicated and uncooperative when they arrived, and her reason for wearing the costume was never explained. She was arrested on charges of disorderly conduct and resisting an officer without violence, and pleaded no contest the next day, paying a $550 fine.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/st-pete-woman-wearing-hot-dog-costume-arrested-after-putting-toilet-paper-neighbors-vehicle",
      photo: { src: "/photos/hot-dog-costume-toilet-paper.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "banana-tree-pothole-protest",
      date: "September 9, 2021",
      year: "2021",
      month: "September",
      day: "9",
      city: "Fort Myers",
      score: 77,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 16, unexpectedness: 10, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Plants Banana Tree in Pothole to Protest Road Conditions",
      description:
        "A Fort Myers business owner plants a banana tree in a stubborn pothole on a private street after growing tired of patching it with cement.",
      fullStory:
        "Bryan Raymond, owner of Progress and Pride Fitness Group in Fort Myers, said he was fed up with a deep pothole on Honda Drive that kept damaging cars and flooding the street. After repeatedly filling the hole with cement with no luck, Raymond planted a banana tree directly in it as an impossible-to-miss warning to drivers. Because Honda Drive is a private street, Lee County said maintenance was the business owners' responsibility, not the county's. Raymond explained, 'If we have to maintain it and make sure nobody gets hurt, we are going to put something obvious there to make sure nobody gets in the hole.'",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/florida-man-banana-tree-pothole/",
      photo: { src: "/photos/banana-tree-pothole-protest.jpg", credit: "Local 10" },
    },
    {
      id: "lakeland-swamp-dui-children",
      date: "September 9, 2026",
      year: "2026",
      month: "September",
      day: "9",
      city: "Lakeland",
      score: 73,
      rubric: { absurdity: 20, humor: 10, floridaFactor: 18, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Flees DUI Crash Into Gator-Infested Swamp Carrying His Two Kids",
      description:
        "A Lakeland man fleeing a DUI crash carries his toddler and infant into a swamp at night, dropping them in standing water before a police drone finds him.",
      fullStory:
        "Isaac Kinsey, 27, drove through a road-closure sign and sandbags into a construction zone on State Road 33 near North Combee Road in Lakeland early on September 9, then fled on foot into a nearby swamp carrying his 2-year-old and 10-month-old children. A police drone located Kinsey about 30 minutes later stumbling through the dark, marshy area; he fell repeatedly, submerging both children in standing water, and at one point set the toddler down to keep moving through the swamp with the infant. Officers rescued both children, who were treated and released at Lakeland Regional Health. Kinsey, who admitted to drinking and was driving on a suspended license, was arrested and faces eight misdemeanor and three felony charges, including two counts of negligent child abuse with great bodily harm.",
      contentNote:
        "This incident involved a real injury: two young children were submerged in swamp water and hospitalized for treatment before being released.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/man-accused-dui-crash-children-swamp",
      photo: { src: "/photos/lakeland-swamp-dui-children.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "kissimmee-debt-bondage-transport",
      date: "September 14, 2023",
      year: "2023",
      month: "September",
      day: "14",
      city: "Kissimmee",
      score: 42,
      rubric: { absurdity: 10, humor: 3, floridaFactor: 10, unexpectedness: 8, headlineQuality: 6, sourceQuality: 5 },
      title: "Florida Man Sentenced for Driving Trafficking Victim Cross-Country to Work Off a Debt",
      description:
        "A Kissimmee man is sentenced to federal prison for having a man he helped smuggle into the country driven from Wisconsin to Florida against his will to work off a debt.",
      fullStory:
        "Gerardo Hernandez Anselmo, 34, of Kissimmee, was sentenced by U.S. District Judge William M. Conley to 30 months in federal prison for illegally transporting an alien. Prosecutors said Hernandez Anselmo and his wife helped a man identified as R.E. enter the country illegally, then had him driven from Abbotsford, Wisconsin to Kissimmee against his will to work off the debt he owed them. The case surfaced after a relative reported R.E. missing from his Wisconsin job in June 2022; R.E. later identified Hernandez Anselmo and a co-defendant as the men who drove him to Florida. Hernandez Anselmo pleaded guilty in June 2023, and the co-defendant, who was in the country illegally, was sentenced separately to time served and deported.",
      contentNote:
        "This is a serious federal human-trafficking and debt-bondage case involving a real victim, not a lighthearted incident.",
      source: "U.S. Department of Justice",
      sourceUrl:
        "https://www.justice.gov/usao-wdwi/pr/florida-man-sentenced-30-months-illegally-transporting-alien",
    },
    {
      id: "hides-under-hotel-bed-doral",
      date: "September 14, 2026",
      year: "2026",
      month: "September",
      day: "14",
      city: "Doral",
      score: 71,
      rubric: { absurdity: 19, humor: 15, floridaFactor: 13, unexpectedness: 13, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Hides Under Hotel Guests' Bed for Hours Before Being Discovered",
      description:
        "A Florida man sneaks into a Doral hotel room through a sliding glass door and hides under a sleeping couple's bed for hours before they discover him.",
      fullStory:
        "Ritchel Calvaire, a former guest who had already been told not to return to the Provident Doral hotel, allegedly hopped a fence and slipped into a couple's room through a sliding glass door overnight. The woman felt movement near the bed around 4 a.m. but did not investigate until she checked underneath it around 6:15 a.m. and found Calvaire still there. The couple fled the room and called police, who arrested Calvaire on September 14, 2026 and charged him with burglary and resisting an officer without violence.",
      source: "TMZ",
      sourceUrl:
        "https://www.tmz.com/2026/09/14/florida-man-arrested-for-burglary-after-hiding-under-couples-bed/",
      photo: { src: "/photos/hides-under-hotel-bed-doral.jpg", credit: "TMZ" },
    },
    {
      id: "marshal-badge-grouper-potatoes",
      date: "March 8, 2020",
      year: "2020",
      month: "March",
      day: "8",
      city: "Palm Coast",
      score: 85,
      rubric: { absurdity: 22, humor: 21, floridaFactor: 16, unexpectedness: 13, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Flashes Fake U.S. Marshal Badge After Getting Caught Stealing Potatoes and Fish",
      description:
        "A Florida man tries to leave a Publix with stolen groceries and claims to be a federal marshal when a loss prevention officer stops him.",
      fullStory:
        "Leroy Stotelmyer, 60, allegedly tried to walk out of a Palm Coast Publix with two boxes of potatoes and a grouper filet without paying. When a loss prevention employee stopped him, Stotelmyer claimed to be a U.S. Marshal and displayed a fake badge in a black holder, then later told deputies at his home he was an 'Air Marshal Flight Examiner.' He was arrested on March 8, 2020 and charged with false impersonation of a federal law enforcement officer, petit shoplifting, and resisting a merchant.",
      source: "ClickOrlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2020/03/09/man-impersonating-us-marshal-flashes-fake-badge-in-shoplifting-attempt-deputies-say/",
      photo: { src: "/photos/marshal-badge-grouper-potatoes.jpg", credit: "WWSB" },
    },
    {
      id: "whizzinator-patrol-car",
      date: "July 14, 2026",
      year: "2026",
      month: "July",
      day: "14",
      city: "Palm Coast",
      score: 87,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 15, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man's Homemade Whizzinator Falls Out During Drug Test Cheat Attempt",
      description:
        "A Florida man tries to beat a court-ordered drug test with a homemade fake urine device before it falls out in the back of a patrol car.",
      fullStory:
        "James Shepard, 52, allegedly rigged a fake bladder filled with synthetic urine to a heating pad and a prosthetic penis in an attempt to pass a court-ordered drug test. After deputies moved his handcuffs to the front over a claimed shoulder injury, the device came loose and Shepard tossed it onto the patrol car floor, then denied it was his, even though an in-car camera recorded the whole thing. He was arrested on July 14, 2026 and charged with defrauding a drug test, tampering with evidence, driving with a suspended license, and violating probation. Flagler County Sheriff Rick Staly said Shepard, already on community control for prior burglaries and thefts, had been given 'the deal of a lifetime.'",
      source: "ClickOrlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/07/15/florida-man-caught-with-whizzinator-in-back-seat-of-patrol-car-video-shows/",
      photo: { src: "/photos/whizzinator-patrol-car.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "homegoods-clothes-smoking",
      date: "September 7, 2026",
      year: "2026",
      month: "September",
      day: "7",
      city: "Cape Coral",
      score: 80,
      rubric: { absurdity: 21, humor: 20, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Strips Naked in HomeGoods, Says His Clothes and Bicycle Were Smoking",
      description:
        "A Florida man takes off his clothes in the middle of a HomeGoods store and tells police his clothing and bike had started smoking.",
      fullStory:
        "Billy Thomas, 43, allegedly walked down an aisle at a Cape Coral HomeGoods, told a nearby witness 'I'm sorry, I have to do this,' and dropped his pants, exposing himself to shoppers and an employee. Officers found him nearby with his shoes and boxer briefs left behind at the store entrance, and he told them his clothes had started smoking and that his bicycle was smoking too, though no bicycle was ever located. A witness and a store employee identified him, and he was arrested on September 7, 2026 and charged with indecent exposure.",
      source: "Tampa Free Press",
      sourceUrl:
        "https://www.tampafp.com/floirida-man-arrested-after-allegedly-stripping-naked-inside-homegoods/",
      photo: { src: "/photos/homegoods-clothes-smoking.jpg", credit: "Tampa Free Press" },
    },
    {
      id: "underwear-boat-joyride-ankle-monitor",
      date: "May 10, 2024",
      year: "2024",
      month: "May",
      day: "10",
      city: "St. Augustine",
      score: 77,
      rubric: { absurdity: 20, humor: 18, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man in His Underwear Steals $100,000 Boat, Wrecks It Off St. Augustine",
      description:
        "A Florida man on probation steals a $100,000 boat from a private dock and runs it aground while wearing only his underwear and an ankle monitor.",
      fullStory:
        "Anthony Terry allegedly stole a $100,000 boat from a private dock near Conch House Marina and took it for a joyride off Vilano Beach despite having little idea how to operate it, including how to tie a knot. The boat ended up heavily damaged and listing in the water, drawing a crowd before Terry was found nearby wearing only underwear, an ankle monitor, and a boat bumper tied to his arm. He was arrested on May 10, 2024 and charged with grand larceny.",
      source: "Action News Jax",
      sourceUrl:
        "https://www.actionnewsjax.com/news/local/man-arrested-joyriding-around-vilano-beach-crashing-stolen-100000-boat/QWVLQAHEM5AYDDO5RWWFVAU3VE/",
      photo: { src: "/photos/underwear-boat-joyride-ankle-monitor.jpg", credit: "Action News Jax" },
    },
    {
      id: "waffle-house-beef-stick-barrage",
      date: "September 6, 2026",
      year: "2026",
      month: "September",
      day: "6",
      city: "Seminole",
      score: 74,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 3 },
      title: "Florida Men in Their Underwear Pelt Waffle House Window With Beef Sticks",
      description:
        "Three Florida men in their underwear pound on a Waffle House window and throw beef sticks at it before dawn.",
      fullStory:
        "Taylor Smith, 22, Massimo Geldres Diaz, 21, and Alem Custic, 19, allegedly pounded on the window of a Seminole Waffle House around 4:30 a.m. and threw beef sticks at the glass, with police noting that some of the men were wearing only their underwear. Officers found the trio sitting on a bench outside an adjacent laundromat and arrested them on September 6, 2026. All three were booked on disorderly conduct charges and released on $150 bond each.",
      source: "The Smoking Gun",
      sourceUrl:
        "https://thesmokinggun.com/buster/disorderly-conduct/beef-stick-barrage-285096",
      photo: { src: "/photos/waffle-house-beef-stick-barrage.jpg", credit: "The Smoking Gun" },
    },
    {
      id: "palm-coast-duplex-wall-hammer",
      date: "September 6, 2026",
      year: "2026",
      month: "September",
      day: "6",
      city: "Palm Coast",
      score: 80,
      rubric: { absurdity: 21, humor: 18, floridaFactor: 16, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Hammers Through Shared Duplex Wall, Threatens to 'Make Your Life Hell'",
      description:
        "A Palm Coast man hammers a hole through his shared duplex wall and threatens to keep crawling through it to torment his neighbor.",
      fullStory:
        "Charles Bowden, 58, allegedly used a hammer and an electric string trimmer to punch a softball-sized hole through the wall separating his Palm Coast duplex unit from his neighbor's early on September 6, 2026, shouting threats the whole time. Deputies say Bowden told the neighbor, 'I'm going to be crawling through the walls and figure out ways to make your life hell,' then refused to come out of his unit for more than 90 minutes while the neighbor recorded the threats. He was arrested and charged with burglary with assault or battery and aggravated assault with a deadly weapon without intent to kill, and is being held without bond.",
      source: "ClickOrlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/09/08/neighbor-from-hell-caught-breaking-through-wall-of-florida-duplex-sheriff-says/",
      photo: { src: "/photos/palm-coast-duplex-wall-hammer.jpg", credit: "Tampa Free Press" },
    },
    {
      id: "lady-lake-mercedes-cyclist-tormentor",
      date: "September 7, 2026",
      year: "2026",
      month: "September",
      day: "7",
      city: "Lady Lake",
      score: 82,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 16, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Woman Aims Mercedes at Cyclists, Says She Soiled Herself During Arrest",
      description:
        "A Lady Lake woman swerves her Mercedes convertible at two cyclists and later tells arresting officers she soiled herself during the struggle.",
      fullStory:
        "Jill Allison Vernon, 58, allegedly swerved her white Mercedes convertible at cyclists Adam Dennis and Dorothea Bower on Conservation Trail near Lady Lake on March 22, 2026, nearly clipping Dennis's leg before accelerating backward toward both riders and forcing them into a driveway. When deputies came to arrest her, Vernon resisted and told officers she needed a bathroom, later saying she had soiled herself during the struggle. She pleaded no contest to aggravated assault with a deadly weapon and was sentenced to 90 days in jail and 150 hours of community service, with body camera footage of the arrest released publicly.",
      source: "ClickOrlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/09/07/body-camera-video-shows-arrest-of-lady-lake-woman-accused-of-threatening-bicyclists-with-car/",
      photo: { src: "/photos/lady-lake-mercedes-cyclist-tormentor.jpg", credit: "Villages-News" },
    },
    {
      id: "pokemon-cards-taco-seasoning-heist",
      date: "February 26, 2026",
      year: "2026",
      month: "February",
      day: "26",
      city: "Palm Beach",
      score: 84,
      rubric: { absurdity: 22, humor: 21, floridaFactor: 13, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Uses Taco Seasoning to Mask $40,000 Pokemon Card Theft Spree at Target",
      description:
        "A Palm Beach man buys taco seasoning packets to disguise stealing boxes of Pokemon trading cards at Target self-checkout, netting nearly $40,000 reselling them on eBay.",
      fullStory:
        "Keith Wallis, 39, of Palm Beach, allegedly loaded self-checkout carts at Target with boxes of Pokemon trading cards alongside an equal number of 99-cent taco seasoning packets, then scanned and paid only for the seasoning while leaving the cards unscanned. Investigators say he ran the scheme at roughly 75 Target stores across Central and South Florida from July 2025 to February 2026, reselling the cards on eBay for close to $40,000 against Target's reported loss of about $10,000. He was arrested and charged with felony organized retail theft, dealing in stolen property, and money laundering, with Attorney General James Uthmeier saying organized retail theft 'drives up prices for consumers, and that is not a result we are going to tolerate.'",
      source: "The Floridian",
      sourceUrl:
        "https://floridianpress.com/2026/02/james-uthmeier-arrests-palm-beach-man-in-10k-organized-retail-theft-scheme/",
      photo: { src: "/photos/pokemon-cards-taco-seasoning-heist.jpg", credit: "Oxygen" },
    },
    {
      id: "karaoke-machete-encore",
      date: "April 2, 2023",
      year: "2023",
      month: "April",
      day: "2",
      city: "Cape Canaveral",
      score: 83,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Pulls Machete at Bar After Being Denied Another Karaoke Song",
      description:
        "A Cape Canaveral man pulls out a concealed machete at a bar after an employee turns down his request to sing one more karaoke song.",
      fullStory:
        "Travis Jordan, 39, allegedly pulled an 18-inch machete he had concealed on him after a bar employee at Kennedy's Lamp Post Tavern in Cape Canaveral told him he could not sing another karaoke song, demanding an encore before another employee talked him into handing over the weapon. Deputies who responded found Jordan extremely intoxicated with bloodshot, glassy eyes and said he told them he keeps the machete on him because he always needs to stay alert. He was arrested on breach of peace and disorderly conduct charges and booked into the Brevard County Jail, with the sheriff's office joking that Jordan's antics earned him a stay at 'Ivey's Iron Bar Lodge' where every night is open mic night.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-pulls-machete-bar-request-another-karaoke-song-denied-deputies-say",
      photo: { src: "/photos/karaoke-machete-encore.jpg", credit: "Fox News" },
    },
    {
      id: "wawa-handicap-parking-911-meltdown",
      date: "February 9, 2024",
      year: "2024",
      month: "February",
      day: "9",
      city: "Lady Lake",
      score: 74,
      rubric: { absurdity: 18, humor: 19, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Calls 911 Over Handicap Parking Spot, Then Calls 911 Again on the Cops Who Show Up",
      description:
        "A Florida man reports a car parked illegally in a handicap spot at a Wawa, threatens to fight the driver, then calls 911 a second time to complain about the officers who respond.",
      fullStory:
        "Nicholas Taylor, 39, of The Villages, allegedly called 911 to report a car parked in a handicap space outside a Wawa on U.S. Highway 27 in Lady Lake on February 9, 2024, then went inside and disrupted the store, blocking the driver's car and asking, 'Do you want to fight.' When officers arrived smelling alcohol on him, Taylor argued with them, demanded a sergeant, ignored the responding sergeant when he identified himself, and called 911 a second time to complain about the officers on scene. He was arrested and charged with disorderly intoxication and misuse of 911, then released from Lake County Jail on a $1,500 bond.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-arrested-causing-scene-handicap-parking-space-responding-officers",
      photo: { src: "/photos/wawa-handicap-parking-911-meltdown.jpg", credit: "Fox News" },
    },
    {
      id: "st-petersburg-jester-dagger-landscaper",
      date: "August 14, 2025",
      year: "2025",
      month: "August",
      day: "14",
      city: "St. Petersburg",
      score: 83,
      rubric: { absurdity: 22, humor: 20, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man in Full Jester Costume Pulls Dagger on Landscaper for Mowing Too Loud",
      description:
        "A St. Petersburg smoke shop owner dressed as a jester pulls a 12-inch dagger on a landscaper after complaining the mower is too loud on a weekday afternoon.",
      fullStory:
        "Anthony Marzola, 51, owner of the Psychedelic Jester smoke shop, allegedly retrieved a 12-inch dagger from his vehicle and advanced on landscaper Brian Hanson while yelling that he 'cannot be mowing,' despite it being a weekday afternoon, in St. Petersburg on August 14, 2025. Hanson kept his lawnmower between himself and Marzola as a barrier until Marzola backed off. The arresting officer noted in his report that Marzola was 'wearing a full jester costume during the incident and arrest,' and he was booked on a felony charge of aggravated assault with a deadly weapon, held on $15,000 bond, and ordered to have no contact with Hanson.",
      source: "The Smoking Gun",
      sourceUrl:
        "https://www.thesmokinggun.com/documents/crime/jester-arrest-815092",
      photo: { src: "/photos/st-petersburg-jester-dagger-landscaper.jpg", credit: "The Smoking Gun" },
    },
    {
      id: "cape-coral-sword-neighbor-showdown",
      date: "March 25, 2026",
      year: "2026",
      month: "March",
      day: "25",
      city: "Cape Coral",
      score: 69,
      rubric: { absurdity: 18, humor: 16, floridaFactor: 14, unexpectedness: 10, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Threatens Neighbor With Three-Foot Sword During Argument",
      description:
        "A Cape Coral man grabs a sword with a roughly three-foot blade from his truck and raises it at his neighbor during a dispute before fleeing the scene.",
      fullStory:
        "Cape Coral police say Raul Elosegui Fernandez, 41, retrieved a tan-handled sword with a blue metal blade roughly three feet long from his truck during an argument with his neighbor on Everest Parkway on March 25, 2026, raised it above his shoulder, and advanced on the neighbor while making threats. The neighbor retreated inside and called police, and officers later found the sword inside Fernandez's truck at his home. He was arrested at the scene and charged with assault with a deadly weapon.",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/florida-man-sword-threat-cape-coral/",
      photo: { src: "/photos/cape-coral-sword-neighbor-showdown.jpg", credit: "CBS News Miami" },
    },
    {
      id: "stuart-seafood-clams-911-complaint",
      date: "December 18, 2017",
      year: "2017",
      month: "December",
      day: "18",
      city: "Stuart",
      score: 78,
      rubric: { absurdity: 19, humor: 21, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Calls 911 Twice to Complain His Clams Were Too Small",
      description:
        "A Stuart man calls 911 twice during his lunch break to complain that the clams he ordered at a seafood restaurant were too small.",
      fullStory:
        "Nelson Agosto, 51, allegedly called 911 during his lunch break at Crabby's Seafood Shack in Stuart on December 18, 2017, telling the dispatcher his $12 order of clams 'was extremely so small.' When the operator redirected him to a non-emergency line, Agosto called 911 again anyway, prompting an officer to cite him on the spot. He later said he didn't realize calling 911 over a food complaint broke any rules, and he was charged with misdemeanor misuse of the 911 system.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/size-matters-florida-man-arrested-for-dinner-complaints",
    },
    {
      id: "north-fort-myers-tricycle-gnome-heist",
      date: "June 2, 2026",
      year: "2026",
      month: "June",
      day: "2",
      city: "North Fort Myers",
      score: 81,
      rubric: { absurdity: 21, humor: 20, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man on Children's Tricycle Steals a Dozen Garden Gnomes",
      description:
        "A North Fort Myers man rides a child's tricycle through a neighborhood stealing more than a dozen garden gnomes off residents' lawns.",
      fullStory:
        "Lee County deputies say John Ramey pedaled a children's tricycle through a North Fort Myers neighborhood on May 19, 2026, and made off with more than a dozen decorative garden gnomes, some of which a homeowner had been collecting for three decades. Ring camera footage of the distinctive tricycle helped detectives track Ramey to a nearby homeless encampment, where he cooperated and led them to the stolen gnomes. He was arrested on June 2, 2026 and charged with petit theft with two or more prior convictions, and all the gnomes were returned to their owner.",
      source: "WSVN",
      sourceUrl:
        "https://wsvn.com/news/local/florida/florida-man-steals-over-a-dozen-garden-gnomes-in-lee-county/",
      photo: { src: "/photos/north-fort-myers-tricycle-gnome-heist.jpg", credit: "WSVN" },
    },
    {
      id: "lady-lake-penny-bank-robbery",
      date: "June 29, 2024",
      year: "2024",
      month: "June",
      day: "29",
      city: "Lady Lake",
      score: 85,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Tries to Withdraw One Cent From Bank, Gets Arrested for Robbery",
      description:
        "A Lady Lake man fills out a withdrawal slip for one cent at a Chase Bank, hints at violence when the teller refuses, and calmly waits for police to arrest him.",
      fullStory:
        "Michael Fleming, 41, allegedly walked into a Chase Bank in Lady Lake on June 29, 2024, and filled out a withdrawal slip for exactly one cent, and when the teller explained she couldn't process it, he asked, 'So you want me to say the other word?' The alarmed teller called police while Fleming simply sat down in the lobby to wait, and he had no account at the bank and walked away with nothing. He was arrested and charged with robbery, later telling deputies his goal had been to get arrested.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-arrested-after-allegedly-trying-withdraw-1-cent-from-bank",
      photo: { src: "/photos/lady-lake-penny-bank-robbery.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "waffle-house-finger-gun-napkin-robbery",
      date: "October 18, 2021",
      year: "2021",
      month: "October",
      day: "18",
      city: "Madison",
      score: 94,
      rubric: { absurdity: 24, humor: 25, floridaFactor: 17, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Tries to Rob Waffle House With Finger Guns, Steals Only Napkins",
      description:
        "A Madison man makes finger guns and shouts that he's robbing a Waffle House, then walks out with nothing but a handful of napkins.",
      fullStory:
        "Edward William Rodriguez, 28, walked into a Madison Waffle House with a small dog around 8 p.m. on October 18, 2021, made his hands into the shape of a gun, and shouted, 'get on the ground, y'all are getting robbed!' according to the Madison County Sheriff's Office. Witnesses said he had no actual weapon, just his fingers pointed like a pistol, and his entire haul from the stickup was a handful of napkins before he fled. Deputies found him at his home, where he admitted to the napkin robbery while under the influence of drugs and alcohol. He was arrested and charged with unarmed robbery and assault.",
      source: "WFLA",
      sourceUrl:
        "https://www.wfla.com/news/florida/florida-man-tries-robbing-waffle-house-with-finger-guns-sheriff-says/",
      photo: { src: "/photos/waffle-house-finger-gun-napkin-robbery.jpg", credit: "WFLA" },
    },
    {
      id: "boat-thief-wig-dress-disguise",
      date: "April 26, 2024",
      year: "2024",
      month: "April",
      day: "26",
      city: "Lakeport",
      score: 86,
      rubric: { absurdity: 22, humor: 22, floridaFactor: 15, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Disguises Himself in Blonde Wig and Dress to Evade Deputies After Boat Theft",
      description:
        "A Glades County man puts on a blonde wig, sunglasses, and a dress in a failed attempt to slip past deputies investigating a stolen boat.",
      fullStory:
        "Glades County deputies were investigating a recovered stolen boat near the Old Calusa Lodge in Lakeport on April 26, 2024, when they spotted a person who appeared to be a blonde woman in oversized sunglasses leaving a nearby home. The person was actually Joshua Kolotka, 33, wearing a light blue feather-patterned dress and a wig over his own clothes. Deputies recognized him despite the disguise and also linked him to the theft of a John Deere Gator utility vehicle. He was arrested on the boat and Gator theft charges along with two outstanding warrants out of Okeechobee County and booked into the Glades County Jail without bond.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/stolen-boat-suspect-joshua-kolotka-dons-dress-and-wig-in-poor-attempt-to-disguise-himself-glades-county-okeechobee-county-sheriffs-office-florida-news-april-26-2024",
      photo: { src: "/photos/boat-thief-wig-dress-disguise.jpg", credit: "CBS12" },
    },
    {
      id: "wedding-crasher-first-dance-arrest",
      date: "May 20, 2019",
      year: "2019",
      month: "May",
      day: "20",
      city: "St. Pete Beach",
      score: 83,
      rubric: { absurdity: 20, humor: 23, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Crashes Strangers' Wedding, Cuts In on the First Dance, Gets Arrested",
      description:
        "A Land O' Lakes man sneaks into a stranger's wedding reception, dances with the bridesmaids, then interrupts the couple's first dance and gets arrested.",
      fullStory:
        "Mark Saunderson slipped into Sadie and Adam Dajka's wedding reception at the Grand Plaza Hotel in St. Pete Beach on May 20, 2019, helping himself to the open bar and hors d'oeuvres and dancing with bridesmaids and the groom's mother. During the couple's first dance, he approached the wedding photographer and tried to get her attention, prompting the bride's father and brothers to escort him out, only for him to sneak back in through the kitchen. Deputies arrested him for disorderly conduct after he'd been drinking. The bride told reporters she found the whole thing hilarious, while the groom did not.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://fox13news.com/news/local-news/pasco-co-man-arrested-after-crashing-st-pete-beach-wedding",
      photo: { src: "/photos/wedding-crasher-first-dance-arrest.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "onlyfans-park-exposure-st-pete",
      date: "August 30, 2026",
      year: "2026",
      month: "August",
      day: "30",
      city: "St. Petersburg",
      score: 74,
      rubric: { absurdity: 18, humor: 19, floridaFactor: 13, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Exposes Himself at Park, Says He Was Filming OnlyFans Content",
      description:
        "A St. Petersburg man exposes himself to a park visitor and later tells deputies he was filming content for his OnlyFans page.",
      fullStory:
        "Nathan Aleman, 40, exposed himself at a pavilion in Sawgrass Lake Park in St. Petersburg around 5 p.m. on August 30, 2026, while a park visitor was present. According to the arrest affidavit, Aleman admitted to deputies that he was creating adult content for OnlyFans when the visitor arrived and confronted him. He apologized and agreed to wait for law enforcement, and was booked into the Pinellas County Jail on a misdemeanor charge of exposure of sexual organs.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/st-pete-man-accused-onlyfans-sawgrass-lake-park",
      photo: { src: "/photos/onlyfans-park-exposure-st-pete.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "checkers-lettuce-meltdown-largo",
      date: "November 4, 2020",
      year: "2020",
      month: "November",
      day: "4",
      city: "Largo",
      score: 77,
      rubric: { absurdity: 19, humor: 21, floridaFactor: 12, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Loses It at Checkers Drive-Thru Because There's No Lettuce",
      description:
        "A Largo man pounds on a Checkers drive-thru window and screams at employees after learning the restaurant is out of lettuce for his sandwich.",
      fullStory:
        "Henry Arce-Cabellero, 49, pulled up to a Checkers drive-thru on Ulmerton Road in Largo around 11:30 p.m. on November 4, 2020, and became enraged after learning the restaurant had no lettuce for his order. He struck the drive-thru window and yelled at employees, who told police they feared for their safety and that of other customers inside. When Largo police arrived, Arce-Cabellero refused to hand over his driver's license and briefly resisted before he was handcuffed. He was charged with disorderly conduct and resisting an officer without violence.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/food-drink/florida-man-drive-thru-lettuce",
      photo: { src: "/photos/checkers-lettuce-meltdown-largo.jpg", credit: "Fox News" },
    },
    {
      id: "naked-pool-bite-deputy-marathon",
      date: "September 2, 2026",
      year: "2026",
      month: "September",
      day: "2",
      city: "Marathon",
      score: 78,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title:
        "Naked Florida Man Found Trespassing in a Stranger's Pool Bites a Deputy on the Way to the Hospital",
      description:
        "A Marathon man is tased after being found naked and trespassing in a stranger's pool, then bites a deputy while being taken to the hospital.",
      fullStory:
        "Monroe County deputies responded to reports of a naked man in the Florida Keys city of Marathon on September 2, 2026, and found 24-year-old Rochan Rock Jean trespassing in a private swimming pool. Jean became combative and had to be tased before deputies could take him into custody, and while being transported to Fishermen's Hospital, he bit a deputy on the arm. It was Jean's second run-in with deputies that day, after he was reported acting strangely, while clothed, at a nearby business earlier. He was charged with battery on a law enforcement officer and criminal mischief.",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/naked-florida-man-bites-deputy-september-2026/",
      photo: { src: "/photos/naked-pool-bite-deputy-marathon.jpg", credit: "Monroe County Sheriff's Office" },
    },
    {
      id: "lieutenant-dan-hurricane-boat-arrest",
      date: "October 18, 2024",
      year: "2024",
      month: "October",
      day: "18",
      city: "Tampa",
      score: 88,
      rubric: { absurdity: 20, humor: 21, floridaFactor: 20, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title:
        "Viral 'Lieutenant Dan,' Who Rode Out Two Hurricanes on His Boat, Gets Arrested for Trespassing",
      description:
        "Joseph Malinowsky, the Tampa boater known online as Lieutenant Dan for refusing to evacuate during hurricanes, is arrested for trespassing.",
      fullStory:
        "Joseph Malinowsky, 54, became a viral folk hero after posting TikTok videos of himself riding out Hurricanes Helene and Milton aboard his boat instead of evacuating, earning the nickname Lieutenant Dan after the Forrest Gump character who does the same. The Hillsborough County Sheriff's Office arrested Malinowsky in Tampa on October 18, 2024, on a trespassing charge, along with a warrant for failing to appear in court on earlier charges of driving an unregistered vehicle without a valid license. He remained in jail as of the following day, with no attorney listed in court records.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/man-who-vowed-ride-out-florida-hurricanes-his-boat-is-arrested-tampa",
      photo: { src: "/photos/lieutenant-dan-hurricane-boat-arrest.jpg", credit: "WWSB" },
    },
    {
      id: "walmart-trash-can-shoe-theft-ocala",
      date: "July 23, 2024",
      year: "2024",
      month: "July",
      day: "23",
      city: "Ocala",
      score: 81,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 14, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title:
        "Florida Man Hides Stolen Shoes Inside the Trash Can He's Buying, Switches the Tag for a 74-Cent Bobber",
      description:
        "An Ocala man allegedly conceals stolen Walmart merchandise inside a trash can he is purchasing and swaps a shoe's price tag for a 74-cent fishing bobber.",
      fullStory:
        "Marion County deputies say 38-year-old Eric Slaughter bought one trash can at a Walmart on Bahia Avenue in Ocala on July 23, 2024, but walked out with a second trash can that held a stolen $30 solar light and a pair of shoes with its price tag switched to a 74-cent fishing bobber. Surveillance video confirmed Slaughter's involvement, and when deputies asked him about the barcode swap, he admitted, 'That was stupid of me,' though he claimed he did not know the solar light was hidden inside the can. He was charged with felony larceny-retail theft; he has prior theft convictions dating back to 2006.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-did-not-know-why-he-stole-from-walmart-deputies-say-that-was-stupid-me.amp",
      photo: { src: "/photos/walmart-trash-can-shoe-theft-ocala.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "naked-tiktok-freezing-walk-lakeland",
      date: "November 11, 2025",
      year: "2025",
      month: "November",
      day: "11",
      city: "Lakeland",
      score: 84,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title:
        "Florida Man Walks Down Road Naked in 36-Degree Weather, Blames a TikTok Challenge He Had No Phone For",
      description:
        "A Lakeland man walking naked along a road in freezing weather tells deputies it was a TikTok challenge, despite not carrying a phone.",
      fullStory:
        "A driver spotted 41-year-old Anthony Day walking completely naked along Broken Arrow Trail in Lakeland just before 6 a.m. on November 11, 2025, with the temperature at 36 degrees. Day initially refused to identify himself, claiming he was 'protecting his privacy,' then gave deputies a false name and address before admitting the walk was supposedly a 'TikTok prank gone wrong.' Polk County Sheriff Grady Judd was skeptical, noting Day had no cell phone on him: 'You're really naked when you don't have your cell phone.' Day was charged with resisting an officer without violence, disorderly conduct, and exposure of sexual organs, and released on a $2,250 bond.",
      source: "ClickOrlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2025/11/21/tiktok-prank-gone-wrong-florida-man-takes-chilly-nighttime-stroll-buck-naked-sheriff-says/",
      photo: { src: "/photos/naked-tiktok-freezing-walk-lakeland.jpg", credit: "ClickOrlando" },
    },
    {
      id: "dunkin-donuts-fake-badge-discount",
      date: "November 6, 2013",
      year: "2013",
      month: "November",
      day: "6",
      city: "Trinity",
      score: 75,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 13, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title:
        "Florida Man Flashes Fake Badge and Gun at Dunkin' Donuts to Get a Discount, Comes Back the Next Day",
      description:
        "A Trinity man allegedly displays a fake police badge and a firearm at a Dunkin' Donuts to score a discount, then returns to the same shop the next day.",
      fullStory:
        "Pasco County deputies say Charles Barry visited a Dunkin' Donuts in Trinity on November 6, 2013, and flashed a fake police badge along with a firearm to get a discount on his order. An employee grew suspicious and reported him, but Barry returned to the same shop the next day, where staff wrote down his license plate before calling deputies. Sheriff Chris Nocco said Barry claimed he got the badge from his father, a police officer in New Jersey; the badge was confiscated and Barry was arrested on charges of impersonating a law enforcement officer and improper exhibition of a firearm.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/man-accused-of-impersonating-cop-to-get-dunkin-donuts-discounts",
      photo: { src: "/photos/dunkin-donuts-fake-badge-discount.jpg", credit: "Pasco County Sheriff's Office" },
    },
    {
      id: "onions-potatoes-produce-heist",
      date: "March 10, 2026",
      year: "2026",
      month: "March",
      day: "10",
      city: "Spring Hill",
      score: 72,
      rubric: { absurdity: 17, humor: 20, floridaFactor: 10, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title:
        "Florida Man Charged With Stealing More Than $600,000 in Onions and Potatoes",
      description:
        "A Spring Hill man impersonates wholesale produce companies to redirect truckloads of onions and potatoes and vanishes without paying.",
      fullStory:
        "Jason Canals, 39, of Spring Hill, was indicted on eight counts of interstate transport of stolen property after federal prosecutors said he ran a produce-diversion scheme against wholesale companies. Prosecutors say Canals used a legitimate company's name and email signature to order shipments of onions and potatoes, then redirected the trucks to other locations while the produce was still in transit and never paid for it. In other cases, he allegedly sent victims fake documentation claiming the shipments had already been prepaid. The scheme is accused of costing wholesalers more than $600,000 in stolen produce and wasted transportation costs, and Canals faces up to 10 years in federal prison if convicted.",
      source: "U.S. Department of Justice",
      sourceUrl:
        "https://www.justice.gov/usao-mdfl/pr/florida-man-arrested-stealing-more-half-million-dollars-onions-and-potatoes",
    },
    {
      id: "alligator-wendys-drive-thru",
      date: "October 11, 2015",
      year: "2015",
      month: "October",
      day: "11",
      city: "Loxahatchee",
      score: 91,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 19, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title:
        "Florida Man Throws Live Alligator Through a Wendy's Drive-Thru Window",
      description:
        "A Jupiter man picks up a live alligator off the road, orders a soft drink at a Wendy's drive-thru, and hurls the animal through the window.",
      fullStory:
        "Joshua Douglas James, 23, of Jupiter, picked up a live American alligator he found on the side of the road in Loxahatchee on October 11, 2015, placed it in his truck, then drove to a nearby Wendy's, ordered a large soft drink at the drive-thru, and threw the alligator through the window into the kitchen. Investigators identified James months later using a bank card he had used at a nearby gas station and surveillance footage timestamps, and he was arrested in February 2016. He was charged with aggravated assault with a deadly weapon without intent to kill and unlawful possession and transportation of an alligator. Florida Fish and Wildlife officers seized the gator, which was unharmed, and released it into a nearby canal, while a judge set James's bond at $6,000 and ordered him to stay out of every Wendy's in the state.",
      source: "ABC News",
      sourceUrl:
        "https://abcnews.com/US/florida-man-arrested-allegedly-tossing-alligator-wendys-drive/story?id=36815270",
      photo: { src: "/photos/alligator-wendys-drive-thru.jpg", credit: "Florida Fish and Wildlife Conservation Commission" },
    },
    {
      id: "box-head-phone-store-robbery",
      date: "June 3, 2023",
      year: "2023",
      month: "June",
      day: "3",
      city: "Miami Gardens",
      score: 74,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 12, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title:
        "Florida Man Robs Phone Repair Shop With a Cardboard Box on His Head, Gets Identified Anyway",
      description:
        "A man wearing a cardboard box over his head smashes display cases at a Miami Gardens phone repair shop and is identified from the surveillance video anyway.",
      fullStory:
        "Claude Vincent Griffin, 33, broke into Irepair Tech in Miami Gardens around 4 a.m. on June 3, 2023, wearing a cardboard box over his head as a disguise, shattered the store's glass display cases, and made off with 19 iPhones and about $8,000 in cash. Store owner Jeremias Berganza reviewed the surveillance footage, recognized Griffin's face through gaps in the box, and tracked him down at a nearby liquor store before calling police. Griffin was arrested and charged with grand theft, burglary, criminal mischief, cocaine possession, and resisting an officer without violence.",
      source: "NBC 6 South Florida",
      sourceUrl:
        "https://www.nbcmiami.com/news/local/man-arrested-after-video-shows-him-robbing-miami-gardens-phone-repair-store-with-box-on-his-head/3046964/",
      photo: { src: "/photos/box-head-phone-store-robbery.jpg", credit: "NBC 6 South Florida" },
    },
    {
      id: "dixie-county-lawnmower-meth",
      date: "August 19, 2026",
      year: "2026",
      month: "August",
      day: "19",
      city: "Old Town",
      score: 78,
      rubric: { absurdity: 19, humor: 18, floridaFactor: 18, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Pulled Over on Riding Lawnmower Found With Meth and a Hypodermic Needle",
      description:
        "A Dixie County man driving a red riding lawnmower down a county road is pulled over and found with methamphetamine, pills, and a hypodermic needle.",
      fullStory:
        "A Dixie County Sheriff's Office deputy spotted Roy Lee McDaniel driving a red riding lawnmower on NE 799th Street near Old Town on August 19, 2026, and pulled him over since the mower does not meet roadway safety standards. The deputy smelled marijuana, and McDaniel admitted he had smoked earlier before a search of a gray bag on the mower turned up crystal methamphetamine, Clonazepam pills without a prescription, and a hypodermic needle. He was arrested and charged with possession of methamphetamine, possession of a controlled substance without a prescription, and possession of drug paraphernalia.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-pulled-over-lawn-mower-busted-meth-weed",
    },
    {
      id: "lake-city-naked-meat-market-robbery",
      date: "December 23, 2025",
      year: "2025",
      month: "December",
      day: "23",
      city: "Lake City",
      score: 79,
      rubric: { absurdity: 21, humor: 19, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Naked Florida Man Robs Meat Market, Leaves a Trail of His Own Clothes for Police to Follow",
      description:
        "A Lake City man robs a meat market wearing nothing but a face covering and is tracked down after leaving a trail of clothing along his escape route.",
      fullStory:
        "Lake City police say 25-year-old Kobe Watkins robbed BJ's Meat Market on Main Boulevard on the night of December 23, 2025, wearing no clothing except a covering over his face. Surveillance footage and a trail of clothing he shed along his escape route helped officers set up a perimeter and quickly locate him nearby. He was taken to a hospital for evaluation before being booked into the Columbia County jail on charges of robbery with a weapon, exposure of sexual organs, grand theft, and criminal mischief.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/naked-florida-man-accused-robbing-meat-market-left-trail-clothing-leading-his-location",
      photo: { src: "/photos/lake-city-naked-meat-market-robbery.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "new-smyrna-golf-course-donut-joyride",
      date: "October 20, 2025",
      year: "2025",
      month: "October",
      day: "20",
      city: "New Smyrna Beach",
      score: 71,
      rubric: { absurdity: 17, humor: 18, floridaFactor: 14, unexpectedness: 10, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Golf Course Suffers Over $150,000 in Damage After Someone Does Donuts on the Green",
      description:
        "An unidentified driver tears up 7,000 square feet of turf doing donuts on a New Smyrna Beach golf course's putting green overnight, causing more than $150,000 in damage.",
      fullStory:
        "Someone drove a pickup truck onto the second hole putting green at The Club at Venetian Bay in New Smyrna Beach around 3:30 a.m. on October 20, 2025, and spun circular tire skids across the turf. An employee estimated the stunt tore up roughly 7,000 square feet of grass, and the club said repairs would cost more than $150,000 on top of lost revenue while the hole is out of play. A witness saw a truck leaving the area from a distance but could not provide a description, and New Smyrna Beach police are asking the public for tips.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-golf-course-hit-100k-damages-over-donut-joyride-police-say",
      photo: { src: "/photos/new-smyrna-golf-course-donut-joyride.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "fort-myers-tanning-bed-gym-arson",
      date: "July 22, 2025",
      year: "2025",
      month: "July",
      day: "22",
      city: "Fort Myers",
      score: 83,
      rubric: { absurdity: 22, humor: 20, floridaFactor: 15, unexpectedness: 13, headlineQuality: 9, sourceQuality: 4 },
      title: "Naked Florida Man Crawls Through Gym Ceiling and Hides in a Tanning Bed After Failed Arson Attempt",
      description:
        "A Fort Myers man strips naked at a Planet Fitness after being told to leave at closing, tries and fails to start a bathroom fire, then hides from deputies inside a tanning bed.",
      fullStory:
        "Staff at a Planet Fitness on South Tamiami Trail in Fort Myers asked 25-year-old Henrry Antunez-Avarado to leave at closing time on July 22, 2025, and he responded by stripping off his clothes and sprinting naked through the gym. Surveillance video showed him crawling into the ceiling and knocking down tiles, lying unclothed on a hydromassage bed, and attempting to start a fire in a bathroom before deputies found him hiding inside a tanning bed. The fire never caught, but he was arrested and charged with indecent exposure, arson, criminal mischief, and providing false information to law enforcement.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/naked-florida-man-hides-tanning-bed-after-trying-set-gym-fire-closing-time-lcso",
      photo: { src: "/photos/fort-myers-tanning-bed-gym-arson.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "palm-coast-ups-truck-shoplifter",
      date: "July 3, 2025",
      year: "2025",
      month: "July",
      day: "3",
      city: "Palm Coast",
      score: 79,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 14, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Rides on the Back of a Moving UPS Truck to Escape Deputies After Lowe's Shoplifting Attempt",
      description:
        "A Palm Coast man ditches roughly $1,500 in stolen Lowe's merchandise and tries to escape deputies by hitching a ride on the back of a moving UPS truck.",
      fullStory:
        "Flagler County deputies say 31-year-old Michael Daversa attempted to steal about $1,500 worth of merchandise from a Lowe's in Palm Coast on July 3, 2025, and abandoned the items and fled when deputies were called. A citizen later spotted a man riding on the back of a moving UPS truck along Palm Coast Parkway, and the UPS driver pulled over and ordered him off; detectives matched him to the shoplifting suspect through surveillance footage. Daversa was arrested on a grand theft shoplifting charge and held on $15,000 bond, with Sheriff Rick Staly saying he 'earned himself free same-day delivery' to the county jail.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-rides-back-ups-truck-avoid-deputies-after-trying-shoplift-from-lowes-officials",
      photo: { src: "/photos/palm-coast-ups-truck-shoplifter.jpg", credit: "FOX 35 Orlando" },
    },
    {
      id: "auburndale-deodorant-crash",
      date: "September 16, 2026",
      year: "2026",
      month: "September",
      day: "16",
      city: "Auburndale",
      score: 75,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 12, unexpectedness: 12, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Driver Applying Stick Deodorant Crashes Into Highway Barrier Wall",
      description:
        "A 22-year-old driver in Auburndale crashes into a crash-attenuator device and lands atop a concrete barrier wall while applying deodorant behind the wheel.",
      fullStory:
        "A 22-year-old driver was heading west on State Road 570 near Auburndale around 7 a.m. on September 16, 2026, when he became distracted while applying stick deodorant, struck a highway crash-attenuator device, and ended up on top of the concrete barrier wall in the road's center. No one was injured in the crash, and the Florida Highway Patrol had to clarify to curious onlookers that the deodorant found at the scene was a stick, not a spray can. Troopers said it remained unclear whether the driver would be cited.",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/florida-man-applying-deodorant-crashes-truck-on-highway-fhp-says/",
      photo: { src: "/photos/auburndale-deodorant-crash.jpg", credit: "CBS News Miami" },
    },
    {
      id: "st-johns-911-brag-about-fleeing",
      date: "May 4, 2019",
      year: "2019",
      month: "May",
      day: "4",
      city: "St. Johns County",
      score: 79,
      rubric: { absurdity: 18, humor: 22, floridaFactor: 14, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Calls 911 to Brag About Fleeing a Traffic Stop, Gets Arrested the Next Day",
      description:
        "A St. Johns County teenager evades a deputy's traffic stop by doing a donut around his car, then calls 911 about an hour later to brag about the getaway.",
      fullStory:
        "Nicholas Jones, 19, sped off after a St. Johns County deputy tried to pull him over on May 4, 2019, then called 911 roughly an hour later and told dispatchers, 'I like ran from a cop like 30 minutes to an hour ago. Like what do we pay you guys for.' Jones described spinning a donut around the deputy's car as he fled and bragged that no cop could catch him in his Hyundai Elantra. Deputies traced the call and arrested him the next day at a Ross clothing store, charging him with fleeing, drug possession, and a probation violation from a prior car theft case.",
      source: "CBS Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/deputies-man-calls-911-brag-after-fleeing-traffic-stop/",
    },
    {
      id: "port-charlotte-skinny-dipping-trespass",
      date: "July 20, 2021",
      year: "2021",
      month: "July",
      day: "20",
      city: "Port Charlotte",
      score: 68,
      rubric: { absurdity: 15, humor: 17, floridaFactor: 15, unexpectedness: 10, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Woman Refuses to Leave Stranger's Pool After Skinny-Dipping Uninvited",
      description:
        "A Port Charlotte woman strips down and goes swimming in a homeowner's pool without permission, then refuses to get out when deputies arrive.",
      fullStory:
        "Heather Kennedy, 42, was found floating nude in a homeowner's backyard pool in Port Charlotte on July 20, 2021, after neighbors reported her wandering the property and trying to get into a screened pool enclosure. The homeowner, Jim Clark, said Kennedy was 'basically just lying down, head on the bricks on the side of the pool, just totally incoherent,' and she refused to identify herself or leave the water when deputies showed up. She was arrested on charges of trespassing in a structure or conveyance and resisting an officer without violence.",
      source: "FOX13 Memphis",
      sourceUrl:
        "https://www.fox13memphis.com/news/trending/deputies-florida-woman-arrested-after-skinny-dipping-in-man-s-pool/article_508a7329-1e37-59c0-90f8-8c04f39b205d.html",
      photo: { src: "/photos/port-charlotte-skinny-dipping-trespass.jpg", credit: "Charlotte County Sheriff's Office" },
    },
    {
      id: "naples-port-a-potty-fentanyl",
      date: "March 20, 2022",
      year: "2022",
      month: "March",
      day: "20",
      city: "Naples",
      score: 71,
      rubric: { absurdity: 17, humor: 18, floridaFactor: 13, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Trapped Inside a Port-a-Potty Found With Fentanyl When Deputies Free Him",
      description:
        "A Naples man gets his foot stuck closing a port-a-potty door and is heard screaming for help, and the deputies who free him find fentanyl and a syringe inside.",
      fullStory:
        "James Gousse, 34, was stuck inside a portable toilet on Seagrape Avenue in Naples on the evening of March 20, 2022, after his foot became lodged in the door, and nearby residents called deputies when they heard him shouting for help. Once Collier County deputies pried the door open and got Gousse out, they found a baggie of powder that tested positive for fentanyl, along with a syringe and several smaller bags inside the toilet. He was arrested on two drug possession charges.",
      source: "WFLA",
      sourceUrl:
        "https://www.wfla.com/news/florida/florida-man-found-with-drugs-after-getting-trapped-in-port-a-potty/",
    },
    {
      id: "port-charlotte-pumpkin-evidence-fraud",
      date: "October 31, 2023",
      year: "2023",
      month: "October",
      day: "31",
      city: "Port Charlotte",
      score: 68,
      rubric: { absurdity: 16, humor: 18, floridaFactor: 12, unexpectedness: 10, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Steals Coworker's Credit Card, Buys a Pumpkin and Beer, Gets Arrested on Halloween",
      description:
        "A Port Charlotte man uses a coworker's stolen credit card to buy beer and a pumpkin at Publix, and deputies seize the carved pumpkin as evidence.",
      fullStory:
        "Edward Atwood, 39, was identified from surveillance footage wearing a Chili's hat after a coworker's wallet went missing from the restaurant where they both worked, and deputies say he used her credit card to buy beer and a pumpkin at a nearby Publix. Charlotte County deputies arrested Atwood on Halloween, October 31, 2023, on a charge of unauthorized use of a credit card, and collected the carved pumpkin from his home as evidence. Sheriff Bill Prummell said, 'All jokes aside, it is sad that an individual would do this to anyone, but especially someone with whom they work.'",
      source: "WFLA",
      sourceUrl:
        "https://www.wfla.com/news/florida/florida-man-arrested-on-halloween-for-credit-card-fraud-pumpkin-seized-as-evidence-deputies-say/",
      photo: { src: "/photos/port-charlotte-pumpkin-evidence-fraud.jpg", credit: "Charlotte County Sheriff's Office" },
    },
    {
      id: "port-st-lucie-off-grid-fdle-letter",
      date: "November 13, 2024",
      year: "2024",
      month: "November",
      day: "13",
      city: "Port St. Lucie",
      score: 79,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 12, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Forges Letter Claiming to Be an 'Off-Grid' Undercover Agent to Dodge an Apartment Background Check",
      description:
        "A Port St. Lucie man submits a typo-riddled forged letter claiming he is a secret FDLE agent who cannot be background-checked, all to lease an apartment.",
      fullStory:
        "William Dennis Milstead, 64, gave a real estate agency a falsified letter claiming he had worked undercover for the Florida Department of Law Enforcement since 2006 as part of a fictional 'Off Grid Command Unit' that exempted him from a routine rental background check, according to FDLE. Investigators said the letter was riddled with grammar and spelling errors, and Milstead already had 13 prior felony arrests, including two earlier convictions for impersonating a police officer in 2002 and 2016. He was arrested on November 13, 2024, on charges of falsely impersonating a police officer, making a false statement to obtain property, and using a two-way communication device to commit a felony, then released after posting an $11,000 bond.",
      source: "Florida Department of Law Enforcement",
      sourceUrl:
        "https://www.fdle.state.fl.us/news/2024/november/fdle-arrests-st-lucie-man-for-impersonating-a-law-enforcement-officer",
      photo: { src: "/photos/port-st-lucie-off-grid-fdle-letter.jpg", credit: "Florida Department of Law Enforcement" },
    },
    {
      id: "palm-coast-circle-k-lottery-theft",
      date: "September 17, 2026",
      year: "2026",
      month: "September",
      day: "17",
      city: "Palm Coast",
      score: 72,
      rubric: { absurdity: 17, humor: 19, floridaFactor: 13, unexpectedness: 10, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Woman Steals $6,500 in Misprinted Lottery Tickets, Sheriff Says She Only Won a Trip to Jail",
      description:
        "A Palm Coast convenience store manager scans and cashes in over $6,500 worth of lottery tickets a coworker printed by mistake, spending some of the winnings on more scratch-offs.",
      fullStory:
        "Leandra Tarpley, 31, an assistant manager at a Palm Coast Circle K, allegedly kept a batch of ten lottery tickets a coworker had accidentally printed instead of turning them in, scanning them herself, collecting the winnings, and using part of the payout to buy more scratch-off tickets while pocketing the rest. Flagler County deputies said surveillance video and lottery records contradicted her initial claim that she had only received free tickets, and she was arrested on September 17, 2026 on a grand theft charge after taking more than $6,500 total. Sheriff Rick Staly summed up her outcome: 'Now, the only thing she won was a trip to the Green Roof Inn.'",
      source: "ClickOrlando.com / WKMG News 6",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/09/18/circle-k-worker-jailed-after-cashing-stolen-florida-lottery-tickets-sheriff-says/",
      photo: { src: "/photos/palm-coast-circle-k-lottery-theft.jpg", credit: "ClickOrlando" },
    },
    {
      id: "lakeland-facebook-taunt-grady-judd",
      date: "June 19, 2025",
      year: "2025",
      month: "June",
      day: "19",
      city: "Lakeland",
      score: 75,
      rubric: { absurdity: 16, humor: 22, floridaFactor: 12, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Taunts Sheriff on Facebook, Gets Arrested the Same Day",
      description:
        "A wanted Lakeland man posts on Facebook daring the Polk County Sheriff's Office to catch him, and officers arrest him within hours of seeing it.",
      fullStory:
        "Aaron Johnson, who had multiple outstanding felony warrants, posted on Facebook taunting the Polk County Sheriff's Office and Sheriff Grady Judd, writing 'Ya'll too busy fishing' and 'I done out ran yall several time' under the hashtag '#GradyCan'tFindMe.' The Lakeland Police Department responded publicly with 'Challenge accepted,' tracked Johnson down, and arrested him on June 19, 2025 for violating his pretrial release and on his outstanding warrants. The Polk County Sheriff's Office capped it off online with, 'You done messed up A-aron!'",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/wanted-florida-man-arrested-after-taunting-polk-county-sheriff-grady-judd-online-challenge-accepted",
      photo: { src: "/photos/lakeland-facebook-taunt-grady-judd.jpg", credit: "FOX 13 Tampa Bay" },
    },
    {
      id: "dundee-vending-machine-smackdown",
      date: "April 25, 2022",
      year: "2022",
      month: "April",
      day: "25",
      city: "Dundee",
      score: 68,
      rubric: { absurdity: 18, humor: 18, floridaFactor: 11, unexpectedness: 9, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Punches Hole in Vending Machine After It Dispenses the Wrong Soda",
      description:
        "A Dundee man repeatedly punches a motel vending machine that gave him the wrong drink and kept his money, causing over $1,500 in damage.",
      fullStory:
        "Cory Layne, 33, was staying at the Economy Motor Lodge in Dundee when a Coca-Cola vending machine dispensed the wrong drink and failed to return his money, and he responded by repeatedly punching the machine until he put a hole in it, causing an estimated $1,500 in damage. A motel guest witnessed the outburst and called police, who later found Layne hiding in a wooded area behind a nearby Winn-Dixie and arrested him on a felony criminal mischief charge. An officer noted in the report that it was 'better to hit a machine than hit a person.'",
      source: "Newsweek",
      sourceUrl:
        "https://www.newsweek.com/florida-man-jailed-after-alleged-vending-machine-smackdown-over-soda-1707835",
    },
    {
      id: "jacksonville-fentanyl-manifestation-letter",
      date: "August 28, 2026",
      year: "2026",
      month: "August",
      day: "28",
      city: "Jacksonville",
      score: 67,
      rubric: { absurdity: 20, humor: 12, floridaFactor: 10, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Writes Himself a 'Manifestation' Letter Saying Police Will Never Catch Him, Gets Raided Days Later",
      description:
        "A Jacksonville man keeps a handwritten note declaring that he 'can't be stopped' and that no police will find him, and JSO's SWAT team raids his house and finds hundreds of thousands of doses worth of fentanyl.",
      fullStory:
        "Jacksonville Sheriff's Office detectives searched a home in the Westside's Biltmore neighborhood on August 28, 2026 and arrested Christopher Herndon, 41, after finding 849.2 grams of fentanyl, more than 400,000 potentially lethal doses, along with 1.33 kilograms of methamphetamine, 1.25 kilograms of powder cocaine, 57.3 grams of crack cocaine, marijuana, nearly $12,000 in cash, and drug-packaging equipment. Detectives also found a handwritten note in which Herndon had written himself a manifestation declaring, 'I will meet a powerful plug on fentanyl an every other drug I deal with. I can't be stopped' and 'Everything I touch will succeed.' Herndon was charged with ten counts including drug trafficking and maintaining a drug house, and was released on $300,000 bond.",
      contentNote:
        "This is a serious drug-trafficking case involving a large quantity of fentanyl, not a lighthearted incident.",
      source: "Action News Jax (WJAX)",
      sourceUrl:
        "https://www.actionnewsjax.com/news/local/accused-drug-dealers-manifestation-letter-found-during-jso-fentanyl-bust-i-cant-be-stopped/EQHLAYYZQJCOFKYKGNZ6JNKPM4/",
      photo: { src: "/photos/jacksonville-fentanyl-manifestation-letter.jpg", credit: "Action News Jax" },
    },
    {
      id: "g-string-target-parking-lot",
      date: "September 6, 2026",
      year: "2026",
      month: "September",
      day: "6",
      city: "Oviedo",
      score: 78,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 15, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Wearing Only a G-String and Sneakers Arrested in Target Parking Lot",
      description:
        "A Florida man is arrested for indecent exposure after being found wearing only a teal G-string and sneakers in a Target parking lot.",
      fullStory:
        "Nicholas Lydic, 41, of Longwood, was confronted by a Seminole County deputy after a caller reported a man touching himself while wearing only a teal G-string and white tennis shoes outside his car in the parking lot of a Target on Oviedo Mall Boulevard. Lydic told the deputy he was 'outside his car changing because he got wet' and denied the other allegations, but was charged with indecent exposure of sexual organs. A search of his vehicle turned up a backpack containing women's underwear and multiple sex toys, and records showed a prior indecent exposure conviction from the previous year in Volusia County.",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/09/09/man-in-g-string-accused-of-indecent-exposure-at-oviedo-target-parking-lot/",
    },
    {
      id: "winn-dixie-self-checkout-loyalty-card",
      date: "February 4, 2026",
      year: "2026",
      month: "February",
      day: "4",
      city: "Riverview",
      score: 75,
      rubric: { absurdity: 19, humor: 18, floridaFactor: 12, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Steals Nearly $10,000 in Groceries at Self-Checkout, Gets Caught Using His Own Loyalty Card Every Time",
      description:
        "A Riverview man allegedly steals almost $10,000 in groceries from Winn-Dixie self-checkout lanes over eight months while scanning his own loyalty card on every visit.",
      fullStory:
        "Julian Mitchell, 44, of Riverview, is accused of manipulating self-checkout registers at four Hillsborough County Winn-Dixie stores between March 2025 and February 2026, making off with nearly $10,000 worth of steaks, chicken wings, laundry detergent, diapers, and toilet paper. Detectives say Mitchell visited the same stores more than 100 times and used the same loyalty number on every trip, which let them trace the pattern of thefts back to him. Mitchell, who was on probation for prior drug charges, was arrested and booked into the Hillsborough County jail, with Sheriff Chad Chronister saying the arrest 'sends a clear message that organized retail theft will not be tolerated in Hillsborough County.'",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-accused-manipulating-winn-dixie-self-checkouts-taking-nearly-10k-groceries-over-8-months",
      photo: { src: "/photos/winn-dixie-self-checkout-loyalty-card.jpg", credit: "Hillsborough County Sheriff's Office" },
    },
    {
      id: "john-publix-steals-from-publix",
      date: "May 27, 2025",
      year: "2025",
      month: "May",
      day: "27",
      city: "Hollywood",
      score: 94,
      rubric: { absurdity: 23, humor: 24, floridaFactor: 18, unexpectedness: 14, headlineQuality: 10, sourceQuality: 5 },
      title: "Florida Man Named John Publix Arrested for Shoplifting From a Publix",
      description:
        "A Hollywood man named John Publix is arrested after stealing about $25 worth of groceries from a Publix supermarket while wearing a dress and a mask.",
      fullStory:
        "A 26-year-old man identified in police and court records as John Publix walked into a Publix on Polk Street in Hollywood wearing a black and pink dress, a black wrap, and a mask, filled a store bag with bananas, water, Coke Zero, coffee, and fried shrimp totaling $25.27, and walked out without paying. Officers found him a few blocks away after he had ditched the dress and mask, and he was booked on petit theft, resisting without violence, and battery on a law enforcement officer. The arresting officer noted that Publix was 'detained wearing only black tight pants, no shirt and gray socks' and that he 'slipped my hand several times' while being taken into custody.",
      source: "Local 10 (WPLG)",
      sourceUrl:
        "https://www.local10.com/news/local/2025/05/30/south-florida-man-named-john-publix-arrested-after-stealing-from-publix-records-say/",
    },
    {
      id: "walmart-delivery-drone-shot-clermont",
      date: "June 27, 2024",
      year: "2024",
      month: "June",
      day: "27",
      city: "Clermont",
      score: 73,
      rubric: { absurdity: 18, humor: 18, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "72-Year-Old Florida Man Shoots Down Walmart Delivery Drone He Thought Was Spying on Him",
      description:
        "A 72-year-old Clermont man shoots a Walmart delivery drone out of the sky, convinced it was surveilling his home.",
      fullStory:
        "Dennis Winn, 72, spotted a drone flying over his Clermont home during a Walmart marketing campaign testing mock deliveries in the area and, believing it was watching his property as he suspected other drones had before, grabbed a gun and fired at it, causing about $2,500 in damage to its payload system. Lake County deputies arrested Winn and charged him with shooting at an aircraft, criminal mischief with damage over $1,000, and discharging a firearm on residential property.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-arrested-after-shooting-walmart-delivery-drone-out-sky-deputies-say",
      photo: { src: "/photos/walmart-delivery-drone-shot-clermont.jpg", credit: "Lake County Sheriff's Office" },
    },
    {
      id: "bso-cruiser-ballistic-vest",
      date: "September 23, 2026",
      year: "2026",
      month: "September",
      day: "23",
      city: "Fort Lauderdale",
      score: 85,
      rubric: { absurdity: 22, humor: 20, floridaFactor: 17, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Woman Steals a Marked Sheriff's Cruiser, Drives It 100 Miles, and Is Found Wearing a Deputy's Ballistic Vest",
      description:
        "A Fort Lauderdale woman allegedly steals a marked Broward Sheriff's Office cruiser, drives it nearly 100 miles, and is caught in the woods wearing an agency ballistic vest.",
      fullStory:
        "Shannon Marie Dillon, 42, of Fort Lauderdale, allegedly took a marked Broward Sheriff's Office Dodge Charger from the Public Safety Building parking lot shortly after 9 p.m. on September 23, 2026, then drove it about 100 miles north before abandoning it on the Gatlin Boulevard off-ramp in St. Lucie County. Deputies found her hiding in a nearby wooded area wearing an outer ballistic vest bearing Broward Sheriff's Office insignia. She was charged with grand theft of law enforcement equipment, unlawful use of a police badge or vehicle, possession of a weapon by a convicted felon, drug paraphernalia possession, driving with a suspended license, and resisting without violence. At a bizarre bond court appearance where she smiled and laughed, Dillon told the judge, 'Thank you very much judge, and I will not disappoint you.'",
      source: "NBC 6 South Florida",
      sourceUrl:
        "https://www.nbcmiami.com/news/local/woman-accused-of-stealing-marked-bso-car-makes-bizarre-bond-court-appearance/3863060/",
      photo: { src: "/photos/bso-cruiser-ballistic-vest.jpg", credit: "St. Lucie County Sheriff's Office" },
    },
    {
      id: "canoe-fugitive-flagler",
      date: "September 18, 2026",
      year: "2026",
      month: "September",
      day: "18",
      city: "Flagler County",
      score: 77,
      rubric: { absurdity: 18, humor: 19, floridaFactor: 15, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Fugitive Flees Into the Woods, Gets Stranded, and Is Rescued by a Neighbor's Canoe",
      description:
        "A wanted Florida woman flees deputies into the woods, becomes stranded on a peninsula across a canal, and has to be retrieved by a borrowed canoe.",
      fullStory:
        "Tiffani Driggers, 28, ran into a wooded area on September 18, 2026 after Flagler County deputies responded to a trespassing complaint at a self-storage facility, prompting a search that included a K-9 unit, a drone, and a helicopter. Hours later a resident heard her calling for help from a wooded peninsula surrounded by a canal, and deputies borrowed a neighbor's canoe to paddle out and retrieve the exhausted, stranded fugitive. Driggers, who had an active felony violation-of-probation warrant, was evaluated by fire rescue and then booked and held without bond. Sheriff Rick Staly said, 'Whether it takes a patrol car, K-9, drone, helicopter, or canoe, our deputies will find a way to get the job done.'",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/fugitive-rescued-by-canoe-after-fleeing-deputies-flagler-county/RZNU7X7NQJDHLDJGTXTYLNCNMQ/",
      photo: { src: "/photos/canoe-fugitive-flagler.jpg", credit: "WFTV" },
    },
    {
      id: "trading-cards-target-deputies",
      date: "September 21, 2026",
      year: "2026",
      month: "September",
      day: "21",
      city: "Palm Coast",
      score: 82,
      rubric: { absurdity: 20, humor: 21, floridaFactor: 15, unexpectedness: 13, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Pair Tries to Steal $2,500 in Trading Cards From a Target Where Deputies Were Already Standing",
      description:
        "Two fugitives allegedly try to steal more than $2,500 in trading cards from a Palm Coast Target while deputies happen to be inside investigating another theft.",
      fullStory:
        "Andrew Simmons, 27, and Madeline Whaley, 35, both of Jacksonville, allegedly tried to walk out of a Palm Coast Target with more than $2,500 worth of sports trading cards on September 21, 2026, not realizing Flagler County deputies were already inside the store working an unrelated theft case. Deputies stopped the pair and reported finding methamphetamine, fentanyl, a stolen handgun, and multiple outstanding warrants between them. Simmons was booked on grand theft, drug possession, and four warrants, while Whaley faced charges including accessory after the fact, grand theft of a firearm, and possession of a weapon by a convicted felon. Sheriff Rick Staly said, 'They picked the wrong store in the wrong county at the wrong time, as unfortunately for them, deputies were literally waiting.'",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/09/24/shoplifting-scheme-backfires-for-two-fugitives-caught-at-palm-coast-target-with-drugs-stolen-gun/",
      photo: { src: "/photos/trading-cards-target-deputies.jpg", credit: "Flagler County Sheriff's Office" },
    },
    {
      id: "septic-tank-uhaul-theft",
      date: "February 23, 2026",
      year: "2026",
      month: "February",
      day: "23",
      city: "Dunnellon",
      score: 74,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 13, unexpectedness: 11, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Fails to Steal a Septic Tank With a Corolla, Returns Next Day With a U-Haul",
      description:
        "A Florida man's failed attempt to steal a septic tank in a sedan is followed by a successful one in a rented U-Haul truck the very next day.",
      fullStory:
        "Alfio Nocifora allegedly tried to steal a septic tank from a Dunnellon construction site using his 2013 Toyota Corolla on February 22, 2026, but fled when a Jeep Cherokee pulled up to the site. He returned the next day with a rented U-Haul truck, loaded up the septic tank along with about $2,500 worth of electrical pipe, and covered the truck's license plate and U-Haul ID number with tape. Marion County deputies said surveillance video from both days led them straight to him, and he was charged with grand theft, unlawful use of a two-way device, and intentionally obscuring a license plate during the commission of a crime.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/man-arrested-after-stealing-septic-tank-marion-county-deputies-say/VCY3APP3NZALHKLRNB42PQDHGU",
      photo: { src: "/photos/septic-tank-uhaul-theft.jpg", credit: "Marion County Sheriff's Office" },
    },
    {
      id: "zip-tied-iguanas-truck-bed",
      date: "April 30, 2026",
      year: "2026",
      month: "April",
      day: "30",
      city: "Winter Haven",
      score: 87,
      rubric: { absurdity: 22, humor: 20, floridaFactor: 19, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Traffic Stop Turns Up 13 Live Iguanas With Their Feet Zip-Tied Together",
      description:
        "A routine traffic stop for a broken tag light leads Florida troopers to a truck bed full of live iguanas with their feet bound in zip ties.",
      fullStory:
        "Florida Highway Patrol troopers pulled over Rendon Casildo-Acdiel, 32, near Winter Lake Road and Thornhill Road in Winter Haven on April 30, 2026, for a missing trailer tag light, then found 13 live iguanas with their feet zip-tied together in the truck bed alongside five coolers of iced tilapia. Casildo-Acdiel told troopers he had driven from Miami for coconuts and then to Polk County for the fish before heading back to North Carolina. He was arrested on a suspended Georgia driver's license and three outstanding warrants, and the Florida Fish and Wildlife Conservation Commission took over investigating the iguanas.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/polk-county-driver-caught-thirteen-live-iguanas-tied-up-truck-fhp",
      photo: { src: "/photos/zip-tied-iguanas-truck-bed.jpg", credit: "Florida Highway Patrol" },
    },
    {
      id: "85-year-old-viral-racing-arrest",
      date: "June 13, 2026",
      year: "2026",
      month: "June",
      day: "13",
      city: "Leesburg",
      score: 79,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 14, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "85-Year-Old Florida Man Hits 110 MPH Trying to Escape a Racing Corvette",
      description:
        "An 85-year-old Florida man is charged with racing after deputies clock him at 110 miles per hour on U.S. 27 alongside a Corvette.",
      fullStory:
        "Lake County sheriff's deputies stopped William Bosworth, then 85, on U.S. 27 near Leesburg on June 13, 2026, after clocking his Nissan 350Z at 110 mph in a 55 mph zone alongside a Corvette driven by Philip Signorino, 57, who was allegedly going 125 mph. Bosworth insisted he wasn't racing and was only speeding up to get away after the Corvette swerved into his lane, but he was charged with racing and violating Florida's 'super speeder' dangerous excessive speeding law. He was sentenced to a year of probation, a $500 fine, a driver improvement course, and a one-year license suspension, and later said the viral attention over the arrest left him 'devastated,' adding, 'I'm not a street racer.'",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/09/28/85-year-old-florida-man-whose-110-mph-racing-arrest-went-viral-speaks-out/",
      photo: { src: "/photos/85-year-old-viral-racing-arrest.jpg", credit: "WKMG News 6" },
    },
    {
      id: "70-year-old-dismantles-stolen-trailer",
      date: "August 28, 2026",
      year: "2026",
      month: "August",
      day: "28",
      city: "Palm Coast",
      score: 72,
      rubric: { absurdity: 17, humor: 17, floridaFactor: 15, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "70-Year-Old Florida Man Steals a Boat Trailer and Dismantles It in His Backyard",
      description:
        "A 70-year-old Florida man is arrested after license plate readers help deputies trace a stolen boat trailer to his backyard, where he had already taken it apart.",
      fullStory:
        "Jonah Depeters, 70, of Palm Coast, allegedly loaded a disabled personal watercraft trailer into his Jeep pickup from Herschel King Park's boat ramp on August 26, 2026, after the owner had left it there with permission from Flagler County Parks and Recreation while its axle was repaired. Automatic license plate reader technology and the Real Time Crime Center helped deputies identify Depeters within 72 hours, and when they arrived at his home they found the trailer already dismantled in his backyard. Depeters claimed he thought the trailer was abandoned because its license plate had been removed, and he was charged with grand theft and criminal mischief. Sheriff Rick Staly said, 'We solved this case and arrested the thief in less than 72 hours.'",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/09/04/license-plate-reader-data-helps-nab-palm-coast-man-accused-of-stealing-trailer-from-boat-ramp-sheriff-says/",
      photo: { src: "/photos/70-year-old-dismantles-stolen-trailer.jpg", credit: "Flagler County Sheriff's Office" },
    },
    {
      id: "hammer-wrong-suv-revenge-publix",
      date: "February 17, 2026",
      year: "2026",
      month: "February",
      day: "17",
      city: "Ormond-by-the-Sea",
      score: 74,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 12, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Breaks Into a Publix Parking Lot SUV With a Hammer, Realizes It's the Wrong Car",
      description:
        "A Florida man allegedly smashes a stranger's SUV with a hammer in a Publix parking lot, believing it belonged to his ex-girlfriend.",
      fullStory:
        "Justin Allen, 37, allegedly broke into an SUV in a Publix parking lot in Ormond-by-the-Sea on February 17, 2026, and was found by deputies sitting in the passenger seat hitting the in-car radio with a hammer. Body camera footage showed Allen explaining he was trying to collect items he believed belonged to his ex-girlfriend, but the SUV actually belonged to a Publix employee working inside the store at the time, and the damage totaled around $17,000. Allen was charged with burglary, criminal mischief, and cocaine possession, then posted a $10,500 bond and was released the same night.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/man-accused-smashing-suv-with-hammer-publix-parking-lot/ZKQFL2JERBAB5JPFC7X5UHEYAA/",
      photo: { src: "/photos/hammer-wrong-suv-revenge-publix.jpg", credit: "Volusia Sheriff's Office" },
    },
    {
      id: "taped-together-lottery-ticket",
      date: "April 17, 2024",
      year: "2024",
      month: "April",
      day: "17",
      city: "Pensacola",
      score: 79,
      rubric: { absurdity: 21, humor: 20, floridaFactor: 13, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Woman Tapes Two Losing Lottery Tickets Together, Tries to Claim $1 Million Prize",
      description:
        "A Florida woman staples together two losing scratch-off lottery tickets and submits the spliced result as a winning $1 million ticket.",
      fullStory:
        "Kira Lee Enders, 36, of DeFuniak Springs, brought a laminated scratch-off ticket to the Florida Lottery's claims office in Pensacola on March 1, 2024, claiming it was a $1 million winner in the '500X The Cash' game, with Dakota Jones, 32, accompanying her. Investigators found the ticket had been pieced together from the top half of one losing ticket and the bottom half of another, taped and laminated to hide the seam, and that Enders had written her own name and address directly on it. When investigators called her back in for more paperwork, both were arrested at the lottery office on April 17, 2024. Escambia County Sheriff Chip Simmons said, 'You're not a lottery winner, you're a criminal,' and Enders was charged with grand theft over $100,000 and presenting and altering a lottery ticket with intent to defraud, while Jones was charged as a principal to the same offenses.",
      source: "WEAR ABC 3",
      sourceUrl:
        "https://weartv.com/news/local/couple-faces-charges-for-allegedly-altering-florida-lottery-ticket-into-1-million-winner",
      photo: { src: "/photos/taped-together-lottery-ticket.jpg", credit: "Escambia County Sheriff's Office" },
    },
    {
      id: "dealership-heist-candy-cologne-break",
      date: "November 15, 2026",
      year: "2026",
      month: "November",
      day: "15",
      city: "Hialeah Gardens",
      score: 76,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 13, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Steals $200,000 in Cars From a Dealership, Stops to Eat Candy and Try On the Owner's Cologne",
      description:
        "A Florida man allegedly steals five cars from a used-car lot, pausing mid-heist to eat the owner's candy, spray his cologne, and change clothes.",
      fullStory:
        "Police say Michael Guevara, 35, broke into Cabrera's Auto in Hialeah Gardens early on Sunday, November 15, 2026, using a crowbar and claw hammer he picked up behind the business, then drove off five vehicles worth more than $200,000. Surveillance video showed him going through bags, changing his outfit, eating candy, and spraying on the owner's cologne before taking the key fobs. Police tracked one of the cars, a BMW that still had a 'For Sale' decal on the windshield, to his home and arrested him at gunpoint as he walked up to it, and all five cars were recovered undamaged. 'He actually ate a lot of candy, and later the wrappers were found inside the BMW, and he sprayed on some of my cologne!' owner Ramon Cabrera said; Guevara faces burglary, grand theft, and burglary tools charges, and a judge denied him house arrest.",
      source: "WSVN 7News",
      sourceUrl: "https://wsvn.com/news/local/miami-dade/hialeah-gardens-car-heist-arrest/",
    },
    {
      id: "deputy-gator-patrol-car-ride",
      date: "October 31, 2026",
      year: "2026",
      month: "October",
      day: "31",
      city: "Kissimmee",
      score: 78,
      rubric: { absurdity: 17, humor: 18, floridaFactor: 19, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Deputy Catches Alligator With His Bare Hands, Gives It a Ride in the Back of His Patrol Car",
      description:
        "An Osceola County deputy grabs a wandering alligator in a tourist-area parking lot, duct-tapes its snout, and drives it to a lake in his back seat.",
      fullStory:
        "On October 31, 2026, Osceola County Deputy Nicholas Pippin responded to a report of an alligator wandering a parking lot on Blake Boulevard in Kissimmee, near the Celebration Hardware Company. Pippin caught the gator with his bare hands, secured its mouth with duct tape, and loaded it into the back seat of his patrol car like any other passenger. He then drove it to Lake Cecile and released it, and the sheriff's office shared the body camera footage of the whole operation.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/watch-osceola-deputy-wrangles-alligator-with-bare-hands-gives-it-ride-patrol-car/HAQ66KAHJFEFTFUMRVS2A34P6M/",
    },
    {
      id: "drunk-driver-tractor-tow-crashed-truck",
      date: "June 24, 2026",
      year: "2026",
      month: "June",
      day: "24",
      city: "Callahan",
      score: 78,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Crashes His Truck Into a Ditch, Comes Back on a Tractor to Tow It Out, Gets a DUI",
      description:
        "A Florida man who crashes his pickup into a ditch returns to the scene driving a tractor to pull it out, in front of the deputies investigating the crash.",
      fullStory:
        "Nassau County deputies responding to a single-vehicle crash near Callahan on June 24, 2026, were told the driver had walked off to a nearby home, and while they were still on scene he came back driving a tractor, explaining on bodycam, 'I'm going to hook a tractor to it and pull it out.' Deputies watched him trip and fall over the tractor, and he told them he had been on the phone with a friend and had no idea how the crash happened. Inside the crashed truck they found a 15-pack of cold beer and several open containers, and after a field sobriety exercise he was arrested for DUI, telling a deputy he did not know the law covered any motor vehicle. The sheriff's office summed it up online: 'DUI laws apply to ALL motor vehicles...yes, including tractors.'",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/video-drunk-florida-man-drives-tractor-retrieve-pickup-truck-he-crashed-earlier-ditch-ncso",
    },
    {
      id: "villages-tailgate-rum-dui-alphabet",
      date: "November 11, 2026",
      year: "2026",
      month: "November",
      day: "11",
      city: "The Villages",
      score: 68,
      rubric: { absurdity: 16, humor: 18, floridaFactor: 13, unexpectedness: 10, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Found Balancing on His Truck's Tailgate After Morning Rum and Cokes Recites the Alphabet as 'O, P, X, Y, Z'",
      description:
        "A 66-year-old Florida man is found standing on his pickup's tailgate at 10 a.m. trying to load a utility vehicle and is arrested for DUI after three rum and Cokes.",
      fullStory:
        "Sumter County deputies answering a drunk driver complaint around 10 a.m. on Wednesday, November 11, 2026, found Jon E.S. Reiwoldt, 66, of Lady Lake, standing on the tailgate of a red Toyota Tundra near the Morse Gate in The Villages, trying to load a small utility vehicle with the keys still in the ignition. He first blamed his eyes on diabetes, but paramedics found his blood sugar normal and smelled alcohol, and he admitted to three rum and Coca-Colas. He missed all nine heel-to-toe steps, recited the alphabet as 'A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, X, Y, Z,' and blew .186 and .184. He was charged with DUI and held on $1,000 bond.",
      source: "Villages-News.com",
      sourceUrl:
        "https://www.villages-news.com/2026/11/12/tailgate-balancing-morning-rum-drinker-busted-for-dui-near-morse-gate/",
    },
    {
      id: "stolen-boat-motor-golf-cart-spray-paint",
      date: "November 13, 2026",
      year: "2026",
      month: "November",
      day: "13",
      city: "Wildwood",
      score: 67,
      rubric: { absurdity: 16, humor: 15, floridaFactor: 15, unexpectedness: 10, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Steals a Boat Motor, Hauls It Away Strapped to a Golf Cart, and Spray-Paints It to Match His Own Boat",
      description:
        "A Wildwood man allegedly straps a stolen mud motor to a golf cart, drives it home, and repaints it to match his own Jon boat.",
      fullStory:
        "Brandon Martinez Chavez, 21, was arrested on Friday, November 13, 2026, after investigators say he led a group onto a neighbor's property in Wildwood on a golf cart, removed a 212cc Predator mud motor, Swamp Runner kit, and custom throttle grip worth about $1,000 from a 12-foot Jon boat, and strapped the motor to the golf cart to haul it home. Investigators say he then spray-painted the motor to match his own Jon boat, but on October 4 the owner spotted his motor mounted on another boat at a Wildwood home anyway. Chavez claimed he had bought the used motor for $400, and he was charged with felony grand theft and released on $2,500 bond.",
      source: "Villages-News.com",
      sourceUrl:
        "https://www.villages-news.com/2026/11/16/wildwood-man-arrested-after-allegedly-strapping-stolen-boat-motor-to-golf-cart/",
    },
    {
      id: "walking-dead-comic-deceased-friend",
      date: "September 30, 2026",
      year: "2026",
      month: "September",
      day: "30",
      city: "Merritt Island",
      score: 61,
      rubric: { absurdity: 14, humor: 14, floridaFactor: 11, unexpectedness: 10, headlineQuality: 7, sourceQuality: 5 },
      title: "Florida Man Pawns a Stolen First-Edition 'Walking Dead' Comic the Same Day It Vanished, Says a Dead Friend Left It to Him",
      description:
        "A Merritt Island man allegedly pawns a stolen $2,000 'Walking Dead' comic hours after it disappears from a comic shop, then blames a deceased friend.",
      fullStory:
        "A graded first-edition 'Walking Dead' comic book valued at $2,000 disappeared from Defender Comics in Cape Canaveral on June 19, 2026, and the same day it turned up at a Port Orange pawn shop, where staff and security footage identified the seller as John Anthony Higgins, 63, of Merritt Island. When a Brevard County deputy reached him on September 30, 2026, Higgins said he had gotten the comic from a friend who had since died. 'He advised he obtained the comic book from a deceased friend in March of 2026,' the affidavit states, noting the dates did not add up, and Higgins, who also had an active warrant in a separate petit theft case, was charged with dealing in stolen property and giving false verification of ownership to a pawnbroker, with bond set at $26,000.",
      source: "WKMG News 6",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/10/02/rare-comic-book-lands-central-florida-man-in-jail-deputies-say/",
    },
    {
      id: "flare-gun-pantless-deputy-marion",
      date: "July 8, 2025",
      year: "2025",
      month: "July",
      day: "8",
      city: "Marion County",
      score: 81,
      rubric: { absurdity: 20, humor: 22, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Fires Flare Gun at Deputy, Then Drops His Pants and Throws Money at Him",
      description:
        "A Florida man fires a flare gun toward a sheriff's deputy, then removes his pants and throws money at the deputy before being tased and arrested.",
      fullStory:
        "A Marion County sheriff's deputy stopped along Highway 19 before dawn on July 8, 2025, to check on Jacob Caldwell, who responded by firing a flare gun toward the deputy's patrol vehicle. The deputy radioed, 'He just shot a flare gun at me,' as Caldwell walked away and ignored orders to get on the ground. According to the sheriff's office, Caldwell continued with odd behavior by removing his pants, throwing money at the deputy and refusing to comply. Deputies used a Taser to take him into custody, and he was charged with aggravated assault on a law enforcement officer among other charges.",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2025/07/09/man-fires-flare-gun-at-marion-county-deputy-video-shows",
    },
    {
      id: "road-rage-missile-sword-ocala",
      date: "December 8, 2023",
      year: "2023",
      month: "December",
      day: "8",
      city: "Ocala",
      score: 76,
      rubric: { absurdity: 19, humor: 18, floridaFactor: 14, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Throws Object at Car During Road Rage Dispute, Then Pulls Out a Sword",
      description:
        "A Florida man revs his engine at another driver, throws an object that dents the man's car, then pulls a sword from his own vehicle and lunges at him.",
      fullStory:
        "Gervacio Aranca Jr., 65, revved his engine at another driver stopped at a red light on Highway 200 in Ocala on December 8, 2023, then drove off when the man tried to talk to him. The two kept yelling at each other from their cars until Aranca allegedly threw an object that struck the other man's car door, causing about $1,000 in damage. Both pulled over, and Aranca got out holding a sword, came within a few feet of the other driver, and thrust the blade toward him before the man escaped and called 911. Deputies identified Aranca through his license plate from video the victim recorded, and he was charged with aggravated assault with a deadly weapon without intent to kill, criminal mischief, and throwing a missile into an occupied vehicle.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-arrested-bizarre-road-rage-incident-involving-sword-deputies",
    },
    {
      id: "bank-drive-thru-mistaken-taco-bell-burrito",
      date: "January 17, 2018",
      year: "2018",
      month: "January",
      day: "17",
      city: "Spring Hill",
      score: 81,
      rubric: { absurdity: 19, humor: 22, floridaFactor: 14, unexpectedness: 13, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Passed Out in Bank Drive-Thru Wakes Up and Tries to Order a Burrito",
      description:
        "A Spring Hill man found asleep behind the wheel in a Bank of America drive-thru lane wakes up and tries to order a burrito, mistaking the bank for a Taco Bell.",
      fullStory:
        "Douglas Jon Francisco, 38, was found passed out in the driver's seat with the engine running in a Bank of America drive-thru lane in Spring Hill on January 17, 2018, blocking access to the ATM. When employees finally got his attention, he tried to order a burrito before someone told him he was at a bank, not a Taco Bell. Hernando County deputies arrested him for DUI after he failed a field sobriety test, and he was released on $500 bond.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/deputies-dui-suspect-mistook-bank-drive-thru-for-taco-bell",
    },
    {
      id: "naples-chimney-burglary-stuck",
      date: "November 6, 2013",
      year: "2013",
      month: "November",
      day: "6",
      city: "Naples",
      score: 75,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 11, unexpectedness: 12, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Gets Stuck in a Chimney for Nearly Two Hours While Trying to Burglarize a House",
      description:
        "A Florida man trying to break into a house through its chimney gets stuck partway down and has to be rescued by firefighters after running out of drinking money.",
      fullStory:
        "Richard Tyler Brandon, 25, and a friend ran out of cash while drinking at a Naples bar, so Brandon decided to climb down the chimney of a nearby unoccupied home early on November 6, 2013. He got stuck partway down and yelled for help, and his friend called police rather than leaving him there. Firefighters needed nearly two hours to free him from the chimney. Homeowner Mike Whitley called it a 'reverse kind of Santa,' and Brandon was charged with two counts of burglary.",
      source: "Associated Press (via Fox News)",
      sourceUrl:
        "https://www.foxnews.com/us/florida-man-stuck-in-chimney-while-trying-to-burglarize-home-police-say.amp",
    },
    {
      id: "stolen-grady-judd-portrait",
      date: "September 15, 2025",
      year: "2025",
      month: "September",
      day: "15",
      city: "Polk City",
      score: 84,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 17, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Breaks Into Sheriff's Station, Steals Framed Photos of the Sheriff Himself",
      description:
        "A Florida man breaks into a sheriff's substation and steals framed portraits of the sheriff and his command staff off the lobby wall.",
      fullStory:
        "Mark Byram, 34, of Polk City, allegedly broke into the Polk County Sheriff's Office substation on Broadway Boulevard Southeast in Polk City on September 15, 2025, and stole framed photos of Sheriff Grady Judd and his command staff off the lobby wall. Judd posted video of the break-in on the sheriff's office Facebook page, saying, 'Someone broke into the Polk City Sheriff's Station. He stole my picture.' Investigators, who questioned Byram while he was already jailed on an unrelated theft charge, said he admitted being under the influence of drugs that night and claimed he thought he had taken the photos, which he'd wrapped in a towel and left by a tree, where deputies recovered them undamaged. Byram was charged with multiple counts of burglary and petit theft, and Judd joked the photos were 'no worse for wear' and that 'he's in jail with some more charges.'",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/polk-sheriff-grady-judds-picture-stolen-from-substation-florida-man-arrested-he-stole-my-picture",
    },
    {
      id: "busch-gardens-alligator-enclosure-crikey",
      date: "June 1, 2023",
      year: "2023",
      month: "June",
      day: "1",
      city: "Tampa",
      score: 86,
      rubric: { absurdity: 22, humor: 21, floridaFactor: 18, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Sneaks Into Busch Gardens, Climbs Into the Alligator Enclosure for a Video",
      description:
        "A Florida man climbs into Busch Gardens' alligator enclosure after hours so a friend can film him for social media.",
      fullStory:
        "Jacob Pursifull, 20, climbed a fence to sneak into Busch Gardens Tampa Bay after hours on June 1, 2023, then climbed into the park's alligator enclosure, which is protected by two layers of metal fencing, while a companion filmed him for social media. Onlookers shouted at him to get out as the stunt unfolded, and in footage of the incident Pursifull can be heard saying, 'Another wild Karen. Crikey!' Tampa police identified him using leads gathered from social media after the video went viral, and he was arrested and later released on $8,500 bond. He was charged with theft of services, trespassing, and burglary of an occupied structure.",
      source: "CBS News Miami (CNN)",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/man-arrested-after-breaking-into-florida-theme-park-hopping-into-alligator-enclosure-filming-for-social-media-authorities-say",
    },
    {
      id: "slow-speed-motorcycle-pursuit-implies-speed",
      date: "June 5, 2026",
      year: "2026",
      month: "June",
      day: "5",
      city: "Flagler County",
      score: 74,
      rubric: { absurdity: 17, humor: 20, floridaFactor: 14, unexpectedness: 10, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man's Motorcycle 'Chase' Tops Out at 40 MPH, Sheriff's Office Says 'A Pursuit Implies Speed'",
      description:
        "A Florida man leads deputies on a motorcycle chase that tops out around 40 mph, prompting the sheriff's office to note that a pursuit implies speed.",
      fullStory:
        "Flagler County deputies tried to stop Brian Swartz, 33, around 2:30 a.m. on June 5, 2026, after spotting him riding a motorcycle with no headlight, taillight, or license plate, but Swartz took off, leading deputies on a chase that topped out around 40 mph on the road and slowed to about 15 mph through Hidden Trails Park before he fell off the bike and was arrested. Dashcam footage of the incident prompted the sheriff's office to roast the suspect on social media, writing, 'A pursuit implies speed,' and noting the motorcycle could have been outrun by 'a brisk jog.' Swartz was charged with fleeing from law enforcement and operating a vehicle without a driver's license and released on $2,800 bond, with the sheriff's office adding that 'fleeing from law enforcement is a dangerous, deadly, and terrible idea at any speed.'",
      source: "ABC6 (WSYX)",
      sourceUrl:
        "https://abc6onyourside.com/news/nation-world/pursuit-implies-speed-sheriffs-office-roasts-suspect-slow-speed-motorcycle-chase-brian-swartz-flagler-county-florida-blowby-betty-crime-news",
    },
    {
      id: "disney-r2d2-security-test-heist",
      date: "May 31, 2022",
      year: "2022",
      month: "May",
      day: "31",
      city: "Lake Buena Vista",
      score: 83,
      rubric: { absurdity: 22, humor: 21, floridaFactor: 15, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Poses as Disney Cast Member, 'Steals' an R2-D2 Statue to Prove Security Is Weak",
      description:
        "A former school principal disguised as a Disney World employee moves a replica R2-D2 statue and an arcade machine to expose gaps in the resort's security.",
      fullStory:
        "David Proudfoot, a former Baltimore County elementary school principal and onetime Seminole County assistant principal, was caught by Disney security around 5 a.m. on May 31, 2022, pushing a cart suspiciously near the Swan Reserve hotel at Walt Disney World, wearing a Disney-issued name tag reading 'David' and claiming to work in receiving at the Yacht Club Resort. When deputies could find no record of his employment and his wallet revealed his real identity, he admitted moving a replica R2-D2 statue valued at up to $10,000 and an arcade game machine to an undisclosed spot on the property, explaining he did it to 'show weaknesses in the security of the resorts' after previously applying for a Disney security job. He said he never intended to remove the items from Disney property, and he was charged with third-degree grand theft, petit theft, obstruction by false information, and scheming to defraud.",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://clickorlando.com/news/local/2022/06/30/former-educator-arrested-after-moving-r2-d2-statue-at-disney-hotel-deputies-say",
    },
    {
      id: "toothbrush-heist-bridge-toss",
      date: "December 5, 2022",
      year: "2022",
      month: "December",
      day: "5",
      city: "Marathon",
      score: 71,
      rubric: { absurdity: 19, humor: 18, floridaFactor: 13, unexpectedness: 11, headlineQuality: 7, sourceQuality: 3 },
      title: "Florida Man Steals $1,400 in Electric Toothbrushes, Then Tosses Them Off a Bridge",
      description:
        "A Florida man steals nearly $1,400 worth of electric toothbrushes from a Walgreens, then throws them off the Long Key Bridge.",
      fullStory:
        "Tracy Jay Mofield, 37, of Islamorada, allegedly walked out of a Walgreens in Marathon on December 5, 2022, with six high-end electric toothbrushes worth nearly $1,400 without paying, then drove off in a white Lexus. Monroe County deputies tracked down his car near Mile Marker 73, and Mofield admitted taking the toothbrushes but told them he had already thrown all six off the Long Key Bridge. Deputies did not recover the toothbrushes from the water, and Mofield was arrested and charged with larceny.",
      source: "WSVN",
      sourceUrl:
        "https://wsvn.com/news/local/florida/islamorada-man-arrested-accused-of-stealing-electric-toothbrushes-worth-over-1k/",
    },
    {
      id: "pants-dropped-wheres-my-weapon-palm-coast",
      date: "October 22, 2023",
      year: "2023",
      month: "October",
      day: "22",
      city: "Palm Coast",
      score: 76,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Drops His Pants and Yells 'Where's My Weapon?' at Deputies",
      description:
        "A Palm Coast man strips down and shouts about a missing weapon while deputies try to break up a roadside argument.",
      fullStory:
        "Flagler County deputies responding to a report of a shirtless man arguing with a woman in the road on Wedgewood Lane in Palm Coast on October 22, 2023, found Shawn Madden, 40, acting aggressively before he dropped his pants and exposed himself while yelling, 'Where's my weapon?' Madden then shouted, 'Let's go! Let's go! I'm swinging on everybody,' as deputies worked to detain him. He was charged with exposure of sexual organs, assault on a law enforcement officer, disorderly intoxication, and resisting an officer without violence, then released after posting a $2,000 bond.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/video-drunk-florida-man-says-wheres-my-weapon-then-exposes-self-to-deputies-in-bizarre-encounter",
    },
    {
      id: "turtle-army-threat-indialantic",
      date: "April 7, 2019",
      year: "2019",
      month: "April",
      day: "7",
      city: "Indialantic",
      score: 85,
      rubric: { absurdity: 22, humor: 23, floridaFactor: 15, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Threatens to 'Destroy Everyone' With His Army of Turtles",
      description:
        "An Indialantic man calls 911 to warn that his army of turtles will destroy the town after a string of disturbance calls.",
      fullStory:
        "Indialantic police responded to at least seven disturbance calls involving Thomas Devaney Lane, 61, at coffee shops along N. Miramar Avenue on April 7, 2019, after he called himself 'the saint' and threatened to unleash turtles on nearby residents. Lane went to the police department lobby and pounded on the walls and glass, then was found in his car at a nearby 7-Eleven, where he called 911 and said, 'I need to leave now or you will all be sorry you f***ed with the saint.' When he refused to get out of his vehicle, officers removed him by force. Lane was charged with breach of the peace, misuse of 911, and resisting an officer without violence.",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/florida-man-threatens-destruction-army-of-turtles/",
    },
    {
      id: "lawnmower-dui-crashes-into-cruiser",
      date: "May 6, 2019",
      year: "2019",
      month: "May",
      day: "6",
      city: "Haines City",
      score: 79,
      rubric: { absurdity: 20, humor: 21, floridaFactor: 15, unexpectedness: 10, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Driving a Riding Lawn Mower Crashes Into a Police Cruiser While Drunk",
      description:
        "A Haines City man towing a trailer behind his riding lawn mower rear-ends a parked police cruiser with a blood alcohol level three times the legal limit.",
      fullStory:
        "Haines City police found that Gary Wayne Anderson, 68, had struck a parked police cruiser outside a store on U.S. 17-92 while driving a riding lawn mower with an attached trailer on May 6, 2019. Anderson admitted he had been drinking, and testing showed his blood alcohol content was 0.241, more than three times Florida's legal limit, along with cocaine in his system. Police Chief Jim Elensky said, 'It's never a good idea to get behind the wheel drunk, even if that wheel is to a Craftsman, Massey Ferguson or John Deere.' Anderson, whose driver's license had been suspended since 1978, was charged with DUI.",
      source: "ClickOrlando",
      sourceUrl:
        "https://www.clickorlando.com/traffic/florida-man-with-0241-bac-crashes-mower-into-cop-car-police-say",
    },
    {
      id: "crocodile-enclosure-break-in-crocs",
      date: "November 6, 2018",
      year: "2018",
      month: "November",
      day: "6",
      city: "St. Augustine",
      score: 80,
      rubric: { absurdity: 22, humor: 19, floridaFactor: 15, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Wearing Crocs Breaks Into a Crocodile Enclosure and Gets Bitten",
      description:
        "A Florida man vandalizes the St. Augustine Alligator Farm and spends hours jumping into a crocodile pool before one of the crocodiles bites his foot.",
      fullStory:
        "Brandon Keith Hatfield broke into the St. Augustine Alligator Farm Zoological Park overnight on November 6, 2018, damaged the snack bar, and spent roughly four hours in the 'Oasis on the Nile' exhibit, repeatedly jumping from a 20-foot structure into a pit holding three 12-foot Nile crocodiles. Surveillance video showed one of the crocodiles biting his left foot, and he was later found wandering a nearby neighborhood wearing only boxers, bloodied, with bite marks on his foot. Park director John Brueggen said, 'I would think he's on some sort of drugs,' and noted it was the first time in the park's 125-year history that anyone had tried to go swimming with the crocodiles. Hatfield caused more than $5,000 in damage and was charged with burglary, criminal mischief, and violation of probation.",
      source: "Action News Jax",
      sourceUrl:
        "https://actionnewsjax.com/news/local/florida-man-breaks-into-st-augustine-alligator-farm-jumps-into-crocodile-pool/867644141",
    },
    {
      id: "olive-garden-spaghetti-bare-hands",
      date: "April 7, 2019",
      year: "2019",
      month: "April",
      day: "7",
      city: "Naples",
      score: 73,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 13, unexpectedness: 10, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Eats Spaghetti With His Bare Hands Outside an Olive Garden",
      description:
        "A shirtless, intoxicated Naples man sits on a bench outside an Olive Garden shoveling spaghetti into his mouth with his hands.",
      fullStory:
        "Naples police responded to a disturbance call at an Olive Garden on April 7, 2019, after Ben Padgett, 32, shirtless and smelling of alcohol, asked customers for money near the entrance, then was found sitting on a bench outside eating spaghetti with his bare hands. When an employee asked him to stop, Padgett told her, 'I could beat your a--,' before officers handed him a paper towel to wipe the pasta from his face and handcuffed him. He thrashed in the back of the patrol car, hitting his head on the cage partition, and was charged with disorderly intoxication and resisting an officer without violence.",
      source: "Local 10",
      sourceUrl:
        "https://local10.com/news/2019/04/10/florida-man-arrested-after-dining-on-spaghetti-with-his-bare-hands",
    },
    {
      id: "peyote-mushrooms-facebook-marketplace-church",
      date: "September 30, 2026",
      year: "2026",
      month: "September",
      day: "30",
      city: "Riverview",
      score: 71,
      rubric: { absurdity: 19, humor: 17, floridaFactor: 13, unexpectedness: 10, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Sells Mescaline Cacti and Mushrooms on Facebook Marketplace",
      description:
        "A Riverview man selling psilocybin mushrooms and mescaline-laced cacti on Facebook Marketplace is hit with extra charges because his home operation sits within 1,000 feet of a church.",
      fullStory:
        "The Hillsborough County Sheriff's Office executed a search warrant at Zachary Diaz's Riverview home on September 30, 2026, after investigators tied him to Facebook Marketplace listings selling psilocybin mushrooms and mescaline-containing peyote cacti. Deputies seized 131 live cacti plants, about 50 pounds of mescaline-containing cacti, 1.5 pounds of psilocybin mushrooms, and cultivation equipment from the property. Diaz, 32, was booked on three counts of possession with intent to sell within 1,000 feet of a church, three counts of delivering a controlled substance within 1,000 feet of a church, and two counts of manufacturing a controlled substance, and he had outstanding warrants from the same investigation at the time of his arrest.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/florida-man-accused-of-selling-peyote-mushrooms-on-facebook-marketplace-deputies-say-mescaline-cacti-psilocybin-mushrooms-drugs-hallucinogenic-drugs-hillsborough-county",
    },
    {
      id: "buc-ees-bathroom-117-mph",
      date: "August 8, 2026",
      year: "2026",
      month: "August",
      day: "8",
      city: "Cocoa",
      score: 85,
      rubric: { absurdity: 21, humor: 22, floridaFactor: 16, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Clocked at 117 MPH Says He Was Rushing to a Buc-ee's Bathroom 61 Miles Away",
      description:
        "A Cocoa man caught going 47 miles per hour over the limit tells deputies he was racing to use the restroom at a Buc-ee's an hour away.",
      fullStory:
        "A Brevard County deputy clocked Omar Soliman, 30, driving 117 mph in a 70 mph zone on I-95 and State Road 528 near Cocoa on August 8, 2026, after watching him make unsafe lane changes and tailgate other drivers. When asked why he was speeding, Soliman said he urgently needed to use the restroom at Buc-ee's, though the nearest location was about 61 miles away in Daytona Beach. He was arrested on charges of reckless driving and driving 100 mph or more, then released on $500 bond. The arresting deputy wrote in the report that the bathrooms at Buc-ee's are exceptionally clean, but that Soliman should probably be closer than 60 miles from his restroom destination before using it as an excuse for speeding.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/florida-man-caught-excessively-speeding-bucees-bathroom-deputies-say",
    },
    {
      id: "ninety-year-old-punches-neighbor-gardener-dispute",
      date: "October 2, 2021",
      year: "2021",
      month: "October",
      day: "2",
      city: "Sorrento",
      score: 73,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 13, unexpectedness: 10, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man, 90, Punches Neighbor Over a Gardener Crossing the Property Line",
      description:
        "A 90-year-old Sorrento man punches his neighbor twice in the face after accusing the neighbor's landscaper of crossing onto his property.",
      fullStory:
        "Thomas Conrad, 90, got into a dispute with neighbor Jack Henson, 46, in their gated Sorrento community on October 2, 2021, after accusing Henson's gardener of crossing onto his property. Conrad punched Henson twice in the face, and when deputies arrived he told them to get out of his house and claimed he hadn't done anything wrong because, in his telling, Henson had asked to be punched. Conrad was arrested on misdemeanor charges of battery and resisting arrest without violence, posted a $2,000 bond, and was released that evening under a no-contact order with Henson.",
      source: "The Smoking Gun",
      sourceUrl:
        "https://www.thesmokinggun.com/buster/battery/get-off-my-lawn-arrest-275936",
    },
    {
      id: "chucky-doll-surfside-scare",
      date: "February 20, 2025",
      year: "2025",
      month: "February",
      day: "20",
      city: "Surfside",
      score: 75,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 13, unexpectedness: 11, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Terrorizes Shoppers Outside Supermarket With a Chucky Doll",
      description:
        "A Florida man waves a Chucky doll at pedestrians outside a supermarket and mimes stabbing motions until police arrest him.",
      fullStory:
        "Rit Arias, 35, allegedly spent the morning of February 20, 2025, pacing the sidewalk outside the Grove Kosher Market on Harding Avenue in Surfside, brandishing a Chucky doll at pedestrians and miming attacks on them. Police said officers responded to multiple complaints and warned him to stop, but he kept it up, so they arrested him on a misdemeanor charge of disorderly conduct. He was booked into the Turner Guilford Knight Correctional Center.",
      source: "Local 10",
      sourceUrl:
        "https://www.local10.com/news/local/2025/02/24/man-arrested-in-surfside-after-odd-behavior-with-chucky-doll/",
    },
    {
      id: "cocaine-snort-flee-traffic-stop",
      date: "September 17, 2024",
      year: "2024",
      month: "September",
      day: "17",
      city: "Holiday",
      score: 71,
      rubric: { absurdity: 19, humor: 18, floridaFactor: 13, unexpectedness: 10, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Snorts His Own Cocaine to Destroy the Evidence After Fleeing a Traffic Stop",
      description:
        "A Florida man snorts his cocaine stash to get rid of the evidence after refusing to stop for troopers.",
      fullStory:
        "Florida Highway Patrol troopers tried to pull over Joel Craig Wallace, 40, for speeding on US-19 near Holiday on September 17, 2024, but he refused to stop and led them on a brief pursuit back to his home on Kibler Lane. Troopers said that before they could reach him, Wallace snorted a bag of cocaine to destroy it. He was arrested and charged with fleeing and eluding, possession of cocaine, and tampering with evidence.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-snorts-cocaine-hide-evidence-after-fleeing-traffic-stop-troopers-say",
    },
    {
      id: "towel-head-tequila-break-in",
      date: "July 24, 2026",
      year: "2026",
      month: "July",
      day: "24",
      city: "Jupiter",
      score: 77,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 14, unexpectedness: 12, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man With a Towel on His Head Breaks Into a Home, Raids the Liquor Cabinet, Slices a Lime",
      description:
        "A Florida man wearing a towel on his head breaks into a neighbor's home, drinks the liquor, and slices up a lime before fleeing over a fence.",
      fullStory:
        "Geoffrey Bartimus, 30, allegedly broke into a neighbor's occupied home in Jupiter around 6:30 a.m. on July 24, 2026, wearing a towel wrapped around his head, and helped himself to the homeowner's vodka and tequila, leaving a cut lime and knife on the counter. Ring camera footage showed him outside with a six-pack before he apologized to the startled homeowner and fled over the back fence, and a police K-9 tracked him to a nearby house. He was arrested and charged with unarmed burglary of an occupied dwelling, petit theft, and resisting an officer without violence, and had to be pulled into the patrol car when he refused to get in.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/towel-tequila-and-trouble-jupiter-man-accused-of-bizarre-early-morning-break-in-jupiter-jupiter-police-department-geoffrey-bartimus-palm-beach-county-jail-florida-man-burglary-break-in-trespass-residential-burglary-petit-theft-resisting-arrest",
    },
    {
      id: "lynn-university-golf-cart-joyride",
      date: "March 12, 2026",
      year: "2026",
      month: "March",
      day: "12",
      city: "Boca Raton",
      score: 61,
      rubric: { absurdity: 16, humor: 16, floridaFactor: 10, unexpectedness: 9, headlineQuality: 6, sourceQuality: 4 },
      title: "Florida Man Steals a $17,000 Golf Cart, Heads for the Train Station",
      description:
        "A Florida man steals a golf cart left running on a college campus and tries to ride it to the train station.",
      fullStory:
        "Gannon Reid McLaughlin took a golf cart that a maintenance worker had left idling in a loading zone at Lynn University in Boca Raton on March 12, 2026, campus security footage showed. A property manager spotted him driving it toward North 1st Avenue, stepped in front of the cart, and pulled the key, but McLaughlin kept walking toward the Brightline station, apparently trying to catch a train home to Orlando. Officers caught up with him there, and after being read his rights, he admitted taking the cart and said he had impulsively decided to take it for a ride. He was charged with grand theft of property valued between $10,000 and $20,000.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/crime/lynn-university-student-accused-stealing-17000-golf-cart-going-joy-ride-brightline-station-adhd-boca-raton-grand-theft",
    },
    {
      id: "publix-shopping-cart-return-excuse",
      date: "February 22, 2024",
      year: "2024",
      month: "February",
      day: "22",
      city: "Lady Lake",
      score: 66,
      rubric: { absurdity: 16, humor: 18, floridaFactor: 12, unexpectedness: 9, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Caught With Two Stolen Shopping Carts Says He Was on His Way to Return Them",
      description:
        "A Florida man found with two stolen Publix shopping carts tells officers he was on his way to return them.",
      fullStory:
        "A Publix manager in Lady Lake spotted Michael Thomas Tazzetto, 50, pushing one of the store's shopping carts away from the parking lot on February 22, 2024, and reported it with surveillance video. About an hour later, a sheriff's corporal found him nearby, still wearing the same clothes, now in possession of two Publix carts worth about $300 total. Tazzetto told the corporal he was on his way to return both of them. He was arrested on a felony petit theft charge given his prior theft convictions, plus two counts of possession of a stolen shopping cart, and held on $3,500 bail.",
      source: "The National Desk",
      sourceUrl:
        "https://thenationaldesk.com/news/americas-news-now/arrested-florida-publix-stolen-shopping-carts-michael-thomas-tazzetto-lake-county-sheriff-office-corporal-prosecute-surveillance-video-walk-property-arrests-repeat-offender-grocery-store-supermarket",
    },
    {
      id: "lawn-mower-railroad-tracks-chase",
      date: "July 26, 2023",
      year: "2023",
      month: "July",
      day: "26",
      city: "Pensacola",
      score: 67,
      rubric: { absurdity: 17, humor: 17, floridaFactor: 12, unexpectedness: 10, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Steals a Lawn Mower, Gets Caught Pushing It Down the Railroad Tracks",
      description:
        "A Florida man burglarizes a home for a lawn mower and then gets caught pushing it down a set of railroad tracks.",
      fullStory:
        "Escambia County deputies responding to a home burglary in Pensacola on July 26, 2023, were still taking the report when a neighbor pointed out that the stolen lawn mower was being pushed down the railroad tracks behind the houses. A deputy spotted Marcus Dale with the mower, and when he took off running, the deputy chased him over two fences before catching him. Dale abandoned the mower during the chase and was charged with two counts of burglary, felony petit theft, and resisting an officer without violence.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://fox13news.com/news/video-florida-man-pushing-stolen-lawn-mower-along-railroad-tracks-arrested-after-chase",
    },
    {
      id: "waffle-house-tattoo-theft",
      date: "December 2, 2023",
      year: "2023",
      month: "December",
      day: "2",
      city: "St. Petersburg",
      score: 70,
      rubric: { absurdity: 18, humor: 19, floridaFactor: 13, unexpectedness: 10, headlineQuality: 7, sourceQuality: 3 },
      title: "Florida Man Gets a 'Waffle House' Tattoo, Then Tries to Skip Out on the $250 Bill",
      description:
        "A Florida man gets a Waffle House tattoo and then tries to leave the shop without paying the $250 charge.",
      fullStory:
        "Max Krejckant, 33, of Clearwater, got a tattoo reading 'Waffle House' at Ink Godz in St. Petersburg, then told the artist he didn't have his debit card on him when it came time to pay the $250 bill. When officers caught up with him, Krejckant could only produce $6 in cash and his driver's license. He was arrested on December 2, 2023, on a charge of petit theft, booked into the Pinellas County Jail, and released the next day on a $150 bond.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-waffle-house-tattoo-arrest",
    },
    {
      id: "naked-mud-man-barn-van-vandalism",
      date: "June 24, 2025",
      year: "2025",
      month: "June",
      day: "24",
      city: "Osteen",
      score: 73,
      rubric: { absurdity: 20, humor: 18, floridaFactor: 15, unexpectedness: 12, headlineQuality: 5, sourceQuality: 3 },
      title: "Naked, Mud-Covered Florida Man Says He Was 'Following the Sun' After Vandalizing a Van",
      description:
        "A naked, mud-covered Florida man emerges from a barn and admits he might have smashed a company van's windows while following instructions from a 'higher power.'",
      fullStory:
        "Jared Gaver found his company van's windows shattered and its door hanging open outside his Osteen home on June 24, 2025, then watched a naked, mud-covered man climb out of a nearby barn. The man, identified as 31-year-old Xaid Khan, told deputies he had been 'following the sun under instruction from a higher power' and admitted he might have caused the damage, though he couldn't fully recall doing it. Deputies found his clothes scattered around the property, along with an open patio door and running hose, and Khan was treated for dehydration at a hospital before being booked into the Volusia County Branch Jail on charges of burglary of an unoccupied conveyance, trespassing, and indecent exposure.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/naked-mud-covered-florida-man-arrested-after-vandalizing-van-osteen-deputies-say",
    },
    {
      id: "naked-beach-beer-underwear-no-women",
      date: "March 27, 2025",
      year: "2025",
      month: "March",
      day: "27",
      city: "Freeport",
      score: 68,
      rubric: { absurdity: 17, humor: 18, floridaFactor: 14, unexpectedness: 11, headlineQuality: 6, sourceQuality: 2 },
      title: "Florida Man Caught Naked on Crowded Beach With Beer Cans and Women's Underwear, No Women in Sight",
      description:
        "A Florida man is arrested after deputies find him naked between two beach umbrellas surrounded by beer cans and women's underwear with no women anywhere nearby.",
      fullStory:
        "Walton County deputies responded to Topsail Hill Preserve State Park on March 27, 2025, after reports of a man exposing himself on a crowded beach, and found 60-year-old Martin Lebouef, of Freeport, naked between two umbrellas with several beer cans and women's underwear scattered around him, though no women were with him. The sheriff's office said that despite the many families at the park that day, only two adults actually witnessed the exposure. Lebouef was arrested on a charge of exposure of sexual organs, booked into the Walton County Jail, and released the next day on a $2,500 bond.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/naked-florida-man-beer-womens-underwear-arrested-exposure-crowded-beach-deputies",
    },
    {
      id: "radioactive-gauge-facebook-marketplace",
      date: "May 28, 2026",
      year: "2026",
      month: "May",
      day: "28",
      city: "Bradenton",
      score: 82,
      rubric: { absurdity: 23, humor: 19, floridaFactor: 15, unexpectedness: 14, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Tries to Sell a Stolen Radioactive Device on Facebook Marketplace",
      description:
        "A Florida man lists a stolen radioactive soil-testing gauge for sale on Facebook Marketplace and gets caught in a state trooper sting.",
      fullStory:
        "Florida Highway Patrol investigators got a tip that 24-year-old Marco Antonio Benitez Jr., of Bradenton, was trying to sell a stolen moisture density gauge, a device containing the radioactive isotope cesium-137 and worth $10,000 to $20,000, on Facebook Marketplace. Troopers arranged an undercover buy, but when Benitez failed to show up, they ran a radiation screening from outside his home that set off an industrial-level alert and recovered the intact device inside. He was arrested on May 28, 2026, on charges of grand theft and possession of a controlled radiation device without a license.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-arrested-trying-sell-stolen-radioactive-device-facebook-fhp",
    },
    {
      id: "derelict-boats-airbnb-key-west",
      date: "May 29, 2024",
      year: "2024",
      month: "May",
      day: "29",
      city: "Key West",
      score: 78,
      rubric: { absurdity: 21, humor: 18, floridaFactor: 18, unexpectedness: 11, headlineQuality: 6, sourceQuality: 4 },
      title: "Florida Man Rented Out His Six Sinking, Abandoned Boats on Airbnb, Then Got Hit With a $345,000 Cleanup Bill",
      description:
        "A Florida man is sentenced after abandoning six derelict boats in a channel and renting the deteriorating vessels out on Airbnb anyway.",
      fullStory:
        "James Lee Huckabay Jr., 67, of Key West, abandoned six derelict vessels, including a 1969 Chris-Craft, a 1972 Pacemaker, and a 110-foot steel barge, in the Cow Key Channel off Stock Island while continuing to rent several of the deteriorating boats out to guests on Airbnb. Huckabay pleaded no contest on May 29, 2024, to 23 charges, including six counts of abandonment of a derelict vessel and 16 safety and compliance violations, and was sentenced to six months in jail and ordered to pay the Florida Fish and Wildlife Conservation Commission $345,000 for removing and cleaning up the boats. A spokesman for the Monroe County State Attorney's Office, Steve Torrence, said the vessels' damage to the sea floor, including destroyed seagrass, was 'reprehensible.'",
      source: "Florida Keys Weekly",
      sourceUrl:
        "https://keysweekly.com/42/key-west-man-jailed-for-derelict-boats-he-rented-on-airbnb-owes-345k-for-cleanup/",
    },
    {
      id: "kissing-bar-social-distancing-911",
      date: "May 15, 2020",
      year: "2020",
      month: "May",
      day: "15",
      city: "Indialantic",
      score: 83,
      rubric: { absurdity: 22, humor: 22, floridaFactor: 14, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Woman Tries to Kiss Strangers at a Bar, Then Calls 911 Five Times Over Its Social Distancing",
      description:
        "A Florida woman tries to kiss random strangers at a bar, then calls 911 five times to complain that the bar is not following social distancing rules.",
      fullStory:
        "Indialantic police say Audra Adams, 32, walked into the Monkey Bar and Grille on May 15, 2020, and tried to kiss several random customers, prompting the owner to ask her to leave after other patrons complained. When officers arrived, Adams refused to go, then called 911 five times to report that the bar itself was not following coronavirus social distancing guidelines. She was arrested on charges of trespassing after warning, disorderly conduct, resisting an officer without violence, and misuse of the 911 system, telling police as they led her to the car, 'I'll sit in the parking lot all night.'",
      source: "ClickOrlando.com (WKMG)",
      sourceUrl:
        "https://clickorlando.com/news/local/2020/05/15/florida-woman-who-tried-to-kiss-strangers-calls-911-about-lack-of-social-distancing-police-say",
    },
    {
      id: "cia-impersonator-collier-alfonso",
      date: "January 2, 2025",
      year: "2025",
      month: "January",
      day: "2",
      city: "Collier County",
      score: 85,
      rubric: { absurdity: 23, humor: 20, floridaFactor: 16, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Pulled Over on I-75 Claiming to Be a CIA Agent Has Fake Badges, Guns, and a Bulletproof Vest",
      description:
        "A Cape Coral man pulled over on I-75 for driving with flashing emergency lights tells troopers he is a CIA agent and is found with fake federal badges, multiple guns, and a bulletproof vest.",
      fullStory:
        "Florida Highway Patrol troopers pulled over a pickup truck rigged with flashing red and blue emergency lights on I-75 in Collier County on January 2, 2025, and the driver, 63-year-old Jorge Alberto Alfonso of Cape Coral, told them he was a CIA agent. A search of the truck turned up multiple firearms, several passports, a bulletproof vest, suspected prescription pills with no prescription, and fake federal agent badges including fabricated CIA credentials. Alfonso was arrested on charges of false personation of an officer and drug possession.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-accused-impersonating-cia-official-caught-guns-fakes-federal-agent-badges-fhp",
    },
    {
      id: "911-call-traffic-ticket-fentanyl",
      date: "June 22, 2026",
      year: "2026",
      month: "June",
      day: "22",
      city: "Lake Wales",
      score: 81,
      rubric: { absurdity: 21, humor: 20, floridaFactor: 15, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Woman Calls 911 to Complain About Her Traffic Ticket, Gets Caught With 28 Bags of Fentanyl",
      description:
        "A Florida woman dials 911 to gripe about a traffic citation and ends up facing felony drug trafficking charges after a body scan at booking.",
      fullStory:
        "Polk County deputies had a roadway blocked off for utility crews when Gina Redding, 48, of Lake Wales, drove around the barricade and was cited for the violation on June 22, 2026. Angry about the ticket, she followed the deputy's patrol car and called 911 to complain about it, which got her pulled over again, this time for illegally tinted windows. A search of her vehicle turned up marijuana, and a body scan during jail booking found 28 bags of fentanyl concealed internally. She was charged with felony drug trafficking, misuse of the 911 system, and marijuana possession. Sheriff Grady Judd said, 'She decides, I'll just dial 911 because I don't like this traffic ticket.'",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/florida-woman-calls-911-over-ticket-deputies-find-28-bags-of-fentanyl-polk-county-sheriff-fentanyl-fentanyl-trafficking-drug-trafficking-hidden-drugs-body-scan-jail-booking-traffic-ticket",
    },
    {
      id: "mosquito-truck-ebike-swap-chase",
      date: "December 16, 2024",
      year: "2024",
      month: "December",
      day: "16",
      city: "Orange County",
      score: 76,
      rubric: { absurdity: 20, humor: 18, floridaFactor: 15, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Swaps an E-Bike for a Mosquito Control Truck, Leads Deputies on a Three-County Chase",
      description:
        "A Florida man already out on a felony bond abandons his e-bike to steal a running mosquito control truck, then leads deputies on a chase through three counties before being caught with meth inside.",
      fullStory:
        "Mario Powers, 36, of Sarasota, allegedly rode up on an electric bicycle and drove off in an Orange County Mosquito Control truck on Oberry Hoover Road on December 16, 2024, while the employee operating it stepped out to check a nearby ditch for mosquito activity. He left the bicycle behind at the scene. The truck was tracked into Brevard County and then into Seminole County, where deputies deployed stop sticks and took Powers into custody after he drove recklessly trying to escape; investigators said they found suspected methamphetamine inside the truck. Powers, who was already out on an active felony bond at the time, was arrested on charges including grand theft and drug possession.",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://clickorlando.com/news/local/2024/12/16/orange-county-mosquito-control-truck-stolen-during-waterway-inspection-officials-say",
    },
    {
      id: "daytona-airport-aircraft-piracy-mustang",
      date: "March 25, 2026",
      year: "2026",
      month: "March",
      day: "25",
      city: "Daytona Beach",
      score: 86,
      rubric: { absurdity: 23, humor: 21, floridaFactor: 14, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Crashes Through Airport Gate, Tries to Board Three Different Planes",
      description:
        "A drunk Florida man smashes his Mustang through a security gate at Daytona Beach International Airport and tries to climb aboard three different airplanes before deputies catch him.",
      fullStory:
        "Bryan J. Parker, 58, of Holly Hill, drove his blue Ford Mustang through a perimeter gate at Daytona Beach International Airport on March 25, 2026, crossing a taxiway and narrowly missing an Embry-Riddle Aeronautical University training plane that was taxiing nearby. He got out and tried to board an occupied aircraft, failed, then ran across the airfield trying to climb into two more planes before an airport gate agent and Embry-Riddle security held him until deputies arrived. Parker told investigators in bodycam footage, 'I went to an AA meeting, and next thing I know, I'm doing cocaine,' and he was charged with attempted aircraft piracy, burglary of an unoccupied conveyance, trespassing on an airport operation area, two counts of indecent exposure, criminal mischief, and DUI with property damage. No one was hurt, and airport officials said operations continued without disruption.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/video-florida-man-drives-mustang-through-daytona-beach-airport-gate-tried-board-3-planes",
    },
    {
      id: "porta-potty-wooden-stakes-standoff",
      date: "October 27, 2025",
      year: "2025",
      month: "October",
      day: "27",
      city: "Sanibel",
      score: 85,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 15, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Hides From Deputies in a Porta-Potty, Then Emerges Pantless With Two Wooden Stakes",
      description:
        "A Florida man steals a construction worker's SUV, tries to run him over, then hides in a porta-potty before coming out without pants and wielding two wooden stakes.",
      fullStory:
        "Joshua Mulnix, 43, allegedly wandered onto a construction site near Blind Pass Beach on Sanibel on October 27, 2025, and when a worker told him to leave, took the keys left in the worker's Nissan SUV and accelerated toward him, forcing the worker to jump out of the way. Mulnix abandoned the SUV on another property and ran into a nearby porta-potty, leaving his pants inside when deputies found him, then burst out holding two wooden stakes and fled on foot before being stopped with a Taser. He was booked into the Lee County Jail on charges of aggravated assault with a deadly weapon, grand theft auto, criminal mischief, and leaving the scene of a crash.",
      source: "WSVN",
      sourceUrl:
        "https://wsvn.com/news/local/florida/florida-man-accused-of-stealing-car-trying-to-run-over-victim-found-hiding-in-porta-potty/",
    },
    {
      id: "backward-driver-autozone-palm-coast",
      date: "March 13, 2026",
      year: "2026",
      month: "March",
      day: "13",
      city: "Palm Coast",
      score: 78,
      rubric: { absurdity: 20, humor: 21, floridaFactor: 13, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Caught Driving in Reverse on a Highway Says It Was His Best Option to Reach AutoZone",
      description:
        "A Florida man drives his car backward down a busy highway, telling deputies it was the best way to get it to AutoZone.",
      fullStory:
        "Flagler County deputies responded to multiple 911 calls about a silver sedan traveling in reverse along State Road 100 on March 13, 2026, and tracked the car to a Panda Express parking lot before stopping William Murphy III, 47, of Palm Coast, near Airport Road. Murphy told deputies his car had a mechanical problem and that driving it backward to AutoZone was his best option, then claimed on body camera that the car was stuck in reverse, insisting he wasn't swerving or driving fast. Deputies noted the mechanical problem seemed to vanish once Murphy shifted into drive with them behind him, and he was arrested on a charge of habitual driving with a suspended license, citing his more than 10 prior convictions for the same offense, then released on $1,000 bond.",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/03/18/i-wasnt-even-swerving-florida-man-caught-driving-backward-on-highway",
    },
    {
      id: "counterfeit-cash-eaten-walmart-arrest",
      date: "November 26, 2023",
      year: "2023",
      month: "November",
      day: "26",
      city: "North Miami Beach",
      score: 76,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 12, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Woman Tries to Eat Counterfeit Bills to Destroy the Evidence During Her Own Arrest",
      description:
        "A Florida woman caught paying with fake bills at a Walmart stuffs about $200 of the counterfeit cash into her mouth and tries to eat it while being arrested.",
      fullStory:
        "A Walmart loss prevention officer in North Miami Beach stopped Zipporah Abraham, 38, on November 26, 2023, after she allegedly hid merchandise in a storage bin and walked past every register without paying, then tried to pass counterfeit bills for the items. When an officer told her to remove her jewelry before the arrest, Abraham allegedly stuffed about $200 in fake currency into her mouth and tried to swallow it rather than hand it over as evidence. She was booked into the Turner Guilford Knight Correctional Center on charges of third-degree grand theft and uttering forged bills, held on $10,000 bond.",
      source: "Local 10",
      sourceUrl:
        "https://www.local10.com/news/local/2023/11/27/woman-tries-eating-counterfeit-bills-as-cops-arrest-her-at-miami-dade-walmart-police-say",
    },
    {
      id: "fake-cop-pulls-over-driver-kissimmee",
      date: "March 5, 2026",
      year: "2026",
      month: "March",
      day: "5",
      city: "Kissimmee",
      score: 81,
      rubric: { absurdity: 22, humor: 20, floridaFactor: 14, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Rigs His SUV With Lights and a Siren, Pulls Over a Teen Driver, Claims to Be a Retired Puerto Rico Cop",
      description:
        "A Florida man flips on hidden blue lights and a siren in his SUV to pull over an 18-year-old driver, then flashes a badge and claims to be a retired police officer and Department of Defense investigator.",
      fullStory:
        "Carlos Barros-Villahermosa, 59, allegedly stopped his Chevy Trailblazer in the middle of the road on Buenaventura Boulevard in Osceola County on March 5, 2026, then activated hidden blue lights and a siren to chase down an 18-year-old driver who had gone around him. Barros-Villahermosa pulled alongside the teen's moving car, showed a badge, and directed him to a parking lot, where he demanded the driver's license and registration and argued with him about his driving before fleeing when the teen grew suspicious and asked for backup. Deputies tracked him down and found switches wired to the SUV's lights and siren along with a badge and a gun, and he told investigators he was a retired police officer from Puerto Rico and a Department of Defense contract investigator, a claim the sheriff's office said it could not confirm. He was charged with impersonating a police officer and false imprisonment.",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/03/07/man-with-lights-and-siren-on-suv-charged-with-impersonating-police-officer",
    },
    {
      id: "bicycle-fender-bender-fake-deputy-panama-city",
      date: "February 13, 2023",
      year: "2023",
      month: "February",
      day: "13",
      city: "Panama City",
      score: 78,
      rubric: { absurdity: 20, humor: 21, floridaFactor: 12, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man on a Bicycle Bumps Into a Car, Demands the Driver's Keys While Posing as a Deputy",
      description:
        "A Florida man riding a bicycle bumps into a woman's car over a turn signal dispute, then claims to be a sheriff's deputy and demands she hand over her keys.",
      fullStory:
        "Luigi Lucian Michael Morin, 34, was riding a bicycle in Panama City on February 13, 2023, when he bumped into a woman's vehicle and got off to yell at her, accusing her of using the wrong turn signal, even though neither the bike nor the car was damaged. Wearing a Bay County Sheriff's Office T-shirt, Morin told the woman he was a deputy and ordered her to hand over her car keys, but she flagged down an actual passing deputy instead. Morin rode off on his bicycle but was caught moments later, and investigators said they were still trying to determine how he had obtained the sheriff's office shirt. He was booked on charges of grand theft and impersonating a law enforcement officer.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/trending/florida-man-accused-attempting-steal-womans-car-while-impersonating-deputy/7ZU5PB4QF5DPVPFMOUVEVIGGPQ/",
    },
    {
      id: "stolen-yacht-chase-martin-county",
      date: "May 5, 2025",
      year: "2025",
      month: "May",
      day: "5",
      city: "Hobe Sound",
      score: 88,
      rubric: { absurdity: 23, humor: 20, floridaFactor: 18, unexpectedness: 14, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Steals a $2.5 Million Yacht, Leads Deputies on a Slow-Speed Boat Chase",
      description:
        "A man steals a 68-foot, $2.5 million yacht from a Jupiter marina and leads Martin County deputies on a boat chase until one of them shoves the yacht into the mangroves.",
      fullStory:
        "A dockmaster at Blowing Rocks Marina in Jupiter called the Martin County Sheriff's Office around 4 p.m. on May 5, 2025, to report that a 68-foot, three-story yacht worth about $2.5 million had been stolen and was heading north with nobody authorized aboard. Deputies in smaller patrol boats chased the yacht into Hobe Sound, struggling to keep up because of its size and height, until one deputy pulled alongside and pushed the yacht into the mangroves, where it ran aground. The suspect, identified as Russian national Nikolai Vilkov, surrendered a few minutes later with no shots fired and no weapon involved. Sheriff John Budensiek called the case bizarre, saying, 'A Russian coming into South Martin County and stealing a 68-foot, $2,500,000 yacht is just not something that you see.'",
      source: "WSVN",
      sourceUrl:
        "https://wsvn.com/news/local/florida/man-in-stolen-luxury-yacht-leads-authorities-on-brief-chase-in-florida/",
    },
    {
      id: "bedside-mumbling-intruder-defuniak-springs",
      date: "August 26, 2025",
      year: "2025",
      month: "August",
      day: "26",
      city: "DeFuniak Springs",
      score: 79,
      rubric: { absurdity: 20, humor: 21, floridaFactor: 13, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Sneaks Into a Woman's Home, Eats Her Snacks, Then Falls Asleep in Her Car",
      description:
        "A Florida man breaks into a sleeping woman's home near DeFuniak Springs, mumbles beside her bed, eats some of her snacks, then is found asleep in the back seat of her car.",
      fullStory:
        "A woman near DeFuniak Springs woke up around 5:30 a.m. on August 26, 2025, to find a man standing beside her bed, mumbling and appearing disoriented, and called 911 after yelling at him until he left through the back door. She later discovered he had left behind some of his clothing and eaten some of her prepackaged snacks, and when she checked her car she found Elijah Spencer, 40, asleep in the back seat. Walton County deputies had to pull him out after he refused to leave on his own, and he was arrested on charges of burglary of an occupied dwelling, burglary of an unoccupied conveyance, criminal mischief, and resisting an officer without violence.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-wakes-woman-up-mumbling-next-her-bed-deputies-catch-him-sleeping-her-car-wcso",
    },
    {
      id: "ketchup-packet-felony-battery-bus-station",
      date: "January 19, 2026",
      year: "2026",
      month: "January",
      day: "19",
      city: "St. Petersburg",
      score: 74,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 10, unexpectedness: 12, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Charged With Felony Battery for Throwing a Ketchup Packet at a Bus Station",
      description:
        "A Florida man wakes up angry after a stranger checks on him at a bus station and throws a ketchup packet at the man's jacket, earning a felony battery charge.",
      fullStory:
        "Austin Simmons, 28, was found apparently passed out at a St. Petersburg bus terminal on January 19, 2026, when another man stopped to check on him. According to a St. Petersburg Police Department affidavit, Simmons woke up irate and hurled an opened ketchup packet at the man, leaving a stain on his jacket as the packet's contents leaked onto the ground. Simmons told officers he was only trying to hand the man a ketchup packet and denied hitting him with it, but because he had a prior 2019 battery conviction, he was charged with felony battery and held without bond at the Pinellas County Jail.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-felony-charge-ketchup-packet-attack-bus-station-police",
    },
    {
      id: "traffic-light-sit-in-south-beach",
      date: "May 14, 2021",
      year: "2021",
      month: "May",
      day: "14",
      city: "Miami Beach",
      score: 70,
      rubric: { absurdity: 17, humor: 19, floridaFactor: 14, unexpectedness: 9, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Climbs a Traffic Light and Sits on Top of It During Rush Hour in South Beach",
      description:
        "A Florida man climbs a traffic signal pole at a busy South Beach intersection and sits on top of it for several minutes, stopping traffic and drawing a crowd.",
      fullStory:
        "Todd Boothe, 29, of Miramar, climbed a traffic light post at 10th Street and Collins Avenue in South Beach around 5:25 p.m. on May 14, 2021, and sat on top of the signal as a crowd gathered and most traffic in the area came to a stop. When police arrived and asked him to come down, Boothe instead jumped from a building ledge to the sidewalk and ran into a nearby hotel before officers caught him a block away. Sherbrooke Hotel owner Mitch Novick, who watched the whole thing unfold, called it 'great entertainment for a Friday afternoon,' and Boothe was arrested on charges of disorderly conduct and resisting arrest without violence, held on a $1,500 bond.",
      source: "WSVN",
      sourceUrl:
        "https://wsvn.com/news/local/miami-dade/man-arrested-after-sitting-atop-south-beach-traffic-light-police-foot-chase/",
    },
    {
      id: "dog-ransom-facebook-marion-county",
      date: "October 10, 2026",
      year: "2026",
      month: "October",
      day: "10",
      city: "Marion County",
      score: 77,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Woman Finds a Lost Dog on Facebook, Tries to Ransom Him Back to His Owners for $1,000",
      description:
        "A Florida woman finds a family's lost dog and demands $1,000 to return him instead of giving him back.",
      fullStory:
        "Christina Spence Reid, 37, posted on Facebook that she had found a missing dog named Teddy, but when the dog's owners reached out to get him back, she sent them a photo of herself with Teddy and demanded $1,000 for his return. Marion County sheriff's deputies went to Reid's home on the night of October 10, 2026, and found her still holding the dog, which she admitted she planned to keep unless the owners paid up. She was arrested on a charge of grand theft and released on a $2,500 bond, and Teddy was returned to his family unharmed.",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/10/14/mcso-central-florida-woman-jailed-after-trying-to-ransom-dog-she-found/",
    },
    {
      id: "stolen-jet-ski-mangrove-manhunt-keys",
      date: "April 27, 2026",
      year: "2026",
      month: "April",
      day: "27",
      city: "Grassy Key",
      score: 76,
      rubric: { absurdity: 19, humor: 18, floridaFactor: 17, unexpectedness: 11, headlineQuality: 8, sourceQuality: 3 },
      title: "Florida Man Docks a Stolen Jet Ski at a Stranger's Dock, Claims He Got Lost on a Tour, Then Bolts Into the Mangroves",
      description:
        "A Florida man ties a stolen Jet Ski to a stranger's dock, claims he got lost on a tour, then flees into the mangroves when deputies catch up to him.",
      fullStory:
        "Jose Roberto Munoz Garcia, 34, of Homestead, docked a Jet Ski at a stranger's waterfront property near Grassy Key around 9 p.m. on April 27, 2026, and told a resident who confronted him that he had been on a tour and gotten lost before walking away on foot. The resident didn't believe him and called the Monroe County Sheriff's Office, and deputies soon spotted him walking along U.S. 1, where he ran into the mangroves before being caught. The Jet Ski turned out to be stolen from a local rental business, and investigators said he was a suspect in several other recent watercraft and trailer thefts in the area. He was charged with grand theft of a vessel, resisting arrest, and giving a false name to law enforcement.",
      source: "Tampa Free Press",
      sourceUrl:
        "https://www.tampafp.com/florida-mangrove-manhunt-lost-tourist-jailed-after-botched-jet-ski-getaway/",
    },
    {
      id: "lakeland-grandma-inflatable-ghost-heist",
      date: "October 17, 2026",
      year: "2026",
      month: "October",
      day: "17",
      city: "Lakeland",
      score: 89,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 18, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Grandma Steals Neighbor's Inflatable Ghost While Babysitting Grandkids",
      description:
        "A Lakeland grandmother steals a stranger's inflatable Halloween ghost off a porch after her grandchildren admire it during a decorations drive.",
      fullStory:
        "Tonya Mannion, 53, was driving her three grandchildren around a south Lakeland neighborhood on October 17, 2026 to look at Halloween decorations when one of the kids admired an inflatable ghost on a stranger's porch. Surveillance video shows Mannion stopping the car, walking up, unplugging the roughly $15 decoration, and driving off with it. Deputies tracked her down and recovered the ghost, and Polk County Sheriff Grady Judd said, 'Trick or treat grandma, we recovered the ghost, and you got the trick.' Mannion was charged with unarmed burglary of an unoccupied structure, petit theft, criminal mischief, and three counts of contributing to a child's delinquency.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/lakeland-grandmother-accused-stealing-inflatable-halloween-ghost-while-babysitting-grandkids",
    },
    {
      id: "winter-haven-beef-jerky-pistachios-theft",
      date: "March 27, 2024",
      year: "2024",
      month: "March",
      day: "27",
      city: "Winter Haven",
      score: 80,
      rubric: { absurdity: 21, humor: 20, floridaFactor: 15, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Shoplifts Beef Jerky and Pistachios After Reading Sign Warning Him Not To",
      description:
        "A Florida man steals beef jerky and pistachios from a Love's gas station after walking past a sign joking about shoplifters getting a free ride in a patrol car.",
      fullStory:
        "Surveillance video shows Anton Aftonov Karamfilov pausing at a sign inside a Love's truck stop in Winter Haven that joked 'Free ride if you shoplift from this store' next to a photo of a patrol car, then grabbing more than $100 worth of beef jerky and pistachios and walking out without paying on March 27, 2024. When employees tried to stop him, he ran to a Lowe's box truck and drove off. Polk County Sheriff Grady Judd said, 'Nuts for a nut, right? I bet Lowes was not happy this morning.' Karamfilov, of Windermere, was charged with first degree petit theft.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/beef-jerky-pistachios-land-florida-man-behind-bars-pcso",
    },
    {
      id: "winter-haven-horn-honking-911-citation",
      date: "June 30, 2024",
      year: "2024",
      month: "June",
      day: "30",
      city: "Winter Haven",
      score: 76,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 14, unexpectedness: 11, headlineQuality: 7, sourceQuality: 5 },
      title: "Correctional Officer Gets Cited for Honking His Horn, Calls 911 to Complain About It",
      description:
        "A Polk County correctional officer who repeatedly honks his horn in traffic gets a citation, then calls 911 to argue about it and refuses to hang up.",
      fullStory:
        "A deputy on patrol near Recker Highway in Winter Haven stopped Douglas Morse, 34, a correctional officer at Polk Correctional Institute, late on June 30, 2024 after he repeatedly honked his horn in traffic, which Morse said he did because honking 'makes him drive faster.' After the deputy wrote him a citation, Morse became upset, called 911 to complain, and refused to hang up, then pulled his arm away and resisted when the deputy tried to escort him from his Jeep. Sheriff Grady Judd said, 'We expect more professional behavior from those who work in the public service industry,' adding that dialing 911 over a traffic citation 'is not only ridiculous.' Morse was charged with misusing 911 and resisting arrest without violence.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/correctional-officer-honking-his-horn-drive-faster-calls-911-after-getting-traffic-citation-pcso",
    },
    {
      id: "ormond-beach-jet-ski-cant-swim",
      date: "June 5, 2022",
      year: "2022",
      month: "June",
      day: "5",
      city: "Ormond Beach",
      score: 81,
      rubric: { absurdity: 21, humor: 19, floridaFactor: 16, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Steals a Jet Ski, Can't Restart It, Then Admits He Can't Swim",
      description:
        "A man who steals a jet ski in Ormond Beach drifts helplessly down the Intracoastal after it dies, then tells deputies he cannot swim.",
      fullStory:
        "Ronald Williams, 48, allegedly took a stolen Yamaha WaveRunner and was drifting down the Intracoastal near Ormond Beach on June 5, 2022 after it died and he could not restart it. Volusia County deputies had no boat available, so they borrowed one from an Ormond Beach family who happened to be nearby, then drew their weapons and ordered Williams to swim over. Williams responded, 'I don't know how to swim,' so deputies threw him a rope and pulled him aboard instead. Boat owner Jimmy Hagen said, 'life is about experiences and we're going to be talking about this one probably for the rest of our lives.' Williams was charged with grand theft and trespassing.",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2022/06/06/i-dont-know-how-to-swim-video-shows-strange-arrest-on-volusia-waterway/",
    },
    {
      id: "auburndale-serial-dine-and-dash",
      date: "December 26, 2024",
      year: "2024",
      month: "December",
      day: "26",
      city: "Winter Haven",
      score: 66,
      rubric: { absurdity: 17, humor: 16, floridaFactor: 12, unexpectedness: 10, headlineQuality: 7, sourceQuality: 4 },
      title: "Serial Dine-and-Dasher Skips Out on Nearly $500 in Food at Two Restaurants in 12 Days",
      description:
        "An Auburndale man dines and dashes at two different Winter Haven restaurants within two weeks, racking up almost $500 in unpaid tabs.",
      fullStory:
        "Shane Wiley, 24, of Auburndale, ran up a $285.50 tab over three hours at The Harborside Restaurant in Winter Haven on December 14, 2024, then left through the back patio doors without paying. Twelve days later, on December 26, 2024, he spent five hours at The Hungry Crab in Winter Haven, claimed he had already paid his $209.04 bill when staff approached him, and fled on foot, but restaurant workers posted his photo and identified him as the same man from the first incident. Officers arrested Wiley at his Auburndale home both times and charged him with two counts of defrauding an innkeeper.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://fox35orlando.com/news/florida-polk-county-man-dine-and-dash-arrested",
    },
    {
      id: "pasco-county-i75-34-white-claws-dui",
      date: "June 12, 2026",
      year: "2026",
      month: "June",
      day: "12",
      city: "Pasco County",
      score: 81,
      rubric: { absurdity: 22, humor: 20, floridaFactor: 15, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Clocked at 90 MPH on I-75 Had 34 Open White Claws on the Passenger Seat",
      description:
        "A Florida man speeding on I-75 at over 90 miles per hour is pulled over and found with 34 open White Claw cans in his car.",
      fullStory:
        "Conor William Parady, 33, was clocked going more than 90 miles per hour in a Honda Civic on northbound I-75 near the 280-mile marker in Pasco County around 10:46 p.m. on June 12, 2026, and passed a trooper's patrol car in the process. When Florida Highway Patrol pulled him over, troopers found 34 open White Claw hard seltzer cans in the vehicle, and Parady's blood alcohol content measured 0.177, more than twice Florida's legal limit of 0.08. He was arrested and charged with driving under the influence.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/local/speeding-driver-i-75-arrested-dui-had-34-open-white-claws-fhp-says/T4NVX6YI25DWHKF5XZSWLNXZRM/",
    },
    {
      id: "nassau-county-chick-fil-a-doordash-dui-delivery",
      date: "January 5, 2024",
      year: "2024",
      month: "January",
      day: "5",
      city: "Nassau County",
      score: 76,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 13, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Deputy Arrests DoorDash Driver for DUI, Then Finishes His Chick-fil-A Delivery Himself",
      description:
        "A Nassau County deputy arrests a DoorDash driver for DUI outside a Chick-fil-A, then drives the food to the customer who ordered it.",
      fullStory:
        "Deputies responded to a report of a possible drunk driver hitting cones and nearly striking other vehicles in the drive-thru of a Chick-fil-A on State Road 200 in Nassau County on the morning of January 5, 2024. They pulled over John Kaminski, 57, a short distance from the restaurant and said he had slurred speech, stumbled during field sobriety exercises, and was carrying prescription pills in unapproved containers without a valid prescription. After arresting Kaminski on suspicion of DUI and possession of a scheduled substance, Deputy Hutcherson took the Chick-fil-A order still sitting in his car and personally delivered it to the customer who had placed it through DoorDash.",
      source: "News4JAX",
      sourceUrl:
        "https://www.news4jax.com/news/local/2024/01/06/another-one-nassau-county-deputy-completes-doordash-delivery-after-arresting-driver/",
    },
    {
      id: "jet-ski-slow-speed-zone-months-later-chase",
      date: "July 12, 2026",
      year: "2026",
      month: "July",
      day: "12",
      city: "Hillsborough County",
      score: 70,
      rubric: { absurdity: 15, humor: 14, floridaFactor: 17, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Men Ignore FWC Order to Stop and Jet Ski Away Through a Slow Speed Zone, Get Arrested Three Months Later",
      description:
        "Two Florida men on jet skis ignore a wildlife officer's order to stop and speed off through the same slow speed zone they were reported for, then get tracked down months later through surveillance video and cellphone data.",
      fullStory:
        "On July 12, 2026, an FWC officer responding to a call about jet skis running through a designated slow speed zone in Hillsborough County identified himself and ordered two riders to stop, but both took off at high speed straight through the zone. Investigators used surveillance recordings, witness statements and cellphone data to identify Michell Herrera, 25, and Richer Carmenate, 23, both of Tampa, and officers served arrest warrants in late October 2026 and impounded one of the jet skis. The pair face charges including fleeing to elude, resisting without violence, interference with an FWC officer, violating a slow speed zone and operating a vessel with an expired registration. FWC Capt. Mathew Dallarosa called it 'a reckless decision that endangers the boating public.'",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/tampa-jet-ski-chase-fwc-arrests-2-men-after-slow-speed-zone-escape",
    },
    {
      id: "no-lithium-batteries-but-a-bomb-mia",
      date: "August 31, 2026",
      year: "2026",
      month: "August",
      day: "31",
      city: "Miami",
      score: 73,
      rubric: { absurdity: 18, humor: 18, floridaFactor: 12, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Asked About Lithium Batteries at Airport Gate Says No, but He Has a Bomb",
      description:
        "A passenger asked the routine lithium battery question at a Miami International Airport gate says he has none but does have a bomb, then insists he was joking.",
      fullStory:
        "Yoel Guevara-Crespo, 33, was boarding American Airlines Flight 1319 from Miami International Airport to Camagüey, Cuba, on the morning of August 31, 2026, when an airline employee asked the standard security questions about lithium batteries or incendiary devices, according to an arrest report. He said he had neither but claimed he had a bomb, and when he was told he would not be allowed to fly and that a supervisor would be contacted, he said he was joking. A K-9 swept his luggage and found nothing suspicious, and he was arrested on a second-degree felony charge of making a false report about placing a bomb or explosive, with a judge setting his bond at $2,500.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/miami-international-airport-mia-bomb-joke-threat-passenger-arrested-after-bomb-claim-delays-miami-flight-to-cuba-american-airlines-miami-dade-sheriffs-office-",
    },
    {
      id: "doordash-hit-and-run-fwc-truck",
      date: "October 28, 2026",
      year: "2026",
      month: "October",
      day: "28",
      city: "Citrus Springs",
      score: 68,
      rubric: { absurdity: 15, humor: 16, floridaFactor: 13, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Hits a Parked FWC Truck During a DoorDash Run, Finishes the Delivery, Then Drives Off",
      description:
        "A DoorDash driver who crashes into a marked wildlife officer's truck parked in a driveway completes the delivery anyway and leaves without telling anyone.",
      fullStory:
        "Around 12:30 p.m. on October 28, 2026, a DoorDash driver in a dark-colored SUV struck a marked FWC Ford F-150 patrol truck parked in a driveway on Dragonis Drive in Citrus Springs, then finished the delivery and left without notifying anyone, according to the Florida Highway Patrol. Home surveillance video captured the driver and the vehicle, and after the crash drew attention on social media and in the news, Joshua Beauvois, 39, of Dunnellon, contacted FHP on November 8, 2026, and admitted to the allegations. He was charged with careless driving and failing to report a traffic crash.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/doordash-hit-and-run-driver-charged-hitting-fwc-vehicle-citrus-county-fhp",
    },
    {
      id: "school-bus-joyride-miami-gardens",
      date: "November 5, 2026",
      year: "2026",
      month: "November",
      day: "5",
      city: "Gladeview",
      score: 73,
      rubric: { absurdity: 18, humor: 17, floridaFactor: 12, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Steals a School Bus, Drives It Around for a Full Day Because He Thought He Could Get Away With It",
      description:
        "A Florida man takes a yellow school bus from a bus company's gated lot and keeps it moving for about a day before leading deputies into a dead end.",
      fullStory:
        "Erick Moore, 23, of Miami Gardens, was arrested on the morning of November 5, 2026, after a 2001 yellow International school bus was taken from the gated yard of Little Angels Bus Service in unincorporated Gladeview, whose owner identified him on surveillance video and said he had taken a bus from the same lot before. Miami-Dade deputies spotted the bus around 6:45 a.m., and Moore kept driving through two attempted stops before turning into a dead end on NW 73rd Terrace, where he was surrounded and arrested. He first claimed a man had threatened to kill his family unless he stole the bus for parts, then admitted he took it because 'he thought he could get away with it.' He faces charges including grand theft of a vehicle, burglary of an unoccupied structure, fleeing and eluding, reckless driving and driving with a suspended license.",
      source: "CBS News Miami",
      sourceUrl:
        "https://www.cbsnews.com/miami/news/miami-gardens-man-arrested-stolen-school-bus-chase-northwest-miami-dade/",
    },
    {
      id: "stuck-in-sand-federal-agent-daytona",
      date: "June 30, 2025",
      year: "2025",
      month: "June",
      day: "30",
      city: "Daytona Beach",
      score: 82,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 17, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Steals a Car Off Daytona Beach, Gets It Stuck in the Sand, Tells Deputies He Is an Undercover Federal Agent",
      description:
        "A Florida man drives off in a beachgoer's Mercedes on Daytona Beach, gets it stuck in the sand two blocks away, and tells deputies he is a federal agent on an undercover mission.",
      fullStory:
        "On the morning of June 30, 2025, a beachgoer who had parked a blue Mercedes-Benz on Daytona Beach with the keys in the cupholder was sitting in a beach chair nearby when, as the owner put it, 'I turned around and saw my car driving away.' Volusia County deputies found the car stuck in the sand two blocks away, and Robert Joshua Stinson, 27, told them he was a federal agent on an undercover mission who had been instructed to take the vehicle, that he 'messed up' by heading north instead of south, and after telling them 'I'm a federal agent,' asked them not to say it out loud. Deputies found nothing to support the claim, and Stinson, who said he was sober, was charged with grand theft of a motor vehicle.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/man-accused-stealing-car-daytona-beach-claimed-be-federal-again-deputies-say",
    },
    {
      id: "porsche-museum-ankle-monitor-fugitive",
      date: "December 30, 2025",
      year: "2025",
      month: "December",
      day: "30",
      city: "Sarasota",
      score: 66,
      rubric: { absurdity: 15, humor: 13, floridaFactor: 12, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Accused of Stealing a $250,000 Porsche From a Car Museum Cuts Off His Ankle Monitor, Turns Up in the Panhandle",
      description:
        "A Florida man charged with burglarizing a classic car museum for a $250,000 Porsche cuts off his court-ordered ankle monitor and skips town, until troopers find him in the Panhandle.",
      fullStory:
        "Sarasota police say Daniel Boyce, 38, of Sarasota, burglarized the former Sarasota Classic Car Museum on North Tamiami Trail on June 14, 2023, taking a brown 1977 Porsche 930 Turbo valued at $250,000, which police later recovered with a fraudulently obtained title and tag. Ordered to wear an ankle monitor while out on bond after his 2023 arrest, Boyce cut it off and 'skipped town,' according to police. Florida Highway Patrol troopers found him in the Florida Panhandle on December 30, 2025, and took him into custody without incident, and he was held without bond in the Taylor County Jail facing multiple felony charges tied to the Porsche theft plus new drug charges.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/sarasota-man-accused-stealing-250k-classic-porsche-cuts-off-ankle-monitor-flees-panhandle-police",
    },
    {
      id: "pitchfork-whip-teddy-bears-publix",
      date: "July 19, 2022",
      year: "2022",
      month: "July",
      day: "19",
      city: "Minneola",
      score: 82,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 16, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Woman Armed With a Pitchfork and a Whip Tries to Sell Teddy Bears Behind a Publix",
      description:
        "A Florida woman carrying a pitchfork and a whip tries to sell teddy bears behind a Publix and stabs a stranger's minivan with the pitchfork.",
      fullStory:
        "On July 19, 2022, the manager of a Publix in Minneola told authorities that Lisa Anne Slone, 56, had been trying to sell teddy bears behind the store and had used a pitchfork to stab a minivan, whose owner chose to fix the damage rather than involve police. When Florida Highway Patrol troopers ordered her to stop, she refused to put the weapon down and walked away, and once in a patrol car she unbuckled her seatbelt and kicked at the window. Troopers said she appeared highly intoxicated on a stimulant, and when asked about her cuts and bruises she said she 'felt no pain anymore and that God was in control.' She was charged with aggravated assault with a deadly weapon and held on a $5,000 bond.",
      contentNote:
        "This story involves an aggravated assault charge and apparent drug intoxication.",
      source: "WKMG News 6",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2022/07/20/woman-with-pitchfork-whip-tries-to-sell-teddy-bears-at-lake-county-publix-florida-highway-patrol-says/",
    },
    {
      id: "drug-dealer-occupation-arrest-report",
      date: "February 3, 2015",
      year: "2015",
      month: "February",
      day: "3",
      city: "Palm Beach County",
      score: 67,
      rubric: { absurdity: 15, humor: 17, floridaFactor: 10, unexpectedness: 12, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Nearly Crashes Into an Unmarked Deputy Car in a Stolen Vehicle, Lists His Occupation as Drug Dealer",
      description:
        "A Florida man who cuts off an unmarked sheriff's car while driving a stolen vehicle flees deputies at high speed and then lists 'drug dealer' as his job on the arrest report.",
      fullStory:
        "Palm Beach County deputies say Robert Phillips, 25, of West Palm Beach, cut in front of an unmarked sheriff's car and nearly caused a crash on February 3, 2015, and a records check showed he was driving a stolen car. A detective followed him and watched him complete a drug transaction, and when marked patrol cars caught up he fled at high speed before being arrested with about 22 grams of heroin and $2,316 in cash, plus 5.3 grams of crack cocaine in the car. On his arrest report, Phillips listed his occupation as 'drug dealer,' and he was held on a $242,000 bond on multiple drug charges.",
      contentNote:
        "This story involves heroin and crack cocaine dealing and a high-speed flight from deputies.",
      source: "WTXL ABC 27",
      sourceUrl:
        "https://www.wtxl.com/news/florida-man-lists-drug-dealer-as-occupation-on-arrest-report/article_4eb827de-adff-11e4-8f85-af1bde301082.html",
    },
    {
      id: "boxers-apron-little-caesars-break-in",
      date: "August 27, 2022",
      year: "2022",
      month: "August",
      day: "27",
      city: "Pensacola",
      score: 82,
      rubric: { absurdity: 20, humor: 21, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man in Boxers Breaks Into a Little Caesars, Ties On an Apron, Falls Through the Ceiling and Answers the Phone",
      description:
        "A Florida man wearing only boxers and tube socks breaks into a Little Caesars, puts on an employee apron, falls through the ceiling trying to escape, and answers the store phone before climbing out the drive-thru window to waiting deputies.",
      fullStory:
        "Escambia County deputies said Chad Everett Corn, 35, of Milton, walked into a Little Caesars near Pensacola through an unsecured front door on August 27, 2022, wearing only boxer shorts and tube socks, grabbed water bottles and a brownie, and wrapped an employee's apron around his waist. When the front door locked behind him he removed ceiling tiles, crawled into the ceiling and fell through, setting off an alarm, and when the restaurant phone rang, likely a security company checking on the building, he allegedly answered it. He finally climbed out the drive-thru window, where deputies arrested him on burglary and larceny charges, and the sheriff's office wrote on Facebook: 'At this point, he has been in the store long enough to qualify for employee of the month and he is dressed for it.'",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/trending/florida-man-wearing-only-apron-boxers-socks-breaks-into-little-caesars/L6MJ64C72BEMRCA5K5IMIF7VWQ/",
    },
    {
      id: "naples-tricycle-god-mail-robbery",
      date: "December 22, 2018",
      year: "2018",
      month: "December",
      day: "22",
      city: "Naples",
      score: 80,
      rubric: { absurdity: 21, humor: 17, floridaFactor: 16, unexpectedness: 13, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Woman Robs a Mail Carrier With a Toy Gun, Flees on a Tricycle and Yells That She Is God",
      description:
        "A Florida woman points a plastic gun at a jogger and a mail carrier, takes a single package, and pedals away on a tricycle, then yells that she is God when deputies catch her.",
      fullStory:
        "Collier County deputies said Leida Crisostomo, 52, of Naples, pointed a gun at a jogger on December 22, 2018, then approached a stopped U.S. Postal Service truck, where the mail carrier said she pointed the gun at him, took a package and rode away on a tricycle. A deputy spotted her riding on a sidewalk and took her into custody, and the gun turned out to be plastic. During the arrest she yelled that she was God and said 'voices were telling her to do things,' and she was charged with armed robbery and aggravated assault and held on $25,000 bond.",
      contentNote:
        "This incident involved an armed robbery charge after a gun, later found to be fake, was pointed at people.",
      source: "Local 10",
      sourceUrl:
        "https://www.local10.com/news/2018/12/27/woman-who-claimed-to-be-god-robs-mail-truck-flees-on-tricycle-deputies-say",
    },
    {
      id: "dalmatian-onesie-police-chase",
      date: "January 27, 2025",
      year: "2025",
      month: "January",
      day: "27",
      city: "Pasco County",
      score: 82,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 16, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man in a Dalmatian Onesie Flees Troopers, Escapes With One Handcuff On, Gets Tracked Home by a K-9",
      description:
        "A Florida man wearing a Dalmatian onesie crashes into a tree while fleeing troopers, slips away with one handcuff still on after being stunned twice, and is tracked to his nearby home by a police dog.",
      fullStory:
        "Florida Highway Patrol troopers tried to pull over Dylan Keith Devereaux, 36, for reckless driving at high speed shortly after midnight on January 27, 2025, in Pasco County, and after a chase he crashed into a tree and took off running in a Dalmatian onesie. A trooper hit him with a stun gun, and when a fight broke out during handcuffing he was stunned again, but he still 'escaped once more and took off running toward the woods with one handcuff on,' troopers noted. A 3-year-old K-9 tracked him to his nearby home, where his girlfriend told troopers she did not want them near it because there were drugs inside; authorities allegedly found drugs and arrested the couple, and Devereaux faces charges including fleeing to elude, escape, battery on a law enforcement officer and possession of methamphetamine.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/watch-florida-man-dalmatian-onesie-arrested-after-wild-chase-troopers-fhp-says",
    },
    {
      id: "birthday-suit-bandit-knife-door",
      date: "April 26, 2025",
      year: "2025",
      month: "April",
      day: "26",
      city: "Palm Coast",
      score: 76,
      rubric: { absurdity: 18, humor: 18, floridaFactor: 15, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Tries to Break Into a Neighbor's Home Naked After Midnight, Earns the Title Birthday Suit Bandit",
      description:
        "A naked Florida man is caught walking away from a neighbor's home after the woman inside hears what sounds like a knife cutting through her front door lock.",
      fullStory:
        "Shortly after midnight on April 26, 2025, a woman on Foxhall Lane in Palm Coast called 911 after hearing what sounded like a knife cutting through her front door lock, and Flagler County deputies found her neighbor, Matthew Hunter, 63, walking away naked, with gouge marks left on the door frame and molding. According to the arrest affidavit, he had yelled that he would come inside and demanded she open the door, and his wife told deputies he had been drinking heavily. Deputies, who dubbed him a 'birthday suit bandit,' charged him with attempted burglary, criminal mischief and exposure of sex organs.",
      contentNote:
        "This incident involved an attempted break-in at an occupied home.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/naked-florida-man-tries-break-home-knife-deputies-say-birthday-suit-bandit",
    },
    {
      id: "gas-station-roof-cut-pond-escape",
      date: "June 24, 2026",
      year: "2026",
      month: "June",
      day: "24",
      city: "Lee County",
      score: 76,
      rubric: { absurdity: 18, humor: 17, floridaFactor: 16, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Cuts a Hole in a Gas Station Roof to Steal Lottery Tickets, Jumps Into a Pond When a Drone Finds Him",
      description:
        "A Florida man burglarizes a gas station through a hole in its roof, hides on the roof from a sheriff's drone, then jumps off and runs into a nearby pond.",
      fullStory:
        "Lee County deputies responding to a burglary call at around 3 a.m. on June 24, 2026, at the Super America gas station on Alico Road said Leonardo Cruz Pena, 30, had cut a hole in the store's ceiling, taken money, lottery tickets and cigarettes, and climbed on a drink cooler to escape back through the roof. Deputies launched a drone and found him hiding behind an air conditioning unit on the roof, and he ignored their commands, jumped from the roof and ran into a nearby pond. Deputies pulled him out with cash, cigarettes and a blade in his pockets, recovered a bag of cash, cigarettes and lottery tickets from the roof, and charged him with burglary, grand theft, criminal mischief, petit theft and resisting an officer without violence.",
      source: "Gulf Coast News",
      sourceUrl:
        "https://www.gulfcoastnewsnow.com/article/gas-station-roof-break-in-pond-arrest-lee-county/71725934",
    },
    {
      id: "club-911-no-services",
      date: "June 8, 2025",
      year: "2025",
      month: "June",
      day: "8",
      city: "Clearwater",
      score: 79,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Calls 911 to Complain He Paid $300 for Sex at a Strip Club and Never Got the Services",
      description:
        "A man at a strip club near Clearwater calls 911 to report that he paid for sex and did not receive the services, and is charged with misusing 911.",
      fullStory:
        "Shortly after midnight on June 8, 2025, Sultan Alnofaie, 21, of Miramar, called 911 from OZ Gentlemen's Club near Clearwater, telling dispatchers to 'come take him to jail' and saying he had paid for sex but didn't receive 'services.' Club staff told Pinellas County deputies he had asked for a private room and sex and called 911 when he was refused, and deputies said he paid a club worker $300, appeared intoxicated and smelled of alcohol. He was charged with misuse of the wireless 911 system and has since bonded out.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/man-pays-sex-florida-club-calls-911-complain-about-not-receiving-services-pcso",
    },
    {
      id: "eagle-lake-feces-meth-breakin",
      date: "May 21, 2026",
      year: "2026",
      month: "May",
      day: "21",
      city: "Eagle Lake",
      score: 77,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 14, unexpectedness: 12, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Breaks Into a Vacant Home to Change After Soiling Himself, Leaves Feces on the Walls and Floor",
      description:
        "A Florida man caught at a vacant Eagle Lake home tells deputies he went inside to change clothes after soiling himself, and deputies find feces on the walls and floor.",
      fullStory:
        "Polk County deputies checking a trespassing report from a New York property owner first visited his Eagle Lake property on May 20, 2026, and found signs someone had been inside, then returned the next day and saw more signs the intruder was back. Later that day a passing deputy noticed something looked different, and Todd Michael Lebouton, 35, came out and told deputies he went inside because he had soiled himself and needed to change clothes. The sheriff's office reported: 'Inside the property, deputies found that Todd didn't just do it to himself. He did it to the walls and floor.' Deputies also found methamphetamine on him, and he was charged with burglary of a structure, creating a nuisance injurious to health, possession of methamphetamine and possession of drug paraphernalia.",
      source: "The National Desk",
      sourceUrl:
        "https://thenationaldesk.com/news/americas-news-now/sht-himself-florida-man-allegedly-breaks-into-home-soils-his-pants-smears-feces-poop-pooped-his-pants-excrement-trespassing-drugs-meth-methamphetamine-burglary-possession-of-drug-paraphernalia",
    },
    {
      id: "car-theft-vape-pool-deck-chase",
      date: "October 10, 2026",
      year: "2026",
      month: "October",
      day: "10",
      city: "Plant City",
      score: 71,
      rubric: { absurdity: 17, humor: 16, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Steals a Car, Swipes a Vape Through a Gas Station Window, Gets Caught Hiding on a Pool Deck",
      description:
        "A Florida man accused of taking a car from an occupied home stops at a gas station to grab a vape through the sales window before deputies and a sheriff's aircraft track him to a backyard pool deck.",
      fullStory:
        "Hillsborough County deputies say Zachary Brooks, 26, took a set of keys and a vehicle from an occupied home on Alafia Hills Drive in the Plant City area around 8 a.m. on October 10, 2026, then drove to a gas station on Paul Buchman Highway, where he 'reached through the sales window and stole a vape before fleeing.' Patrol units spotted the stolen vehicle and, with help from the sheriff's aviation unit, followed it until it stopped on East Trapnell Road, where Brooks got out and ran. Deputies found him hiding on the rear pool deck of a nearby home and charged him with grand theft motor vehicle and petit theft.",
      source: "Tampa Bay 28",
      sourceUrl:
        "https://www.tampabay28.com/news/region-hillsborough/man-arrested-after-stealing-vehicle-vape-and-leading-hillsborough-deputies-on-chase-hcso",
    },
    {
      id: "del-taco-midnight-tacos-smash",
      date: "May 18, 2025",
      year: "2025",
      month: "May",
      day: "18",
      city: "Port Charlotte",
      score: 73,
      rubric: { absurdity: 18, humor: 18, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Denied Four Tacos at Closing Time Smashes Del Taco Drive-Thru Window With a Pipe Wrench",
      description:
        "A Florida man in a Cadillac convertible who is told the Del Taco kitchen is closed pulls up to the drive-thru window and cracks it with a pipe wrench.",
      fullStory:
        "Around midnight on May 18, 2025, Anthony Izzo pulled his Cadillac convertible into the drive-thru of the Del Taco on Murdock Circle in Port Charlotte and asked for four tacos, but an employee told him the store was closed and he could not be served. Workers then heard loud popping noises, and surveillance video showed him striking the drive-thru window four times with a pipe wrench, cracking it, before driving off. Charlotte County deputies traced the car to his home using license plate reader technology, found the wrench inside, and arrested him on a felony criminal mischief charge after he admitted to smashing the window.",
      source: "WWSB ABC7",
      sourceUrl:
        "https://www.mysuncoast.com/2025/05/19/port-charlotte-man-allegedly-smashes-drive-thru-after-not-being-able-get-tacos/",
    },
    {
      id: "lady-lake-golf-clubs-body-911",
      date: "December 9, 2023",
      year: "2023",
      month: "December",
      day: "9",
      city: "Lady Lake",
      score: 77,
      rubric: { absurdity: 19, humor: 18, floridaFactor: 14, unexpectedness: 13, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Reports a Possible Body at His Front Door, Deputies Find a Bag of Golf Clubs",
      description:
        "A Florida man tells deputies there may be a dead body in front of his door after a fight, but the only thing there is a duffle bag full of golf clubs.",
      fullStory:
        "Timothy Henry, 51, called deputies to his Lady Lake home on the night of December 9, 2023, saying he had 'knocked out an intruder,' and dispatchers noted he also described a dog theft and 'a woman and child inside of his trees.' Once inside, Henry told deputies there was a 'body' in front of his front door and he did not know if the person was dead, but all they found was a large duffle bag holding a set of golf clubs. Deputies did find a glass jar of marijuana on the kitchen counter, a THC vape pen, and other drugs and paraphernalia, and Henry was arrested on four drug-related charges and taken to the Sumter County Detention Center.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/not-making-sense-florida-mans-report-of-possible-dead-body-in-home-leads-to-bizarre-find-deputies-say",
    },
    {
      id: "fort-myers-beach-underwear-mini-golf-burglary",
      date: "September 13, 2024",
      year: "2024",
      month: "September",
      day: "13",
      city: "Fort Myers Beach",
      score: 73,
      rubric: { absurdity: 18, humor: 16, floridaFactor: 16, unexpectedness: 11, headlineQuality: 7, sourceQuality: 5 },
      title: "Florida Man Strips to His Underwear and Trashes a Mini Golf Course Before Dawn",
      description:
        "A Florida man breaks into a Fort Myers Beach mini golf course in the early morning, strips down to his underwear, and tears down signs and breaks a window and gate.",
      fullStory:
        "Lee County deputies responding to an alarm at Smuggler's Cove Adventure Golf on Fort Myers Beach shortly after 4:30 a.m. on September 13, 2024, heard loud banging and found Francisco Fortin Mayorga, 38, wearing only his underwear, sweating and 'in an altered mental state.' Surveillance video showed him arriving clothed, later stripped to his underwear, tearing down signs, breaking a window and a gate, and ripping off a motion detector, and deputies also found a broken fire extinguisher with two more missing from their cases. He was charged with counts including burglary and criminal mischief and taken to the Lee County jail.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/video-florida-man-underwear-accused-burglarizing-damaging-items-mini-golf-course",
    },
    {
      id: "key-west-banana-costume-urination-arrest",
      date: "October 29, 2023",
      year: "2023",
      month: "October",
      day: "29",
      city: "Key West",
      score: 74,
      rubric: { absurdity: 17, humor: 19, floridaFactor: 16, unexpectedness: 10, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man in a Banana Costume Caught Peeing on a Key West Sidewalk Zig Zags Away From Police",
      description:
        "A college student dressed as a banana is caught urinating on a Key West sidewalk across from a portable bathroom and then fights being handcuffed.",
      fullStory:
        "Key West police say they saw Kyle Mortimer, 20, a University of Miami student wearing a banana costume, urinating on a sidewalk across the street from a portable bathroom at about 1:15 a.m. on October 29, 2023. When officers told him to stop, he began 'zig zagging' to avoid arrest, kept pulling away after an officer grabbed his arm, and 'interlaced his fingers and held them tightly together' so he could not be handcuffed. He was charged with disorderly conduct and resisting arrest and released after posting bond.",
      source: "Fox News",
      sourceUrl:
        "https://www.foxnews.com/us/florida-college-student-arrested-banana-costume-allegedly-urinating-sidewalk",
    },
    {
      id: "ormond-beach-teleported-stolen-bmw-crash",
      date: "December 8, 2025",
      year: "2025",
      month: "December",
      day: "8",
      city: "Ormond Beach",
      score: 85,
      rubric: { absurdity: 22, humor: 20, floridaFactor: 16, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Crashes a Stolen BMW at Over 130 MPH, Tells Deputies He Teleported Into It",
      description:
        "A Florida man who takes a BMW convertible from a park while its owner is walking his dog crashes it at high speed and tells deputies he teleported into the car.",
      fullStory:
        "Volusia County deputies say Calvin Curtis Johnson, 36, took a BMW convertible from Bicentennial Park in Ormond Beach on December 8, 2025, after its owner left the keys inside while walking his dog, then crashed it at Old Dixie Highway and Plantation Oaks Boulevard after reaching more than 130 mph. Body camera video shows deputies pulling a bloody-faced Johnson from the driver's seat as the car burned, and when told to put his hands on the patrol car he replied, 'Yes, sir. I teleported.' He later told a deputy, 'You saved me from the aliens,' and was charged with grand theft and driving while license canceled, suspended or revoked.",
      contentNote:
        "This incident involved a high-speed crash in which the driver was injured.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/man-claims-he-teleported-stolen-bmw-before-130-mph-crash-deputies-say",
    },
    {
      id: "ocala-naked-thrift-store-tshirt-theft",
      date: "January 24, 2024",
      year: "2024",
      month: "January",
      day: "24",
      city: "Ocala",
      score: 80,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 16, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Runs Naked Into a Church Thrift Shop, Gets Handed Shorts, Steals a $5 T-Shirt on the Way Out",
      description:
        "A naked Florida man walks into an Ocala thrift store looking for clothes, is given a pair of shorts, and leaves still unclothed with a $5 T-shirt he did not pay for.",
      fullStory:
        "Marion County deputies say Michael Da Costa, 38, entered the Wings of Faith Thrift Store in Ocala completely nude on January 24, 2024, as witnesses reported a 'naked man running around everywhere.' A clerk handed him a pair of shorts and told him to leave, but on his way out he took a T-shirt worth $5 and left still without clothing, later telling deputies 'he ran away from somewhere naked and went to the thrift store to gather some clothes.' He was charged with retail theft and indecent exposure and held in the Marion County Jail on a $6,000 bond.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/completely-naked-florida-man-barges-into-church-thrift-shop-and-steals-t-shirt-deputies-say",
    },
    {
      id: "stuart-salvation-army-kettle-tripod",
      date: "December 23, 2025",
      year: "2025",
      month: "December",
      day: "23",
      city: "Stuart",
      score: 80,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 14, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Working as a Salvation Army Bell Ringer Allegedly Tries to Impale a Publix Manager With the Donation Kettle Tripod",
      description:
        "A Salvation Army bell ringer outside a Stuart Publix allegedly gets drunk on duty and goes after the store manager with his donation kettle tripod.",
      fullStory:
        "Steven Scott Pavlik, 63, was working as a Salvation Army bell ringer outside the Publix on Kanner Highway in Stuart on December 23, 2025, when, according to the Martin County Sheriff's Office, he became intoxicated on duty and began aggressively confronting people walking by. When the store manager came outside to talk to him, Pavlik allegedly became violent and 'attempted to impale the manager with the donation kettle tripod,' though the manager was not injured. Pavlik fled but was found at his home and arrested on charges of aggravated assault and resisting arrest, and the sheriff's office summed it up: 'Instead of spreading holiday cheer, Pavlik acted more like bad santa.'",
      source: "WPTV NewsChannel 5",
      sourceUrl:
        "https://www.wptv.com/news/region-martin-county/stuart/santas-helper-arrested-for-attacking-store-manager-with-donation-stand",
    },
    {
      id: "new-smyrna-beach-ebike-middle-finger-chase",
      date: "November 13, 2026",
      year: "2026",
      month: "November",
      day: "13",
      city: "New Smyrna Beach",
      score: 82,
      rubric: { absurdity: 19, humor: 20, floridaFactor: 17, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man, 75, Flips Off a Deputy and Leads Him on a 15 MPH E-Bike Chase Off the Beach, Ends It Clinging to a Golf Cart",
      description:
        "A 75-year-old e-bike rider caught speeding on New Smyrna Beach flips off the deputy trying to stop him and flees into a nearby garage, where he clings to a golf cart.",
      fullStory:
        "Robert Joseph Mitchell, 75, was riding an e-bike on the beach near 1500 N. The Beach in New Smyrna Beach around 3 p.m. on November 13, 2026, going about 15 mph in a 10 mph zone and, according to a Volusia Sheriff's Office affidavit, 'swerving around individuals on the beach, including children.' When a deputy tried to pull him over, he raised his middle finger, yelled profanities and fled about half a mile, leaving the beach at the Flagler Avenue Approach and heading down Buenos Aires Street. Deputies caught up near Cedar Avenue, where he ducked into a nearby home through an open garage door and 'actively resisted by maintaining a strong grip on a golf cart located in the garage.' He was charged with fleeing or eluding, resisting an officer without violence, speeding on the beach and driving outside the beach driving area.",
      source: "WKMG News 6",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/11/17/vso-senior-citizen-flips-off-cop-leads-volusia-deputy-on-beachside-e-bike-chase/",
    },
    {
      id: "hypoluxo-saw-palmetto-berry-poacher",
      date: "September 3, 2026",
      year: "2026",
      month: "September",
      day: "3",
      city: "Hypoluxo",
      score: 67,
      rubric: { absurdity: 14, humor: 12, floridaFactor: 18, unexpectedness: 11, headlineQuality: 7, sourceQuality: 5 },
      title: "Florida Man Caught Poaching 500 Pounds of Saw Palmetto Berries From a Protected Nature Trail",
      description:
        "A Palm Beach County deputy catches a man harvesting saw palmetto berries along an ADA trail inside the Hypoluxo Scrub Natural Area, and about 500 pounds of berries are recovered.",
      fullStory:
        "Alejandro Raymundo Lucas, 22, of Boynton Beach, was spotted by a patrolling Palm Beach County deputy around 4:45 p.m. on September 3, 2026, harvesting berries along an ADA trail in the Hypoluxo Scrub Natural Area, wearing gloves and long clothing and carrying a red berry bucket and a heavy-duty harvesting bag. A site manager had reported possible berry picking there earlier that week, and after detaining Lucas, deputies searched the area where he had been picking and collected about 500 pounds of saw palmetto berries. He was charged with harvesting saw palmetto berries without permission, a felony, along with grand theft and a county ordinance violation, and was booked into the Palm Beach County jail on a $10,250 bond.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/boynton-beach-man-latest-charged-saw-palmetto-berry-crackdown-after-500-pounds-found-hypoluxo-scrub-natural-area-pbso-illigal-picker-public-land-",
    },
    {
      id: "burrito-birthday-battery-st-pete",
      date: "August 3, 2024",
      year: "2024",
      month: "August",
      day: "3",
      city: "St. Petersburg",
      score: 77,
      rubric: { absurdity: 18, humor: 21, floridaFactor: 12, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Woman Buys Her Husband Taco Bell and McDonald's for His Birthday, Then Allegedly Throws the Burrito at His Face",
      description:
        "A St. Petersburg woman who buys her husband a fast food birthday meal allegedly hits him with a burrito and a taco during the argument that follows.",
      fullStory:
        "Esha Persad, 34, and her husband of five years got into an argument at their St. Petersburg home just after midnight on August 3, 2024, after she bought him Taco Bell and McDonald's for his birthday, according to a police affidavit. Police said she struck him with food, with the affidavit naming a burrito and a soft shell taco, and when officers arrived 'a burrito was still on the man's face.' Persad told police she threw the burrito because he had thrown a bag at her, which he denied; he was not injured, and she was charged with battery, booked into the Pinellas County jail and released later that day.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://fox35orlando.com/news/florida-woman-strikes-husband-burrito-after-argument-over-taco-bell-mcdonalds-birthday-meal-police",
    },
    {
      id: "villages-golf-cart-hot-wiring-facebook",
      date: "November 10, 2026",
      year: "2026",
      month: "November",
      day: "10",
      city: "The Villages",
      score: 70,
      rubric: { absurdity: 15, humor: 13, floridaFactor: 18, unexpectedness: 12, headlineQuality: 7, sourceQuality: 5 },
      title: "Florida Men Allegedly Hot-Wire and Rekey Golf Carts in The Villages, Then Try to Sell Them on Facebook Marketplace",
      description:
        "Two men allegedly hot-wire and rekey golf carts taken from The Villages and try to sell them on Facebook Marketplace, until a victim tracks his stolen cart by GPS.",
      fullStory:
        "Starting in late October 2026, a crew allegedly hot-wired and rekeyed golf carts around Lake Sumter Landing in The Villages, including a $10,000 Yamaha taken from a couple at Lighthouse Point Bar and Grille, hid them overnight at local businesses and tried to sell them on Facebook Marketplace, where Steven Santiago, 54, allegedly went by the name 'Seven Santiago.' On November 10, 2026, a victim used GPS to track his stolen cart to Glenview Country Club, and Sumter County deputies stopped Santiago and David Timothy Andrews, 39, in a red Nissan Altima with an expired New Jersey tag, finding fentanyl wrapped in tin foil in Andrews' wallet. Santiago was charged with four counts of grand theft and Andrews with three counts of grand theft, drug possession and a probation violation, and a third suspect, Jeffery Vincent Woods, 47, was later taken into custody in Lake County.",
      source: "Villages-News.com",
      sourceUrl:
        "https://www.villages-news.com/2026/11/20/third-suspect-apprehended-in-golf-cart-theft-ring-in-the-villages/",
    },
    {
      id: "marion-county-drunk-lawnmower-dui",
      date: "November 12, 2026",
      year: "2026",
      month: "November",
      day: "12",
      city: "Marion County",
      score: 61,
      rubric: { absurdity: 14, humor: 13, floridaFactor: 15, unexpectedness: 8, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man Arrested for Driving Drunk on a Lawnmower Down a Public Road",
      description:
        "Marion County deputies stop a 60-year-old man riding his lawnmower on the road and arrest him for DUI after he admits he has been drinking.",
      fullStory:
        "Marion County Sheriff's deputies arrested Wilson Brower, 60, on the night of November 12, 2026, after he was 'spotted riding around on the road with his lawnmower' and pulled over. Brower admitted to drinking and was charged with misdemeanor driving under the influence and driving without a license. He had not posted bond and was still being held in the Marion County Jail days later.",
      source: "WCJB TV20",
      sourceUrl:
        "https://www.wcjb.com/2026/11/17/marion-county-man-arrested-drunk-driving-lawnmower/",
    },
    {
      id: "masked-prowler-uses-deputys-name-dodge-arrest",
      date: "July 27, 2026",
      year: "2026",
      month: "July",
      day: "27",
      city: "Davenport",
      score: 74,
      rubric: { absurdity: 18, humor: 20, floridaFactor: 11, unexpectedness: 13, headlineQuality: 9, sourceQuality: 3 },
      title: "Masked Florida Man Caught Prowling a Car Lot Reads the Deputy's Name Tag and Gives It as His Own Name",
      description:
        "A masked man caught peering into vehicles at a Davenport car dealership tells deputies his name is James, then reads the arresting deputy's name tag and upgrades it to James Davis.",
      fullStory:
        "Polk County deputies were called around 10 a.m. on July 27, 2026, to Posner Chrysler Jeep on US 27 in Davenport, where witnesses reported a man in black clothing and a black mask looking through the windows of parked vehicles, and they stopped Tyrell Laron Dixon, 29, of Winter Haven, nearby with a backpack and a screwdriver sticking out of his pocket. Asked for his name, he first said 'James,' then looked at the nametag on Deputy Davis's uniform and offered 'James Davis' before giving his real name. Dixon, who was on probation for burglary, was charged with possession of burglary tools, loitering and prowling, giving a false identification to law enforcement, resisting an officer without violence and violation of probation, with a mask enhancement.",
      source: "Tampa Free Press",
      sourceUrl:
        "https://www.tampafp.com/my-name-is-deputy-davis-masked-winter-haven-prowler-tries-deputys-name-to-dodge-arrest/",
    },
    {
      id: "man-spits-mcdonalds-drive-thru-employee-key-west",
      date: "March 17, 2026",
      year: "2026",
      month: "March",
      day: "17",
      city: "Marathon",
      score: 51,
      rubric: { absurdity: 12, humor: 10, floridaFactor: 12, unexpectedness: 8, headlineQuality: 6, sourceQuality: 3 },
      title: "Florida Man Spits in a McDonald's Drive-Thru Worker's Face, Gets Arrested Weeks Later",
      description:
        "A Key West man grabs his food at a Marathon McDonald's drive-through window, makes a comment to the worker, and spits directly in the employee's face.",
      fullStory:
        "Fredrick Gartenmayer, 46, of Key West, pulled up to the drive-through window of a McDonald's in Marathon around 10:14 p.m. on March 17, 2026, and, according to the victim, grabbed his bag of food, made a comment to the worker and spat 'directly into the employee's face.' Deputies spent a few weeks investigating, obtained a warrant and arrested him on April 9, 2026, on a battery charge.",
      source: "Tampa Free Press",
      sourceUrl:
        "https://www.tampafp.com/mcspit-take-florida-man-jailed-after-drive-through-disgrace/",
    },
    {
      id: "woman-brings-publix-bags-shoplift-groceries",
      date: "November 13, 2023",
      year: "2023",
      month: "November",
      day: "13",
      city: "Lady Lake",
      score: 70,
      rubric: { absurdity: 15, humor: 16, floridaFactor: 16, unexpectedness: 12, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Woman, 74, Uses Plastic Publix Bags to Shoplift $201 in Groceries From Publix",
      description:
        "A 74-year-old Lady Lake woman loads $201.90 worth of unpaid Publix groceries into plastic Publix bags and her very large purse, then walks right past the registers.",
      fullStory:
        "Marsha Yanofsky, 74, was stopped by an assistant store manager on November 13, 2023, as she walked out of the Lady Lake Publix past the registers with $201.90 in vitamins, deli food, produce and meat, after the manager watched her 'place all items she grabbed into plastic Publix bags and within her purse.' She told the officer her mind was foggy due to a mobility issue, though he wrote that she answered his mental status questions correctly and 'Marsha further stated she knew what she did was wrong.' Charged with petit theft, second offense, after the arrest report noted a 1969 theft conviction in Honolulu, she later took a plea deal that included a $200 fine, a shoplifter's course and a ban from that Publix.",
      source: "The National Desk",
      sourceUrl:
        "https://thenationaldesk.com/news/americas-news-now/woman-florida-marsha-yanofsky-purse-plastic-publix-bags-manager-theft-steal-supermarket-banned-shoplift-groceries-lady-lake-county-police-department",
    },
    {
      id: "kicked-officer-groin-twice-hospital",
      date: "November 12, 2026",
      year: "2026",
      month: "November",
      day: "12",
      city: "West Palm Beach",
      score: 70,
      rubric: { absurdity: 16, humor: 17, floridaFactor: 11, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Kicks Officer in the Groin During Traffic Stop, Then Does It Again at the Hospital",
      description:
        "A West Palm Beach driver stopped for speeding refuses to get out of his car, fights officers and kicks one in the groin, then kicks an officer in the groin again in a hospital room.",
      fullStory:
        "West Palm Beach police stopped Thomas James Dembroski, 45, around 11:38 p.m. on November 12, 2026, near 20th Street and North Tamarind Avenue after he allegedly drove 30 to 35 mph in a 15 mph zone and braked so hard his tires screeched, and found his driver license had been indefinitely suspended since November 2. Police said he refused to get out, 'repeatedly questioning why he had to exit,' then punched one officer in the face and grabbed and kicked another in the groin during the struggle. Taken to St. Mary's Medical Center for medical clearance, he allegedly 'kicked an officer in the groin again while inside a hospital room,' and he was charged with three counts of battery on a law enforcement officer, resisting an officer with violence and driving with a suspended license.",
      contentNote:
        "This story involves alleged battery on law enforcement officers.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/florida-man-accused-of-kicking-officer-in-groin-then-doing-it-again-at-hospital-license-revoked-speeding-refused-to-get-out-of-car-punched-west-palm-beach",
    },
    {
      id: "largo-target-80-pumpkins-smashed",
      date: "October 21, 2025",
      year: "2025",
      month: "October",
      day: "21",
      city: "Largo",
      score: 76,
      rubric: { absurdity: 18, humor: 19, floridaFactor: 12, unexpectedness: 14, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Smashes Nearly 80 Pumpkins at Target Because Someone Was Messing With Him on Facebook",
      description:
        "A Largo man smashes about 80 pumpkins outside a Target in the middle of the night, then returns to the store days later and identifies himself on the surveillance video.",
      fullStory:
        "Surveillance video showed Aaron Thompson, 31, of Largo, picking pumpkins out of the display boxes outside the Target on Ulmerton Road around 1:15 a.m. on October 21, 2025, and smashing about 80 of them, worth $472.14, on the ground. When he came back to the store days later, a deputy sent him to the loss prevention office to view the footage, where he said, 'That's me,' and explained that 'someone was messing with him on Facebook and it made him mad.' He was arrested October 25 on a felony criminal mischief charge and booked into the Pinellas County Jail on a $5,000 bond.",
      source: "WFLA",
      sourceUrl:
        "https://www.aol.com/articles/largo-man-charged-smashing-nearly-202631895.html",
    },
    {
      id: "jupiter-alligator-shot-hammer",
      date: "October 18, 2026",
      year: "2026",
      month: "October",
      day: "18",
      city: "Jupiter",
      score: 71,
      rubric: { absurdity: 17, humor: 10, floridaFactor: 19, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Shoots an Alligator, Then Hits It With a Hammer and Leaves the Hammer in Its Head",
      description:
        "Wildlife officers responding to an anonymous tip in Jupiter find a dead alligator with a hammer protruding from its head, and the man responsible admits he shot it and then hit it with the hammer.",
      fullStory:
        "Florida Fish and Wildlife Conservation Commission officers got an anonymous call on October 18, 2026, about a dead alligator in Jupiter and arrived to find the animal with a hammer in its forehead. Desmond Keogh admitted to 'shooting the alligator once in the head and then striking it several times with a hammer,' and investigators determined he had no active alligator tags and had illegally fired his gun in a public area. He was arrested and charged with killing, injuring or possessing an alligator without authorization, discharging a firearm on public or residential property, and using or displaying a firearm during the commission of a felony.",
      contentNote:
        "This incident involved real harm to an animal.",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/local/dead-alligator-found-shot-hammer-in-forehead-arrested-florida-fish-and-wildlife-conservation-commission-florida-news",
    },
    {
      id: "dinosaur-costume-airsoft-flash-mob",
      date: "August 28, 2016",
      year: "2016",
      month: "August",
      day: "28",
      city: "Cocoa",
      score: 78,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 13, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man in a Dinosaur Costume and Ski Mask Is Arrested With an Airsoft Rifle, Says He Was Joining a Flash Mob",
      description:
        "A 19-year-old walks around a Cocoa park in a dinosaur costume, a tactical police-style vest and a black ski mask while carrying an airsoft rifle, and tells police he wanted to join a flash mob.",
      fullStory:
        "Police found Anthony Berden, 19, walking around a park in Cocoa on August 28, 2016, in a 'gamer dinosaur-type costume,' a tactical police-style vest and a black ski mask, carrying an airsoft rifle and several magazines for it. He told officers he was 'part of a gaming group' and 'wanted to participate in a flash mob.' He was arrested on suspicion of disorderly conduct and wearing a mask while committing an offense.",
      source: "KIRO 7",
      sourceUrl:
        "https://www.kiro7.com/news/trending-now/police-florida-man-dressed-as-dinosaur-arrested-with-airsoft-rifle/432915529/",
    },
    {
      id: "grady-judd-hat-christmas-fire-station",
      date: "December 25, 2025",
      year: "2025",
      month: "December",
      day: "25",
      city: "Winter Haven",
      score: 83,
      rubric: { absurdity: 19, humor: 19, floridaFactor: 17, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Breaks Into a Fire Station on Christmas, Takes a Shower, and Gets Caught With a Stolen Grady Judd Cowboy Hat",
      description:
        "A Haines City man breaks into a closed Winter Haven fire station on Christmas morning, showers, takes candy and a recruit shirt, and is found carrying a Grady Judd cowboy hat stolen from a nearby truck.",
      fullStory:
        "Security video showed Daniel Puga, 22, of Haines City, entering a Winter Haven fire station administrative building that was closed for the holidays around 5 a.m. on December 25, 2025, where police said he took a shower, rummaged through offices and took candy from desks and a Winter Haven Fire Department recruit uniform shirt. Officers found him wearing the recruit shirt and carrying a PCSO Grady Judd cowboy hat, which turned out to be the only item missing from a truck at JC's Customs whose owner described it as 'one of a kind.' He was charged with two felony counts of burglary and two misdemeanor counts of petit theft.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/haines-city-man-accused-fire-station-break-in-christmas-stealing-grady-judd-cowboy-hat",
    },
    {
      id: "woman-bites-fishing-line-steals-lure",
      date: "August 15, 2017",
      year: "2017",
      month: "August",
      day: "15",
      city: "St. Augustine",
      score: 84,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 16, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Woman Swims Up to a Fisherman, Bites His Line, and Swims Off With the Lure",
      description:
        "A woman swimming near a St. Augustine pier swims up to a man's fishing line, insults him, bites the line and swims away with the end of it.",
      fullStory:
        "A man fishing from a pier in St. Augustine told St. Johns County deputies on August 15, 2017, that Alexandra Turner, 22, swam up to him, insulted him, bit his fishing line and swam off with the end of it. Deputies said she appeared intoxicated, became combative and stopped following orders, and when they tried to handcuff her she repeatedly screamed, 'I'm (expletive) naked!' She was arrested on suspicion of disorderly intoxication and resisting arrest without violence.",
      source: "WSVN 7News",
      sourceUrl:
        "https://wsvn.com/news/local/deputies-fla-woman-bites-mans-fishing-line-swims-away-with-lure/",
    },
    {
      id: "retired-drug-dealer-shirt-citrus-county",
      date: "November 20, 2026",
      year: "2026",
      month: "November",
      day: "20",
      city: "Citrus County",
      score: 79,
      rubric: { absurdity: 18, humor: 21, floridaFactor: 15, unexpectedness: 11, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Woman Wearing a 'Retired Drug Dealer' Shirt Is Arrested on a Drug Dealing Charge",
      description:
        "A Florida woman wearing a shirt that reads 'Retired Drug Dealer' is arrested after deputies find crack cocaine, a scale and about 150 baggies in a backpack beside her.",
      fullStory:
        "A Citrus County deputy stopped a car that could not stay in its lane on November 20, 2026, and a consensual search turned up a backpack near passenger Angela Moore holding crack cocaine, a digital scale, about 150 baggies and a handwritten ledger. Moore was wearing a shirt that read 'Retired Drug Dealer.' At the detention facility, cut straws found in her undergarments tested positive for fentanyl. She was charged with possession of cocaine with intent to sell, possession of drug paraphernalia and introduction of contraband into a detention facility, on top of two active warrants and a probation violation.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-woman-retired-drug-dealer-shirt-arrested-deputies-cocaine-fentanyl",
    },
    {
      id: "i-am-butt-naked-flagler-chase",
      date: "June 22, 2023",
      year: "2023",
      month: "June",
      day: "22",
      city: "Flagler County",
      score: 81,
      rubric: { absurdity: 20, humor: 20, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Flees a Crash Across an Elementary School Track and Into a Landfill, Then Announces 'I Am Butt Naked'",
      description:
        "A Florida man hits several cars, speeds across an elementary school running track and through a county landfill, then tells deputies on body camera that he is completely naked.",
      fullStory:
        "A Florida Fish and Wildlife officer watched an SUV strike several vehicles at State Road 100 and Old Kings Road South in Flagler County in June 2023, and the driver, Stephen Peterson, 22, of Port Orange, took off at high speed. He drove onto the running track at Old Kings Elementary School, then through the county landfill and into the woods before getting stuck against a concrete barrier. Peterson and his passenger refused to get out, and as deputies pulled him from the SUV he could be heard on body camera saying, 'I am butt naked.' He was charged with fleeing and eluding, leaving the scene of a crash with damage, resisting without violence, trespassing on school grounds and marijuana possession.",
      source: "FOX 35 Orlando",
      sourceUrl:
        "https://www.fox35orlando.com/news/i-am-butt-naked-nude-florida-man-takes-deputies-on-high-speed-chase",
    },
    {
      id: "thermos-exit-ramp-polk-jail",
      date: "October 8, 2025",
      year: "2025",
      month: "October",
      day: "8",
      city: "Winter Haven",
      score: 90,
      rubric: { absurdity: 23, humor: 22, floridaFactor: 17, unexpectedness: 14, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Sneaks a Thermos Into Jail Inside His Body, Sheriff Says He 'Put It Up the Exit Ramp'",
      description:
        "A Winter Haven man arrested for trespassing on a railroad track gets past the Polk County Jail body scanner with a thermos hidden inside his body.",
      fullStory:
        "Polk County deputies answering a call about a naked man in a Winter Haven park restroom found Walter Frymire, 51, dressed and walked him out, but he then trespassed onto a railroad track and was arrested. Sheriff Grady Judd said in October 2025 that Frymire, who had 25 prior arrests, had inserted a thermos into his body about 24 hours earlier and that it slipped past the jail's body scanner, and hospital staff needed a specialist to remove it. 'That's right, he put it up the exit ramp,' Judd said, adding, 'It was quite the ordeal, but he's thermos-less in the county jail today.'",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-man-thermos-inserted-body-caught-sneaking-polk-county-jail-put-up-exit-ramp",
    },
    {
      id: "hard-hat-high-pants-winter-haven",
      date: "July 3, 2026",
      year: "2026",
      month: "July",
      day: "3",
      city: "Winter Haven",
      score: 69,
      rubric: { absurdity: 17, humor: 16, floridaFactor: 15, unexpectedness: 10, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Man in a Hard Hat and Rolled-Up Pants Calls 911 Again After a Deputy Tells Him Not To",
      description:
        "A man reported wandering a Winter Haven shopping plaza in a hard hat and what looked like underwear calls 911 a second time right after a deputy tells him to stop.",
      fullStory:
        "A caller reported a man in a hard hat and underwear at a shopping plaza on Cypress Gardens Boulevard in Winter Haven on the night of July 3, 2026, and Polk County deputies found Walter William Frymire, 52, wearing pants with the legs rolled up high. Deputies said he appeared highly intoxicated, walked away while ignoring commands to stop, and called 911 again after a deputy told him not to. During the arrest he allegedly spit on two deputies and repeatedly kicked a patrol car. He was charged with two counts of battery on a law enforcement officer, resisting with violence, threatening a law enforcement officer, misuse of 911, resisting without violence and disorderly conduct.",
      source: "Tampa Free Press",
      sourceUrl:
        "https://www.tampafp.com/hard-hat-and-high-pants-winter-haven-man-arrested-after-bizarre-shopping-plaza-meltdown/",
    },
    {
      id: "ups-worker-pokemon-cards-stuart",
      date: "November 30, 2026",
      year: "2026",
      month: "November",
      day: "30",
      city: "Stuart",
      score: 66,
      rubric: { absurdity: 15, humor: 15, floridaFactor: 12, unexpectedness: 11, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida UPS Worker Allegedly Swipes $46,000 in Pokemon Cards, Sells Some to the One Dealer Who Can Find the Owner",
      description:
        "A Stuart UPS employee is accused of stealing 52 packs of Pokemon cards stuck at his facility over a labeling error, then selling a few to a local dealer who tips off the cards' owner.",
      fullStory:
        "Mathew Mazur, 40, a UPS employee in Stuart, was arrested after a shipment of 52 packs of Pokemon cards worth about $46,000 disappeared while it was held at the facility because of a labeling error. Martin County detectives said Mazur was the only employee with access to the shipment while it was being processed, and that he sold several of the packs to a local card dealer. The dealer, who did not know the cards were stolen, got in touch with the victim, who was already searching for the missing cards, and then cooperated with investigators. Detectives recovered the remaining packs at Mazur's home, and he was charged with grand theft and dealing in stolen property and booked on a $40,000 bond.",
      source: "WPTV",
      sourceUrl:
        "https://www.wptv.com/news/local-news/our-community-stuart-martin-county-okeechobee/ups-employee-arrested-after-46-000-in-pokemon-cards-stolen-in-stuart-sheriff-says",
    },
    {
      id: "crossword-bandit-fort-myers",
      date: "October 1, 2026",
      year: "2026",
      month: "October",
      day: "1",
      city: "Fort Myers",
      score: 72,
      rubric: { absurdity: 17, humor: 18, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida's 'Crossword Bandit' Allegedly Skips Out on Bar Tabs, Gets Recognized From Facebook at His Next Stop",
      description:
        "A Fort Myers man nicknamed the Crossword Bandit is accused of ordering beers at local bars, leaving a crossword behind, and walking out without paying.",
      fullStory:
        "Ronald Wladich, dubbed the Crossword Bandit, is accused of running out on tabs at several Fort Myers area restaurants and bars, where he was known for his blue sweatshirt, his chatty manner, ordering three Miller Lites and leaving a crossword behind. After he allegedly walked out of Buckett's Wings & More leaving only half a beer and an empty cigarette pack, a staff member at RonDao's Pizzeria & Sports Bar recognized him from a Facebook post the next morning, and Lee County deputies staked out the parking lot and arrested him. He was charged with defrauding a food or lodging establishment, plus DUI for allegedly riding his bike into a Wendy's parking lot while intoxicated. 'He got me,' said Angie Lessy of Buckett's.",
      source: "WINK News",
      sourceUrl:
        "https://www.winknews.com/news/lee/fort-myers-man-dubbed-crossword-bandit-accused-of-leaving-open-tabs-at-numerous-bars/article_8080763e-b4bd-487a-95e5-4aced8b29811.html",
    },
    {
      id: "old-man-mask-bank-robber-st-petersburg",
      date: "October 12, 2026",
      year: "2026",
      month: "October",
      day: "12",
      city: "St. Petersburg",
      score: 66,
      rubric: { absurdity: 16, humor: 14, floridaFactor: 11, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Man Allegedly Robs Two Banks in a Prosthetic 'Old Man' Mask, Keeps a Journal That Opens 'God's Best Friend Is a Bank Robber!'",
      description:
        "A St. Petersburg man is charged with robbing two Pinellas County banks disguised as an elderly man, the same trick tied to Texas heists that already sent him to federal prison.",
      fullStory:
        "David Sartin Jr., 40, of St. Petersburg, is charged in federal court with robbing a bank in Largo on Aug. 24 and another in St. Petersburg on Sept. 15 while wearing a prosthetic 'old man' mask with gray facial hair, a suit, a hat and dark-framed glasses. Investigators say he parked nearby, rode a bicycle up to the banks, told tellers not to include dye packs, and spray-painted his car's white roof black the day after the second robbery. He was on federal supervised release for five 2016 Texas bank robberies in which investigators say he used a similar mask, and searches of his home and storage unit turned up a second mask, a fake handgun and a handwritten journal that begins, 'God's Best friend is a Bank Robber!' He faces two counts of bank robbery, each carrying up to 20 years in prison.",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/convicted-serial-bank-robber-disguised-old-man-accused-pinellas-county-heists",
    },
    {
      id: "porsche-transport-dmv-lehigh-acres",
      date: "March 23, 2026",
      year: "2026",
      month: "March",
      day: "23",
      city: "Lehigh Acres",
      score: 73,
      rubric: { absurdity: 18, humor: 18, floridaFactor: 12, unexpectedness: 13, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Hired to Haul a Brand-New Porsche to Michigan Allegedly Drives It to the DMV Instead",
      description:
        "A Lehigh Acres man hired to transport a new Porsche is caught driving it to a DMV office, telling deputies it was smaller and more convenient while he renewed his license.",
      fullStory:
        "A customer hired a transport company to ship a 2026 Porsche and two Honda scooters to Michigan, then noticed the car's live tracking showed it moving around instead of sitting in a trailer, even though the company said the crew had been stopped by police. Lee County deputies traced the Porsche to a DMV office in Lehigh Acres, where they found Alfonso Estrada Avila driving it on March 23, 2026. He reportedly said he took the Porsche because it was 'smaller and more convenient' while he renewed his license. Detectives later found the trailer and both scooters intact, returned all three vehicles to the owner, and charged Estrada Avila with three counts of grand theft of a motor vehicle.",
      source: "The National Desk",
      sourceUrl:
        "https://katu.com/news/nation-world/porsche-crime-arrest-florida-man-accused-of-taking-porsche-he-was-hired-to-deliver-on-a-joyride-lee-county-sheriffs-office-two-honda-scooters-to-michigan-midwest",
    },
    {
      id: "stolen-inmate-uniform-hotel-trespass-brevard",
      date: "March 20, 2026",
      year: "2026",
      month: "March",
      day: "20",
      city: "Brevard County",
      score: 75,
      rubric: { absurdity: 17, humor: 19, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 4 },
      title: "Florida Man Arrested for Trespassing While Wearing a Jail Uniform He Stole After a Previous Stay",
      description:
        "A man who overstays his Brevard County hotel reservation is arrested while dressed in an inmate outfit he allegedly walked off with from another jail.",
      fullStory:
        "Brevard County deputies were called on March 20, 2026, after Farron Fullerton allegedly stayed at a hotel past his reservation and refused to leave, then resisted when deputies entered his room to arrest him for trespassing. He was wearing an inmate uniform from the Mitchell County Jail, and officials confirmed he had not escaped: he had allegedly stolen the outfit. 'I've heard of dress for success, but never dress for arrest!' Sheriff Wayne Ivey said. 'Who steals an inmate outfit?'",
      source: "CBS12",
      sourceUrl:
        "https://cbs12.com/news/florida/florida-man-crime-dress-for-arrest-deputies-arrest-trespass-suspect-wearing-stolen-jail-outfit-florida-man-brevard-county-sheriffs-office-funny-florida-mitchell-county-jail",
    },
    {
      id: "bmw-ebt-card-pompano-beach",
      date: "March 22, 2016",
      year: "2016",
      month: "March",
      day: "22",
      city: "Pompano Beach",
      score: 79,
      rubric: { absurdity: 20, humor: 19, floridaFactor: 13, unexpectedness: 13, headlineQuality: 9, sourceQuality: 5 },
      title: "Florida Man Tries to Buy a $60,000 BMW With an EBT Card, Comes Back the Next Night and Steals It",
      description:
        "After a Pompano Beach dealership turns down his EBT card, a man returns to steal the BMW plus keys to 60 other cars, then gets caught when it runs out of gas.",
      fullStory:
        "Nicholas Jackson, 36, tried to buy a $60,000 BMW from a Pompano Beach dealership using an EBT card and a credit card, and the dealership turned him away. Deputies said he came back the next night and took the BMW along with the keys to 60 other vehicles. The SUV ran out of gas in Martin County, where deputies found him with the car and the keys, reportedly without enough money to fill it back up. He was charged with grand theft auto.",
      source: "CBS News (AP)",
      sourceUrl:
        "https://www.cbsnews.com/amp/news/deputies-florida-man-steals-bmw-tried-to-buy-with-food-stamp-card",
    },
    {
      id: "walmart-mobility-scooter-dui-melbourne",
      date: "July 24, 2022",
      year: "2022",
      month: "July",
      day: "24",
      city: "Melbourne",
      score: 71,
      rubric: { absurdity: 17, humor: 18, floridaFactor: 14, unexpectedness: 11, headlineQuality: 8, sourceQuality: 3 },
      title: "Florida Man Charged With DUI for Driving a Walmart Mobility Scooter Into the Shelves While Sipping Vodka",
      description:
        "A Melbourne man rides a Walmart motorized scooter through the aisles, bumping shelves and displays while allegedly drinking vodka from a bottle in the basket.",
      fullStory:
        "Melbourne police were called to a Walmart about an 'intoxicated male on a motorized scooter,' and surveillance video reportedly showed Aaron Gregory, 39, riding one of the store's scooters through the aisles, hitting shelves and displays and nearly striking other shoppers. Police said he had been drinking vodka from a bottle hidden in a backpack in the scooter's basket, was swaying with glassy eyes, and would not answer questions or produce identification. He was charged with DUI, refusing a breath test, disorderly intoxication and violating an open container ordinance, and was held at the Brevard County Jail on a $3,000 bond.",
      source: "Sebastian Daily",
      sourceUrl:
        "https://sebastiandaily.com/crime/man-charged-with-dui-while-driving-walmart-scooter-in-melbourne-34886",
    },
    {
      id: "lady-lake-dui-worse-things-in-the-world",
      date: "January 6, 2024",
      year: "2024",
      month: "January",
      day: "6",
      city: "Lady Lake",
      score: 61,
      rubric: { absurdity: 13, humor: 15, floridaFactor: 13, unexpectedness: 9, headlineQuality: 7, sourceQuality: 4 },
      title: "Florida Woman Arrested for DUI Tells the Officer There Are 'Way Much Worse Things Going On in the World Than Me'",
      description:
        "A 74-year-old Lady Lake driver who clips a curb turning against a red light insists during her DUI stop that police should be handcuffing real criminals instead.",
      fullStory:
        "Ann Marie Civetti, 74, was pulled over in Lady Lake on the night of Jan. 6, 2024, after turning left against a red signal and hitting a curb. The officer reported a strong odor of alcohol and glassy, bloodshot eyes, and wrote that she kept saying 'there are way much worse things going on in the world than me right now' and that there were many other real criminals who needed to be handcuffed. During one sobriety exercise she counted to nine without actually taking the steps and announced she was done, and at the jail she breathed in and out instead of blowing until the breath machine ended the test. She was charged with DUI and released on a $1,000 bond.",
      source: "The National Desk",
      sourceUrl:
        "https://wjla.com/news/nation-world/arrested-ann-marie-civetti-dui-florida-driving-worse-things-world-police-officer-lady-lake-confused-field-sobriety-exercises-breath-sample",
    },
    {
      id: "windermere-dine-and-dash-fake-community-service",
      date: "December 7, 2026",
      year: "2026",
      month: "December",
      day: "7",
      city: "Windermere",
      score: 72,
      rubric: { absurdity: 18, humor: 17, floridaFactor: 12, unexpectedness: 12, headlineQuality: 8, sourceQuality: 5 },
      title: "Florida Woman on Probation for a $2,300 Dine-and-Dash Allegedly Fakes Her Community Service Paperwork, Gets Arrested Again",
      description:
        "A woman sentenced to 30 hours of community service for skipping out on a $2,300 restaurant bill allegedly hands a judge a made-up certificate instead.",
      fullStory:
        "Samira Teku, 55, was arrested in 2024 after deputies say she brought a party of 14 to Bella Tuscany Restaurant in Windermere, ran up more than $2,300 in charges, claimed she had left her wallet in another purse and never paid. She pleaded no contest to defrauding an innkeeper and was given probation, restitution and 30 hours of community service. At a probation violation hearing she told the judge the hours were done, and when he gave her 72 hours to prove it, she allegedly turned in a document claiming service at a Haines City youth center that had no record of her. She was arrested again on charges of perjury, forgery, making false official statements and fabricating evidence.",
      source: "Click Orlando (WKMG)",
      sourceUrl:
        "https://www.clickorlando.com/news/local/2026/12/08/florida-woman-faked-community-service-after-2300-dine-and-dash-deputies-say/",
    },
    {
      id: "pinellas-park-gta-vi-reenactment",
      date: "December 6, 2026",
      year: "2026",
      month: "December",
      day: "6",
      city: "Pinellas Park",
      score: 77,
      rubric: { absurdity: 20, humor: 18, floridaFactor: 15, unexpectedness: 12, headlineQuality: 9, sourceQuality: 3 },
      title: "Florida Man Arrested Breaking Into a Pickup Says He Wanted to Reenact GTA VI and Wasn't Sure He Had Stopped Playing",
      description:
        "A Pinellas Park man caught burglarizing a pickup truck tells police he was copying Grand Theft Auto VI and could not tell whether he was still in the game.",
      fullStory:
        "Felix Canizales, 29, was caught early on a Sunday breaking into a 2004 Chevy truck parked outside its owner's Pinellas Park home, and after a chase he was tased and taken into custody. At a St. Petersburg hospital, he allegedly told officers he had been 'robbing banks, stealing vehicles, and making money' in GTA VI and 'wanted to reenact the activities from the video game in real life.' Because he was intoxicated, the complaint says, he 'was unsure whether he was still playing the video game or experiencing real life,' and after his arrest he asked, 'Am I having a bad dream?' He was charged with burglary of an unoccupied conveyance, battery and resisting arrest, and was released on $16,000 bond.",
      source: "The Smoking Gun",
      sourceUrl:
        "https://www.thesmokinggun.com/documents/bizarre/gta-reenactment-bust-385290",
    },
    {
      id: "palm-coast-walmart-entire-cash-register",
      date: "December 10, 2023",
      year: "2023",
      month: "December",
      day: "10",
      city: "Palm Coast",
      score: 67,
      rubric: { absurdity: 17, humor: 15, floridaFactor: 12, unexpectedness: 11, headlineQuality: 8, sourceQuality: 4 },
      title: "Florida Man Runs Out of Walmart Carrying an Entire Cash Register, Gets Caught Wearing the Same Key West Shirt in a Social Media Photo",
      description:
        "A man walks out of a Palm Coast Walmart with a whole cash register and is later identified partly by a social media photo of him in the same red Key West shirt.",
      fullStory:
        "On Dec. 10, 2023, a man in a red shirt picked up an entire cash register at the Walmart on Cypress Point Parkway in Palm Coast, pushed past an employee who tried to stop him, and walked out with it. Flagler County investigators used facial recognition to identify him as John Michael Wakefield, 43, of Wellington, a convicted felon released in 2021, and found a social media photo of him in the same red 'Key West' shirt he wore during the theft. A month later Florida Highway Patrol arrested him at a Turnpike service plaza in Ocoee, where deputies found the shirt, methamphetamine, a ski mask and an airsoft pellet gun in his vehicle. He was charged with unarmed burglary of an occupied structure and grand theft, and Sheriff Rick Staly said Wakefield 'didn't learn from his previous time behind bars.'",
      source: "FOX 13 Tampa Bay",
      sourceUrl:
        "https://www.fox13news.com/news/florida-deputies-on-the-hunt-for-man-accused-of-making-off-with-entire-cash-register-from-walmart",
    },
    {
      id: "tampa-jet-ski-bui-bye",
      date: "December 2, 2026",
      year: "2026",
      month: "December",
      day: "2",
      city: "Tampa",
      score: 69,
      rubric: { absurdity: 16, humor: 18, floridaFactor: 16, unexpectedness: 9, headlineQuality: 6, sourceQuality: 4 },
      title: "Florida Man Asked His Name by a Wildlife Officer Says 'Oh, I Don't Know. Bye!' and Speeds Off on a Jet Ski, Then Comes Back and Falls Off It",
      description:
        "A jet skier stopped for suspected boating under the influence near the Courtney Campbell Causeway answers with 'Bye!' and flees, then returns 45 minutes later and falls off.",
      fullStory:
        "Around 7:45 p.m. on Dec. 2, an FWC officer spotted Ryan Matthew Carll, 43, of Tampa riding a jet ski without a life jacket more than half an hour after sunset near the Courtney Campbell Causeway and stopped him at the boat ramp dock. When the officer asked his name, body camera video shows Carll revving the engine, saying 'Oh, I don't know. Bye!' and speeding away as a Yeti cup and an open White Claw Surge Peach fell into the water. Officers found his truck and trailer in the parking lot and waited, and about 45 minutes later he came back, fell off the jet ski and struggled to stand as he walked to his truck. He was charged with boating under the influence, fleeing or attempting to elude in a boat, resisting a fish and wildlife officer, resisting an officer without violence and corruption by threat against a public servant.",
      source: "WFTV",
      sourceUrl:
        "https://www.wftv.com/news/trending/bye-florida-man-charged-with-boating-under-influence-after-fleeing-jet-ski/W76K5HKQERBGNDRLYXGBURFZXA/",
    },
  ];

// O(1) id -> array-index lookup, built once at module load instead of every
// story page/metadata/OG-image request doing its own O(n) linear scan over
// the whole archive to find one story by id.
export const storyIndexById: ReadonlyMap<string, number> = new Map(
  stories.map((story, index) => [story.id, index])
);

// Dev-time data integrity check — catches two easy mistakes when adding or
// editing stories by hand: a copy-pasted id, and a `score` that drifts from
// the literal sum of `rubric` (the type above documents that invariant, but
// nothing enforced it until now). Runs once per module load, dev only, so
// it never touches production performance.
if (process.env.NODE_ENV !== "production") {
  const seenIds = new Set<string>();

  for (const story of stories) {
    if (seenIds.has(story.id)) {
      console.warn(`[stories] duplicate story id: "${story.id}"`);
    }
    seenIds.add(story.id);

    const rubricSum =
      story.rubric.absurdity +
      story.rubric.humor +
      story.rubric.floridaFactor +
      story.rubric.unexpectedness +
      story.rubric.headlineQuality +
      story.rubric.sourceQuality;

    if (rubricSum !== story.score) {
      console.warn(
        `[stories] "${story.id}" score (${story.score}) does not match rubric sum (${rubricSum})`
      );
    }
  }
}

