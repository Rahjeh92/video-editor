/* Brand Z shared portfolio data, used by the /neon site. Edit content here once. */
(function(){
/* E-bike Explorers: every episode and Short I edited (views checked Nov 2026) */
const CLIENT = {name:"E-bike Explorers", handle:"@E-bikeExplorers-ajdj", url:"https://www.youtube.com/@E-bikeExplorers-ajdj",
  about:"Andy and Diane's e-bike travel channel. Since summer 2026 I edit their long episodes, Shorts and thumbnails: multicam iPhone, GoPro and Insta360 footage shaped into calm, story-driven travel films."};
const EBX_LONG = [
  {id:"twiKfhsgYgo", v:467, len:"22:29", place:"Utah · USA",          title:"Snow Canyon E-Bike Ride: Go Up then Down!"},
  {id:"fc3qU_wCyTM", v:357, len:"22:22", place:"Utah · USA",          title:"We Rode E-Bikes Into Zion Right After the Flood"},
  {id:"DSuwCPzlgRY", v:277, len:"42:47", place:"California · USA",    title:"Exploring Folsom by E-Bike: Lake Natoma & Historic Folsom"},
  {id:"o9lzDkk600c", v:215, len:"28:06", place:"Idaho · Montana",     title:"We Biked the Route of the Hiawatha: Tunnels, Trestles & Darkness"},
  {id:"vJwteI8sN0c", v:192, len:"22:15", place:"Utah · USA",          title:"Provo Canyon to Bridal Veil Falls, and a Night BYU Fans Won't Forget"},
  {id:"mfarfEzX9Ac", v:191, len:"32:14", place:"Oregon · USA",        title:"We Tested Bend, Oregon: E-Bikes, Golf & $1,000,000 Homes"},
  {id:"19t-n19qvrI", v:118, len:"35:45", place:"California · USA",    title:"Dream Ride in the Redwoods, But One Wrong Turn Cost Us 5 Hours"},
  {id:"63M3pkniA6I", v:97,  len:"19:58", place:"Budapest · Hungary",  title:"We Explored Budapest by E-Bike"},
  {id:"fxm25V5YWKQ", v:84,  len:"15:38", place:"Munich · Germany",    title:"We Let ChatGPT Plan Our Munich E-Bike Tour"}
];
const EBX_SHORTS = [
  {id:"yFxnR23pLck", v:23000, ep:"Route of the Hiawatha", title:"Is That a Train in the Tunnel?!"},
  {id:"Fr28636hie0", v:1770,  ep:"Munich",                title:"Germans Are Built Different"},
  {id:"f0pY1qrXu4A", v:1700,  ep:"Redwoods",              title:"Don't Make This Fern Canyon Mistake!"},
  {id:"3QF2DrBBMoM", v:1400,  ep:"Redwoods",              title:"The Best Road to E-Bike the Redwoods?"},
  {id:"IQMZY3PbXdA", v:1200,  ep:"Redwoods",              title:"Would You Pay $500K to Live in a Tsunami Zone?"},
  {id:"8cEXU8Hlb-s", v:1200,  ep:"Zion After the Flood",  title:"We've Never Seen the Virgin River This High"},
  {id:"HMJQ17dloiI", v:1100,  ep:"Provo Canyon",          title:"4 Seconds Left: BYU vs Notre Dame Final Play"},
  {id:"5q65kUVE7k4", v:1020,  ep:"Munich",                title:"It Could Happen to Any of Us"},
  {id:"yjszjzb6_GE", v:1000,  ep:"Route of the Hiawatha", title:"Riding Into the Coldest, Darkest Tunnel"},
  {id:"ggFSxtoabOA", v:918,   ep:"Zion After the Flood",  title:"Rolled Up to Zion's River and… Oh No"},
  {id:"1B19BQcNIUA", v:591,   ep:"Bend, Oregon",          title:"This Is Not AI! It's Crater Lake"},
  {id:"Dm9Pptm6wrg", v:489,   ep:"Budapest",              title:"Rubbing Budapest's Lucky Cop for Good Luck"},
  {id:"I12-KBsGP3c", v:459,   ep:"Zion After the Flood",  title:"How Flooded Were Zion's Narrows?"},
  {id:"n96CfgtNKqE", v:399,   ep:"Bend, Oregon",          title:"I Can't Believe Diane Rode This"},
  {id:"f7JK6cRkojM", v:347,   ep:"Route of the Hiawatha", title:"The Tunnel Changed Our Clocks?!"},
  {id:"ZUGDYrA8MlU", v:303,   ep:"Provo Canyon",          title:"E-Biking the Provo River Trail"},
  {id:"qfpTnyUGwYg", v:290,   ep:"Budapest",              title:"Which Is Taller in Budapest?"},
  {id:"rG3lJo9Qz0U", v:242,   ep:"Snow Canyon",           title:"Ranger Said It Was HUGE!"},
  {id:"z9sAoIoe2MI", v:223,   ep:"Zion After the Flood",  title:"Angels Landing From an E-Bike"},
  {id:"qA_7gy9Cy34", v:213,   ep:"Zion After the Flood",  title:"No Pedaling Required in Zion Canyon"},
  {id:"xGD0pewssQ8", v:200,   ep:"Munich",                title:"River Surfing in the Middle of Munich"},
  {id:"7Z24TXWs1YE", v:170,   ep:"Snow Canyon",           title:"Left or Right? To the Pioneer Names"},
  {id:"iJHlMVQTsCw", v:119,   ep:"Zion After the Flood",  title:"Diane vs. the Zion Shuttle"},
  {id:"d5TYxqvgyto", v:116,   ep:"Budapest",              title:"The Hidden Town Just Outside Budapest"},
  {id:"BzfD0WVCZ6Q", v:112,   ep:"Munich",                title:"Off the Post! Munich Edition"},
  {id:"fWqnAQ_KrPM", v:67,    ep:"Budapest",              title:"Where Every Road in Hungary Begins"},
  {id:"RYFnYYWbGQU", v:59,    ep:"Bend, Oregon",          title:"A $1M House in Bend… With No Yard?!"}
];
/* Main page: the four most-watched episodes and the eight most-watched Shorts */
const LONG = [
  {id:"twiKfhsgYgo", t:185, title:"Snow Canyon", place:"Utah · USA", len:"22 min",
   text:"Pioneer carvings, a famous film location and a surprise desert tortoise. A two-hour rough cut shaped into one story."},
  {id:"fc3qU_wCyTM", t:0, title:"Zion After the Flood", place:"Utah · USA", len:"22 min",
   text:"Riding into Zion right after a rare flood, from the swollen Virgin River to the Narrows. Real reactions kept, every cut covered with B-roll."},
  {id:"DSuwCPzlgRY", t:440, title:"Lake Natoma", place:"Folsom · California", len:"42 min",
   text:"Chaptered route with an animated map, dual-mic dialogue repair and a grade built chapter by chapter."},
  {id:"o9lzDkk600c", t:0, title:"Route of the Hiawatha", place:"Idaho · Montana", len:"28 min",
   text:"Tunnels, trestles and total darkness. GoPro and Insta360 footage matched into one ride, with a Short from it passing 23K views."}
];
const SHORTS = EBX_SHORTS.slice(0,8);
const AI = [
  {id:"1R7n6NZsQCbAVoAoPFmTueMFdm_tHhBTo", title:"The Last Goodbye", tags:"Story · Score · Grade", poster:"assets/images/last-goodbye.webp"},
  {id:"1UZm2RoN27rQhzETt0Uy9Wknk9bnlbAO3", title:"Cyberpunk Film", tags:"Action · Sound design · VFX", poster:"assets/images/cyberpunk.webp"},
  {id:"1ZTmPcK9IyfIDxFp98s3F_-TXfh8oDojt", title:"Samurai", tags:"Period drama · Atmosphere · Grade"},
  {id:"1HSPYo0Voinonj_-toxgsyHKpD6HgbrsR", title:"UNI eCard", tags:"Product · AI video · Concept", poster:"assets/images/uni-ecard.webp"}
];
/* Media files stream from Google Drive. Only lightweight local preview images are stored here. */
const SHOWREEL = {id:"1v2OB5_9U-lkft2P_VCnB2Ns1NYxLQBnZ", title:"Creative Portfolio", len:"FULL VIDEO"};
const PF_REEL  = {id:"", title:"Before / After", len:"0:45"};
const FOLDERS = {thumbs:"1VXTXd_wB9wzjmzsPAOYqzmNzWXnx6GhD", ads:"1oohWSDTnGlMBvFIqxC4q2j-dgrFRjdYZ"};
const THUMBNAILS = [
  {id:"1qLZM2QLta8oRh2VsZBaULZlDCko8jzsO",title:"Zion After the Flood",image:"assets/thumbs/zion-after-the-flood.webp"},
  {id:"1vTY9_3uqdWkQ9805amjAERT4pFwIBTYW",title:"Budapest",image:"assets/thumbs/budapest-which-is-taller.webp"},
  {id:"1nyffVQFTKPazxSVUcDS-Y1ThYbXRJ-VA",title:"Should We Buy a House Here?",image:"assets/thumbs/should-we-buy-a-house-here.webp"},
  {id:"19rtZwtojFrJAWyFL3OA5bc7Vh7m-MeNj",title:"Giant Flag · Part 2",image:"assets/thumbs/snow-canyon-giant-flag-part-2.webp"},
  {id:"1NHBeLm_VbaWGG1VBoGBjyLGfWUdGRVYR",title:"Giant Flag · A",image:"assets/thumbs/snow-canyon-giant-flag-v1.webp"},
  {id:"1JZSLw8Mx26mKM6ReRBwGm72EKxlwfPeP",title:"Giant Flag · B",image:"assets/thumbs/snow-canyon-giant-flag-v2.webp"},
  {id:"1gJP_ACoziSXOhU-OMMF-eqwY0bsZUZdP",title:"Escape Attempt",image:"assets/thumbs/escape-attempt.webp"},
  {id:"1zbBlXHETRbZasqQj2t5yod0plbfDnBp7",title:"First Boss",image:"assets/thumbs/first-boss.webp"},
  {id:"1brZ0L0m9HEr9g-b4MdKMEaYAfaLyOKeJ",title:"Giant Gate",image:"assets/thumbs/giant-gate.webp"},
  {id:"1D8jAsmVEkeTUw3epZAN5VShYfGD74M5G",title:"Horror Begins",image:"assets/thumbs/horror-begins.webp"},
  {id:"1Y_CQeaS9i9f_2Q9KpfNATWlS_sBCb1te",title:"Impossible Moment",image:"assets/thumbs/impossible-moment.webp"},
  {id:"1RockesWJpUpGFCex9xR4kZThSqCaX8kL",title:"Losing Hope",image:"assets/thumbs/losing-hope.webp"},
  {id:"1u7okqCOq4jAEEZI99ZfZkvROk3QEwMys",title:"Our Place",image:"assets/thumbs/our-place.webp"},
  {id:"1Js1x06I2fTFwhQylDzTIQbV4isCLHSsL",title:"Rat Trap",image:"assets/thumbs/rat-trap.webp"},
  {id:"1kdQNJuSUE5l4wX93scPtFmx3i9fHHpVP",title:"Undead City",image:"assets/thumbs/undead-city.webp"},
  {id:"1a-BxVMPSqdx6hTGneOSSD-edJtlzZnQw",title:"Unexpected Friendship",image:"assets/thumbs/unexpected-friendship.webp"}
];
const ADS = [
  {id:"1C5HZDi-V5_TXynClojTsjUKHzcGFyNiP",title:"SmashBurger",sub:"Reel Ad · Food",poster:"assets/ads/smashburger.webp"},
  {id:"1GX7XFYaW-tRvbwgN1NDLpmgqBBJa_pvV",title:"Story First",sub:"Reel Ad · Brand Z promo",poster:"assets/ads/storyfirst.webp"},
  {id:"1xykvxXPcxmunN-Kikr5F7fXhDngSfYsK",title:"KRYO Energy",sub:"Reel Ad · Beverage",poster:"assets/ads/kryo.webp"},
  {id:"1-GFI6WtUmVGULkVE5QjMmPOErl_WcvHC",title:"ORVO ONE",sub:"Reel Ad · Headphones",poster:"assets/ads/orvo-one.webp"},
  {id:"1DVqvFd4OFMnOp9WctrYshKrxF0aczjBZ",title:"VELLUNE",sub:"Reel Ad · Perfume",poster:"assets/ads/vellune.webp"},
  {id:"1tZbqoonnWOmGvdK4Kv8Z2pSrYE5HBAO7",title:"Meta Ad · 02",sub:"Paid Social · Commercial",poster:"assets/ads/meta-02.webp"},
  {id:"15GPibSxh9fcuxzbqD459LWl-vEXGieaP",title:"Meta Ad · 01",sub:"Paid Social · Commercial",poster:"assets/ads/meta-01.webp"},
  {id:"1nkyGVOk9a8-uGRQZ5Rd20RnwEKXefzjV",title:"Lawn Care · 01",sub:"Service Promotion",poster:"assets/ads/lawn-01.webp"},
  {id:"1JRVuZ44zhVKzlGFBxm4ZKVysZK0ae0H-",title:"Lawn Care · 02",sub:"Service Promotion",poster:"assets/ads/lawn-02.webp"},
  {id:"11ldyXHSg64oDO0lgJbB00uPSjUCZDF6k",title:"Meta Ad · 03",sub:"Paid Social · Instagram",poster:"assets/ads/lifestyle-02.webp"},
  {id:"1oXdJxRpx4e9ceaYP8DvR0LxVTbjsNN6C",title:"Reel · 01",sub:"Instagram Reel",poster:"assets/ads/lifestyle-01.webp"},
  {id:"1azFiM4IkxtzYhWWsHADZk0Rw_p_2sLE9",title:"Reel · 02",sub:"Instagram Reel",poster:"assets/ads/offer-01.webp"},
  {id:"16-g0cslfAKYJsGOpOzqTbab0UCMp1qgC",title:"Promotional Offer · 01",sub:"Retail & Hospitality",poster:"assets/ads/offer-02.webp"}
];
/* Optional: put image files in assets/thumbs and assets/ads and list them here
   (e.g. "assets/thumbs/snow-canyon.jpg"). Local galleries and public Drive links are both supported. */
const IMAGES = {thumbs:THUMBNAILS.map(v=>v.image), ads:ADS.map(v=>v.poster)};

/* =====================================================================
   CASE FILES · the story behind each project
   media kinds: yt (YouTube id, t = start), drive (Drive file id), folder (thumbs|ads), link (url), none
   ===================================================================== */
const CATS=[{k:"all",l:"All"},{k:"story",l:"Storytelling"},{k:"shorts",l:"Shorts & Reels"},{k:"auto",l:"Automotive"},{k:"ads",l:"Ads & Explainers"},{k:"ai",l:"AI Films"},{k:"design",l:"Design"}];
const CASES=[
 {key:"reel",cats:["story","ai","design"],title:"Creative Editing Showreel",line:"A cinematic look at my creative editing, transitions, sound design and motion work.",
  client:"Personal portfolio",format:"Creative portfolio video",tools:"DaVinci Resolve, Fusion, Fairlight",art:"neon",seed:4,
  media:[{kind:"drive",id:"1v2OB5_9U-lkft2P_VCnB2Ns1NYxLQBnZ",label:"Watch full portfolio on Drive"}],
  brief:"Present a focused overview of my visual storytelling and post-production style.",
  challenge:"Connect diverse visual styles with consistent pacing, rhythm and finishing.",
  did:["Selected cinematic moments from creative editing work","Built transitions, graphics and motion with an intentional visual rhythm","Balanced sound, color and pacing for a unified viewing experience"],
  result:"Watch the creative portfolio film through its original Google Drive link."},
 {key:"snow",cats:["story","shorts"],title:"Snow Canyon",line:"A two-hour rough cut shaped into one story, with a surprise tortoise as the payoff.",
  client:"E-bike Explorers",format:"16:9 long-form + 3 Shorts",tools:"Resolve Studio, Fairlight",art:"land",seed:0,media:[{kind:"yt",id:"twiKfhsgYgo",t:185,label:"Watch on YouTube"}],
  brief:"Turn an existing two-hour rough cut of an e-bike day in Snow Canyon State Park into a finished episode, plus vertical Shorts.",
  challenge:"Keep the search for pioneer carvings and a famous film location feeling natural, and let a desert tortoise encounter land as a real surprise rather than a staged moment.",
  did:["Worked on a duplicate of the client's timeline so the original stayed untouched","Rebuilt the story around the search, with the tortoise as the unplanned payoff","Calm, immersive pacing: complete conversations kept, cuts covered with B-roll","Color and audio finishing, then three vertical Shorts cut from the master"],
  result:"Delivered as a special episode alongside the regular monthly series."},
 {key:"natoma",cats:["story","shorts"],title:"Lake Natoma",line:"Four cameras, two voices on one file, and a house reveal at the end.",
  client:"E-bike Explorers",format:"16:9 long-form + 2 Shorts",tools:"Resolve Studio, Fairlight, Fusion",art:"land",seed:1,media:[{kind:"yt",id:"DSuwCPzlgRY",t:440,label:"Watch on YouTube"}],
  brief:"A 12.3-mile loop around Lake Natoma ending in Historic Folsom, finished with a visit to a house for sale.",
  challenge:"39 clips from GoPro, iPhone and two Insta360 cameras. Both speakers sat on separate channels of one GoPro file, and the opening audio was weak.",
  did:["Split the two mic channels so each speaker plays centered and clean","AI voice isolation and dialogue leveling, with extra lift on the weak opening","A hook built from the house reveal, then back to the start of the ride","Animated route map through six stops","Grade built chapter by chapter: calm greens on the trail, more contrast at the dam, the warmest look for the house"],
  result:"Episode and Shorts delivered with a fully labeled project: color-coded by speaker, chapter and camera."},
 {key:"bend",cats:["story","shorts"],title:"Bend, Oregon",line:"One question holds a long episode together. The Shorts match the master frame for frame.",
  client:"E-bike Explorers",format:"16:9 4K + vertical Shorts",tools:"Resolve Studio, scripting",art:"land",seed:2,media:[{kind:"yt",id:"mfarfEzX9Ac",t:190,label:"Watch on YouTube"}],
  brief:"Could they live in Bend? River trails, river sports, golf and the local housing market in one episode.",
  challenge:"Many topics need one clear thread, and every Short had to look and sound exactly like the approved master.",
  did:["Story built around a single question so each section answers part of it","Shorts assembled from the approved master timeline, with grades copied across","Vertical reframes inside platform safe zones, with hook, captions, subscribe button and a watch-the-full-video end card","4K H.265 exports checked file by file: duration, audio, black frames and loudness"],
  result:"A 4K episode plus Shorts that are consistent with it in color, sound and graphics."},
 {key:"fern",cats:["story"],title:"Fern Canyon",line:"A wrong turn added five hours. It became the story.",
  client:"E-bike Explorers",format:"16:9 · 34 min",tools:"Resolve Studio",art:"land",seed:3,media:[{kind:"yt",id:"19t-n19qvrI",t:8,label:"Watch on YouTube"}],
  brief:"A ride through Prairie Creek Redwoods: Fern Canyon, the Big Tree and Big Lagoon.",
  challenge:"A wrong turn stretched a short hike into five hours of footage.",
  did:["Used the detour as the story arc instead of cutting it out","Kept real reactions and complete thoughts, trimmed dead air and false starts","Forest B-roll covers the edits and gives the trail room to breathe","Different cameras balanced into one consistent look"],
  result:"A 34-minute episode that plays like a short adventure film."},
 {key:"snowreel",cats:["shorts","story"],title:"Snow Canyon · Instagram Reel",line:"The Snow Canyon episode recut as a vertical travel reel for Instagram.",
  client:"E-bike Explorers",format:"9:16 · Instagram Reel",tools:"DaVinci Resolve",art:"land",seed:4,
  media:[{kind:"drive",id:"1x0gDaldhuj0E1_kzvN1EwCAETEksRKeQ",label:"Watch the reel"}],
  brief:"Turn a long-form desert ride into a short vertical piece that works on its own in the Instagram feed.",
  challenge:"Widescreen action-camera footage had to read clearly on a phone screen without losing the scenery.",
  did:["Picked the strongest moments from the finished episode","Reframed 16:9 shots for 9:16 with a soft background fill","Cut to a fast, music-led rhythm for social viewing"],
  result:"A vertical reel that sends viewers back to the full episode."},
 {key:"folsomreel",cats:["shorts","story"],title:"Folsom · Instagram Reel",line:"The Lake Natoma ride condensed into a vertical reel for Instagram.",
  client:"E-bike Explorers",format:"9:16 · Instagram Reel",tools:"DaVinci Resolve",art:"land",seed:5,
  media:[{kind:"drive",id:"1KdtB6_I5NfBTxfQwo8diJnhwQIDXTZPh",label:"Watch the reel"}],
  brief:"Give the Folsom episode a short vertical version for Instagram.",
  challenge:"Keep the lake, the trail and the river views readable after reframing wide footage to a tall frame.",
  did:["Selected highlights from the approved episode","Reframed for 9:16 with a blurred background fill","Matched color and sound to the long-form master"],
  result:"A ready-to-post reel consistent with the full episode."},
 {key:"driftreel",cats:["auto","shorts"],title:"Car Drift · Short Edit",line:"A vertical drift-gaming montage built for fast-paced viewing and energetic cuts.",
  client:"Creative video-editing work",format:"9:16 · 1:00",tools:"DaVinci Resolve",art:"drift",seed:0,
  media:[{kind:"drive",id:"1RI0T4Tag8lcZ0Afy2-HYHqrnB7bOkrzT",label:"Watch full Car Drift edit"}],
  brief:"Present dramatic drift action in a fast-paced vertical video.",
  challenge:"Shape gameplay footage into a concise visual sequence that works on a phone screen.",
  did:["Selected visually dynamic racing shots for a vertical edit","Built a fast-moving sequence with a clear rhythm","Prepared the final piece for short-form viewing"],
  result:"Watch the full edit through the original Google Drive link."},
 {key:"driftfilm",cats:["auto"],title:"Drift Edit · YouTube",line:"A longer-form drift edit available in its original video format.",
  client:"Video editing project",format:"16:9 · long-form",tools:"Video editing, pacing, audio",art:"drift",seed:1,
  media:[{kind:"drive",id:"1bGGTWSMKUqaA2AbIWNkT3wS1TxsP83mg",label:"Watch full drift edit"}],
  brief:"Create a longer drift-focused video for a widescreen viewing experience.",
  challenge:"Maintain energy and clarity across a longer edit.",
  did:["Structured the footage for continuous viewing","Used editing rhythm to support the action","Delivered the full version as a standalone video"],
  result:"Watch the original completed edit via Google Drive."},
 {key:"explainer",cats:["ads","ai"],title:"Card Connect · Product Ad",line:"A playful game-show-style product video introducing a digital business card.",
  client:"Commercial video project",format:"16:9 · 0:52",tools:"Video editing, AI-supported visuals & audio",art:"show",seed:0,
  media:[{kind:"drive",id:"1HSPYo0Voinonj_-toxgsyHKpD6HgbrsR",label:"Watch full product video"}],
  brief:"Present a digital business-card product through a friendly game-show concept.",
  challenge:"Keep the central product message understandable amid multiple animated characters.",
  did:["Structured the product story around on-screen characters","Combined visual sequences, dialog and graphic elements","Prepared a complete widescreen edit"],
  result:"Watch the full product video through its original Google Drive link."},
 {key:"aifilms",cats:["ai"],title:"The Last Goodbye · AI Film",line:"An AI-assisted dramatic short film with cinematic storytelling and post-production.",
  client:"Personal creative film",format:"16:9 · short film",tools:"AI video, DaVinci Resolve",art:"neon",seed:1,
  media:[{kind:"drive",id:"1R7n6NZsQCbAVoAoPFmTueMFdm_tHhBTo",label:"Watch The Last Goodbye"}],
  brief:"Create an emotional short-film experience with AI-generated visuals and a coherent cinematic edit.",
  challenge:"Bring separate generated shots together into a consistent narrative.",
  did:["Developed sequences from AI-generated video","Edited the scenes for pacing and continuity","Finished the story with sound and color work"],
  result:"Watch the completed film using the original Google Drive link."},
 {key:"shadow",cats:["ai"],title:"Shadow Run · Cyberpunk Film",line:"A completed cyberpunk action film set in a neon-lit futuristic city: AI video edited as a cinematic sequence.",
  client:"Personal creative film",format:"16:9 · AI action film",tools:"AI video, editing, sound design",art:"neon",seed:2,
  media:[{kind:"drive",id:"1UZm2RoN27rQhzETt0Uy9Wknk9bnlbAO3",label:"Watch Shadow Run (Cyberpunk Film)"}],
  brief:"Create a fast-paced futuristic action film with a recognizable visual style and connected scenes.",
  challenge:"Keep the main character, setting and action coherent from one AI-generated shot to the next.",
  did:["Developed a distinctive purple-neon cyberpunk visual direction","Assembled action shots into a continuous cinematic edit","Used pacing and sound to make the sequence feel like a finished film"],
  result:"Full Cyberpunk Film available to watch on Google Drive."},
 {key:"samurai",cats:["ai"],title:"Samurai · AI Film",line:"A feudal-Japan AI short: a lone samurai walks through a burning fortress under a full moon.",
  client:"Personal creative film",format:"16:9 · AI short film",tools:"AI video, DaVinci Resolve, sound design",art:"neon",seed:3,
  media:[{kind:"drive",id:"1ZTmPcK9IyfIDxFp98s3F_-TXfh8oDojt",label:"Watch Samurai"}],
  brief:"Build a dark, atmospheric period piece from AI-generated shots, with a clear lead character and a cinematic mood.",
  challenge:"Keep the samurai, the armor and the burning-castle setting consistent from one generated shot to the next.",
  did:["Directed the shots around one recurring character and location","Cut for slow, heavy pacing that matches the mood","Unified fire, moonlight and smoke with a single color pass"],
  result:"Watch the complete film through its original Google Drive link."},
 {key:"koblenz",cats:["shorts","ai"],title:"Rhine & Moselle · AI Travel Reel",line:"A vertical AI travel reel about the place where the Rhine and the Moselle meet.",
  client:"Personal creative project",format:"9:16 · Instagram Reel",tools:"AI image & video tools, DaVinci Resolve",art:"neon",seed:6,
  media:[{kind:"drive",id:"17JWCc-H3UBu5eQy232kkJMSLeGtvuJ4M",label:"Watch the reel"}],
  brief:"Create a short, eye-catching reel that presents the Rhine and Moselle confluence in an illustrated travel-poster style.",
  challenge:"Keep AI-generated scenes consistent in style so the reel feels like one piece.",
  did:["Generated the visuals around one poster-like look","Edited the shots to music in a vertical format","Finished the color for a warm, unified feel"],
  result:"A vertical reel built for Instagram."},
 {key:"halloween",cats:["shorts"],title:"Halloween · Photo Reel",line:"A short seasonal reel for social media, built from photos and phone footage.",
  client:"Social media content",format:"9:16 · Instagram Reel",tools:"DaVinci Resolve",art:"neon",seed:7,
  media:[{kind:"drive",id:"1SfAApekzH5MHPYs2XLAtZkEFisL2NF2l",label:"Watch the reel"}],
  brief:"Turn a set of Halloween photos and clips into a quick, fun reel.",
  challenge:"Photos and phone clips of different quality had to feel like one continuous piece.",
  did:["Ordered the photos and clips into a simple story","Timed every cut and motion to the music","Matched color across the shots"],
  result:"A ready-to-post seasonal reel."},
 {key:"thumbs",cats:["design"],title:"Thumbnails",line:"Thumbnails built for click-through: one idea, readable at phone size.",
  client:"YouTube channels",format:"1280 × 720",tools:"Canva Pro, AI images",art:"thumbs",seed:0,media:[{kind:"folder",id:"thumbs",label:"Open the gallery"}],
  brief:"Thumbnails that earn the click without misleading the viewer.",
  challenge:"A thumbnail is read in under a second, mostly on a phone.",
  did:["One focal subject and one short phrase per design","High contrast and bold type that survives small sizes","Consistent channel style so returning viewers recognize it"],
  result:"A library of thumbnails across gaming, travel and business channels."},
 {key:"ads",cats:["ads","design"],title:"Ad Creatives",line:"Performance creatives for Meta and Google campaigns.",
  client:"Small businesses",format:"Feed, story and display sizes",tools:"Canva Pro, Meta Ads, Google Ads",art:"ads",seed:1,media:[{kind:"folder",id:"ads",label:"Open the gallery"}],
  brief:"Ad visuals that state the offer fast and fit every placement.",
  challenge:"Each campaign needs several sizes and variations without losing the message.",
  did:["Offer first, brand second, call to action last","Variants for feed, story and display placements","Built to be tested: one change per variation"],
  result:"Ready-to-run creative sets for paid social and search campaigns."},
];
const CASE_POSTERS = {reel:'assets/videos/zain-creative-showreel.webp',aifilms:'assets/images/last-goodbye.webp',shadow:'assets/images/cyberpunk.webp',thumbs:'assets/images/thumbnails-collection.webp',ads:'assets/images/ads-collection.webp',driftreel:'assets/images/car-drift.webp',driftfilm:'assets/images/drift-film-preview.webp',explainer:'assets/images/card-connect.webp'};

/* Covers generated with Higgsfield (Dec 2026) for videos that had none */
const GEN = {
  snowreel:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/5269114c-c911-4552-a730-6d5d496faeaf.webp",
  folsomreel:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/3c0847f0-308d-4dde-9a87-4254a86103b2.webp",
  halloween:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/ee89032b-649c-4527-b8da-a877c5ce04db.webp",
  koblenz:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/292d4327-2982-49b4-9827-a848af0f615b.webp",
  samurai:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/5b09cbf8-7ab5-40aa-9f4f-34906a36df21.webp",
  glass3d:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/30bd2d0c-6111-449b-8221-1d172b5e2393.webp",
  zainNeon:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/ba197fce-91fd-4c3e-a46a-c4d4dd5bbfa4.webp",
  zainNeonDesk:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/954d5004-f20b-4fe9-baa6-c3c8bdd025d6.webp",
  zainRooftop:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/92f1cff0-386d-4e59-8824-b8db879c6d16.webp",
  zainStudio:"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/623d1606-2dd8-462f-8a10-181068aecb54.webp"
};

Object.assign(CASE_POSTERS,{snowreel:GEN.snowreel,folsomreel:GEN.folsomreel,halloween:GEN.halloween,koblenz:GEN.koblenz,samurai:GEN.samurai});
const ai=AI.find(v=>v.title==="Samurai"); if(ai) ai.poster=GEN.samurai;

/* Dec 2026 · designed covers (Higgsfield) for every item that only had a raw frame */
const CV=id=>"https://d2ol7oe51mr4n9.cloudfront.net/user_3IrrSqynDVdxZ5qM3JVmcxtW6qX/"+id+".webp";
Object.assign(GEN,{
  showreel:CV("4bdef05c-d8b5-4f52-9109-d014952c0a8c"), hfLogo:CV("f7f014f9-4407-4c7c-b57f-79d614556ac2"),
  driftreel:CV("d599fea2-759f-4733-bdc6-3d242d68a07d"), driftfilm:CV("be0d0673-73a6-4b33-a069-dbc30febfba0"), lastgoodbye:CV("c292747b-c22b-428c-9f30-f2f62bcf04c1")
});
Object.assign(CASE_POSTERS,{reel:GEN.showreel,driftreel:GEN.driftreel,driftfilm:GEN.driftfilm,aifilms:GEN.lastgoodbye});
const lg=AI.find(v=>v.title==="The Last Goodbye"); if(lg) lg.poster=GEN.lastgoodbye;
const AD_COVERS={"Meta Ad · 01":"360f026e-43a3-472a-9090-138677e684e6","Meta Ad · 02":"182e87ea-6feb-4dcf-8f20-0643376cf93f","Lawn Care · 01":"6dace2c3-f6fe-41de-b5c2-eedfd7d33155","Lawn Care · 02":"9b8a6011-ff91-423d-ba4c-12bebe77c2bc","Reel · 01":"79fe05f7-326c-4ec1-a5b2-3dbd3863cb78","Meta Ad · 03":"ce3a1596-ccbc-49be-9dfa-e5e55dcec19d","Reel · 02":"116ec3ee-b4d3-400f-ba3e-4969a413ab12","Promotional Offer · 01":"7ecdd6af-18b7-4401-8ece-cdaeaea6b2f2"};
ADS.forEach(a=>{ if(AD_COVERS[a.title]) a.poster=CV(AD_COVERS[a.title]); });

/* Only the Shorts Zain chose to show, in his order, each with a designed cover */
EBX_SHORTS.push({id:"7OjoUEeIlt0",v:1068,ep:"Snow Canyon",title:"We Weren't Ready for This Giant Flag"},{id:"bhMKSVDuZoM",v:881,ep:"Munich",title:"Munich Pro Tip: The Free Bathroom Hack"});
const PICK=[["yFxnR23pLck","10fcf5f6-f584-4550-94c7-8424cc018265"],["f0pY1qrXu4A","334cc39f-af7d-41f5-91b3-eaf2683b3113"],["3QF2DrBBMoM","96450b65-5f48-46ed-a5f5-7aa70279038b"],["IQMZY3PbXdA","ac7d1ef2-ce8f-4768-9b5c-f8447dfd0088"],["HMJQ17dloiI","856f39f9-e171-4a86-b0dd-c4c3c1d38192"],["yjszjzb6_GE","c7bc663d-0167-43e6-b40b-0301c8fc1b8a"],["7OjoUEeIlt0","af0d0da4-aa7b-41c4-9003-7cf189d759a3"],["bhMKSVDuZoM","fa72cc16-aed8-4efc-b549-71c176a97c2f"],["1B19BQcNIUA","283d44a6-ab5e-4f1a-8b77-50340c33c0a6"]];
const picked=PICK.map(([id,c])=>Object.assign(EBX_SHORTS.find(s=>s.id===id),{cover:CV(c)}));
EBX_SHORTS.length=0; EBX_SHORTS.push(...picked); SHORTS.length=0; SHORTS.push(...picked);
/* paths in this file are relative to the repo root; fix them for pages in subfolders */
const ROOT=(document.currentScript&&document.currentScript.dataset.root)||"../";
const fix=p=>typeof p==="string"&&p.startsWith("assets/")?ROOT+p:p;
for(const k in CASE_POSTERS) CASE_POSTERS[k]=fix(CASE_POSTERS[k]);
[AI,THUMBNAILS,ADS].forEach(arr=>arr.forEach(o=>{ if(o.poster) o.poster=fix(o.poster); if(o.image) o.image=fix(o.image); }));
window.BZ={CLIENT,EBX_LONG,EBX_SHORTS,LONG,SHORTS,AI,SHOWREEL,PF_REEL,FOLDERS,THUMBNAILS,ADS,CATS,CASES,CASE_POSTERS,GEN,
  CONTACT:{mail:"rahjeh2020@gmail.com",linkedin:"https://www.linkedin.com/in/zain-rahjeh92"}};
})();
