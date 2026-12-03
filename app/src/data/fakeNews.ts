// Transcribed from "Really (Fake) News - Batch I.md".

export interface FakeNews {
  id: string
  title: string
  year: string
  /** What counts as a valid "specific detail" for the All-In bet. */
  details: string
  headline: string
  report: string
  slang: string
}

export const FAKE_NEWS: FakeNews[] = [
  {
    id: 'RFN-1',
    title: 'Breaking Bad (TV show)',
    year: '2008–2013',
    details: 'e.g. Walter White, Jesse Pinkman, creator Vince Gilligan, star Bryan Cranston, AMC',
    headline: 'Local Educator Implicated in Major Underground Chemical Ring',
    report:
      "Authorities are investigating sensational claims that a suburban chemistry teacher, facing dire personal circumstances, allegedly leveraged his expertise to become a key player in a high-stakes, illicit substance manufacturing operation. Sources suggest the unassuming family man underwent a dramatic transformation, navigating a dangerous criminal underworld to secure his family's financial future, raising profound ethical questions about desperation and morality. Investigators remain tight-lipped about the specific nature of the substances involved or the extent of the network.",
    slang:
      "Talk about a square turnin' hepcat! This brainiac, see, some kinda prof, was flat broke – on the uppers, ya dig? So, he gets this nutty notion, cooks up some zany concoction in his beat-up jalopy. Starts makin' serious bread, dough, moolah! But, wouldn't ya know it, he gets tangled with some real tough cookies, hard-boiled mugs, see? Goes from bein' a drip to the bee's knees of the shady business, but it's all gone topsy-turvy! What a gasser! It's the cat's pajamas of bad ideas, dollface.",
  },
  {
    id: 'RFN-2',
    title: 'Super Mario Sunshine (video game)',
    year: '2002',
    details: 'e.g. Nintendo GameCube, Delfino Plaza / Isle Delfino, F.L.U.D.D., Shadow Mario, Bowser Jr.',
    headline: 'Resort Paradise Plagued by Mysterious Pollution; Unlikely Hero Blamed',
    report:
      'Trouble in paradise! The idyllic Delfino Plaza resort community is reeling from widespread environmental vandalism, with bizarre graffiti and toxic sludge appearing overnight. In a strange twist, eyewitnesses report seeing a figure resembling a visiting, cheerful tradesman near the scenes. This individual, now equipped with a unique high-pressure water-spraying device, vehemently denies the accusations and has taken it upon himself to clean up the island, tackling bizarre creatures seemingly born from the pollution while seeking the real culprit. Tourism officials are baffled.',
    slang:
      "Get a load of this, fellas! This happy-go-lucky Joe, a real go-getter plumber type, lands in sunnyville for some R&R, right? But jeepers creepers! Some lousy bum goes and paints the whole swell town gooey! And who gets fingered? Our pal! It's the berries! So now, this lug's gotta spritz the whole joint clean with some kinda wacky water pistol he found. He's hoppin' and boppin', givin' weirdo goo-monsters the old heave-ho, tryin' to clear his name. Ain't that just Jake? Totally far out, man!",
  },
  {
    id: 'RFN-3',
    title: 'The Hound of the Baskervilles (novel)',
    year: '1902',
    details: 'e.g. author Arthur Conan Doyle, Sherlock Holmes, Dr Watson, Baskerville Hall, Dartmoor',
    headline: 'Ancient Family Curse or Elaborate Hoax? Consulting Detective Investigates Moorland Terror',
    report:
      "Fear grips the desolate moorlands surrounding the historic Baskerville Hall following the mysterious death of the estate's heir and reports of a spectral, gigantic canine predator. Locals whisper of an ancient family curse, but a renowned consulting detective, known for his sharp intellect and logical approach, has been summoned from the city to investigate. Sceptical of supernatural explanations, he delves into the family's troubled history and the eerie local legends, seeking a rational explanation amidst the fog and fear that shrouds the remote community.",
    slang:
      "Hold onto yer hats, cats and kittens! Down in the sticks, on some creepy old moor, there's a big ol' spooky doggo spookin' the blue bloods somethin' fierce! The swells at the big house are shakin' in their boots, thinkin' some kinda ghost pooch from way back is gonna get 'em! Bananas! So, they call in this super-smart cookie, a real Sherlock type, ya know? This flatfoot ain't buyin' the haunted hound hooey. He's sniffin' around, lookin' for the real skinny, thinkin' some rascal's pullin' a fast one. It's a real whodunit, strictly duck soup for this gumshoe, or is it? Heavy, man!",
  },
  {
    id: 'RFN-4',
    title: 'Stranger Things (TV show)',
    year: '2016–present',
    details: 'e.g. Netflix, Eleven, Hawkins (Indiana), the Upside Down, the Duffer Brothers',
    headline: 'Small Town Plagued by Unexplained Disappearances and Power Anomalies; Secretive Lab Under Scrutiny',
    report:
      "Residents of Hawkins, Indiana, are demanding answers following a series of baffling events, including inexplicable power surges, strange atmospheric disturbances, and the sudden vanishing of a local boy. Unconfirmed reports mention sightings of bizarre creatures and a mysterious, near-nonverbal girl with unusual abilities found wandering near a restricted government research facility on the town's outskirts. Officials offer mundane explanations, but concerned citizens suspect a connection between the lab's activities and the escalating strangeness gripping their community.",
    slang:
      "Dig this, Daddy-O! In this sleepy little burg, things got totally wack! One minute it's all Leave It To Beaver, the next – pow! – lights are goin' haywire, kids are vanishin' like smoke, and there's this weird chickadee who showed up outta nowhere, real clammed up but maybe she's got the skinny? The local kids, a groovy buncha pals on bikes, are hip to somethin' spooky goin' down near some hush-hush government joint. It's like, outta sight creepy, man! Real monster mash vibes!",
  },
  {
    id: 'RFN-5',
    title: 'Death Note (manga / anime)',
    year: '2003 (manga), 2006 (anime)',
    details: "e.g. Light Yagami, L, Ryuk, Kira, creators Tsugumi Ohba & Takeshi Obata",
    headline: "Global Phenomenon Dubbed 'Kira': Vigilante or Mass Murderer? Authorities Hunt Elusive Figure Behind Unexplained Deaths",
    report:
      "International law enforcement agencies are scrambling to identify an enigmatic figure known only as 'Kira,' believed responsible for a worldwide wave of sudden, inexplicable deaths targeting convicted criminals. While some hail Kira as a righteous vigilante, others condemn the actions as mass murder, sparking global debate. A brilliant, eccentric detective, operating under the pseudonym 'L,' has been tasked with unmasking Kira, leading to a high-stakes intellectual battle shrouded in secrecy as the mysterious deaths continue unabated. Speculation centres on a potentially supernatural method being employed.",
    slang:
      "Get this, squares! There's some kinda mystery cat out there, see, who's makin' bad guys kick the bucket just by thinkin' about 'em – or maybe writin' somethin' down? Who knows! It's wild! The fuzz is goin' ape, tryin' to nail this character they call 'Kira'. Some folks think he's the bee's knees, cleaning up the streets, ya dig? Others say he's just a nogoodnik with a screw loose. Then there's this other brainiac, some oddball detective dude, playin' cat and mouse, tryin' to put the kibosh on Kira. Heavy stuff, man! Totally flips yer lid!",
  },
  {
    id: 'RFN-6',
    title: 'The Goonies (film)',
    year: '1985',
    details: 'e.g. director Richard Donner, Mikey, Chunk, Sloth, One-Eyed Willy, Astoria (Oregon)',
    headline: 'Local Children Missing After Discovering Alleged Treasure Map; Link to Foreclosure Crisis?',
    report:
      "Authorities in Astoria, Oregon, are searching for a group of local children who disappeared earlier today. Their frantic parents report the kids discovered an old map in an attic, purportedly leading to pirate treasure hidden somewhere along the coast. It's believed the children embarked on a dangerous quest, possibly motivated by a desire to prevent their homes from being foreclosed upon for a new development project. Concerns are high due to treacherous coastal terrain and rumours of booby traps associated with the local legend.",
    slang:
      "Hold the phone! A buncha spunky kids from the wrong side of the tracks, about to get the boot from their pads, stumble onto this old map – says there's pirate loot buried nearby! Can you dig it? So, this ragtag crew, total goofballs but brave as lions, decides to hunt for the doubloons themselves! They gotta dodge booby traps, duck some nasty crooks, and crawl through creepy caves. It's a real humdinger of an adventure, all to save their neighborhood! What a bunch of cool cats! Crazy, man!",
  },
  {
    id: 'RFN-7',
    title: 'The Amazing World of Gumball (TV show)',
    year: '2011–present',
    details: 'e.g. Cartoon Network, Gumball Watterson, Darwin, Elmore, creator Ben Bocquelet',
    headline: 'Suburban Town of Elmore Reports Increasingly Surreal Daily Phenomena; Experts Baffled',
    report:
      "The town of Elmore continues to confound observers with its uniquely eclectic population – featuring talking animals, sentient objects, and beings of varying animation styles living side-by-side. Routine incidents frequently escalate into bizarre, logic-defying chaos, often instigated by the antics of a particular blue cat and his walking goldfish companion. While residents seem largely unfazed, treating explosions, sudden musical numbers, and fourth-wall breaks as commonplace, sociologists and physicists remain utterly perplexed by the town's defiance of conventional reality.",
    slang:
      "Man, this town called Elmore is the absolute kookiest! You got talking clouds, dinosaurs goin' to school, a cat mom, a rabbit dad... the whole shebang is screwy! And smack dab in the middle is this blue feline hepcat and his fish pal who walks – walks! – always cookin' up some harebrained scheme that goes kablooey! One minute they're tryin' to microwave a burrito, the next the whole town's singin' opera or turnin' into sock puppets! It's a real circus, a total gas, makes no sense but it's the coolest! Absolutely nutty, pops!",
  },
]
