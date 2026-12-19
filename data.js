// Illustrative editorial dataset. Replace this array with an API response of the same shape.
const articles = [
  {
    id: "cities-water", category: "Top Stories", title: "The cities redesigning their streets for a hotter world",
    summary: "From shaded corridors to cool pavements, cities are rethinking public space as summer heat reshapes daily life.",
    image: "photo-1449824913935-59a10b8d2000", source: "Reuters", url: "https://www.reuters.com/",
    minutesAgo: 12, readTime: 6, trending: true,
    bullets: ["Urban planners are expanding tree cover along busy routes.", "Cooler surfaces can reduce heat in exposed public spaces.", "Funding and long-term maintenance remain key challenges."],
    body: ["Cities are experimenting with a new approach to the familiar street. Planners are adding shade, widening pedestrian routes and testing lighter surfaces to make neighborhoods more comfortable during extreme heat.", "The changes are especially important in areas where residents have limited access to parks. Local teams are mapping temperatures block by block to identify the places where improvements could have the greatest impact.", "The work requires sustained investment. Trees need water and care, while new materials must be tested against traffic and local weather. The emerging lesson is that heat planning works best when it becomes part of everyday infrastructure decisions."]
  },
  {
    id: "rail-network", category: "World", title: "Europe’s night trains find a new generation of travelers",
    summary: "A renewed interest in overnight rail is bringing cross-border routes back into the spotlight.",
    image: "photo-1474487548417-781cb71495f3", source: "BBC", url: "https://www.bbc.com/news",
    minutesAgo: 28, readTime: 4, trending: true,
    bullets: ["Overnight routes connect major European cities.", "Travelers value the convenience of arriving downtown.", "Operators face high equipment and access costs."],
    body: ["Overnight rail is drawing attention as travelers look for alternatives to short flights. A growing range of services offers passengers the chance to sleep through part of their journey.", "Cross-border operations remain complicated. Operators must coordinate schedules, rolling stock and ticketing across several national systems. Reliable connections will be central to the sector’s future."]
  },
  {
    id: "markets", category: "Business", title: "Global markets weigh a quieter week for inflation data",
    summary: "Investors are watching consumer prices and central bank commentary for clues about the economic outlook.",
    image: "photo-1611974789855-9c2a0a7236a3", source: "Financial Times", url: "https://www.ft.com/",
    minutesAgo: 45, readTime: 5, trending: true,
    bullets: ["Markets are watching upcoming price reports.", "Central bank signals remain important for borrowing costs.", "Energy prices can complicate the inflation picture."],
    body: ["Financial markets are looking ahead to the next round of economic releases. Investors are weighing how shifts in consumer prices could affect expectations for interest rates.", "Analysts are also watching energy costs and household spending. Together, these indicators can offer a broader view of demand than a single headline figure."]
  },
  {
    id: "chip-design", category: "Tech", title: "The chip designers building a more efficient AI future",
    summary: "A new generation of processors aims to bring advanced computing to smaller devices.",
    image: "photo-1518770660439-4636190af475", source: "The Verge", url: "https://www.theverge.com/",
    minutesAgo: 64, readTime: 7, trending: true,
    bullets: ["Specialized chips can handle focused workloads efficiently.", "On-device processing can reduce reliance on cloud services.", "Power and heat remain important design constraints."],
    body: ["Chip designers are taking a closer look at the energy cost of artificial intelligence. Specialized processors can perform certain tasks using less power, making them attractive for portable devices.", "The challenge is balancing speed, memory and flexibility. Designers must decide which operations belong in hardware and which should remain in software."]
  },
  {
    id: "ocean-research", category: "World", title: "Ocean researchers map the changing life beneath the surface",
    summary: "New monitoring projects are helping scientists understand how marine ecosystems respond to warming waters.",
    image: "photo-1518837695005-2083093ee35b", source: "AP News", url: "https://apnews.com/",
    minutesAgo: 90, readTime: 5,
    bullets: ["Sensors collect temperature data across ocean depths.", "Researchers track shifts in marine species.", "Long-term observations help guide conservation."],
    body: ["Marine researchers are combining satellite observations with measurements collected below the surface. The resulting maps reveal changes in temperature and the distribution of marine life.", "Consistent measurements over many years help scientists distinguish seasonal variation from longer-term change."]
  },
  {
    id: "solar-grid", category: "Business", title: "Solar investment shifts toward stronger power grids",
    summary: "Energy companies are spending on transmission and storage to connect more renewable generation.",
    image: "photo-1508514177221-188b1cf16e9d", source: "Reuters", url: "https://www.reuters.com/",
    minutesAgo: 130, readTime: 4,
    bullets: ["Transmission connects renewable power to demand centers.", "Storage helps manage changes in solar generation.", "Permitting can slow infrastructure projects."],
    body: ["The expansion of solar power is putting greater emphasis on the networks that carry electricity. New transmission lines and storage facilities can help match generation with demand.", "Developers must navigate planning processes and work with communities along proposed routes."]
  },
  {
    id: "digital-archives", category: "Tech", title: "Inside the effort to make digital archives more accessible",
    summary: "Libraries are improving search and preservation tools for collections that live online.",
    image: "photo-1507842217343-583bb7270b66", source: "The Guardian", url: "https://www.theguardian.com/",
    minutesAgo: 180, readTime: 6,
    bullets: ["Libraries are digitizing fragile collections.", "Better metadata makes documents easier to find.", "Preservation requires ongoing format migration."],
    body: ["Libraries are expanding digital collections while building tools that make them easier to navigate. Descriptive records can connect materials that were previously difficult to discover.", "Digital preservation also requires regular checks and updates as file formats and storage systems change."]
  },
  {
    id: "sports-data", category: "Sports", title: "How data is changing the way teams prepare for match day",
    summary: "Coaches are pairing performance metrics with traditional scouting to sharpen their decisions.",
    image: "photo-1461896836934-ffe607ba8211", source: "BBC", url: "https://www.bbc.com/sport",
    minutesAgo: 220, readTime: 4,
    bullets: ["Tracking data helps identify patterns in movement.", "Coaches combine statistics with video review.", "Context remains vital when interpreting performance."],
    body: ["Sports teams increasingly use tracking information to understand how players move. Analysts review patterns in speed, positioning and workload alongside match footage.", "Coaches still need to interpret the numbers in context, including tactics, conditions and the role of each player."]
  },
  {
    id: "local-parks", category: "Local", title: "Neighborhood parks become hubs for community programs",
    summary: "Local organizers are bringing workshops, sports and shared meals into public green spaces.",
    image: "photo-1500530855697-b586d89ba3ee", source: "City Desk", url: "https://www.theguardian.com/uk",
    minutesAgo: 260, readTime: 3,
    bullets: ["Parks are hosting free community activities.", "Volunteers help coordinate local programs.", "Accessible facilities support broader participation."],
    body: ["Neighborhood groups are using public parks as meeting places for classes and events. The programs bring together residents who may otherwise have few opportunities to meet.", "Organizers say reliable facilities and volunteer support are essential to keeping activities affordable and welcoming."]
  },
  {
    id: "rail-cities", category: "World", title: " Port cities rethink the future of their waterfronts",
    summary: "Urban projects are balancing working harbors with public access and flood protection.",
    image: "photo-1494526585095-c41746248156", source: "AP News", url: "https://apnews.com/",
    minutesAgo: 320, readTime: 5,
    bullets: ["Waterfront plans include flood resilience measures.", "Public paths can connect previously separated districts.", "Harbor operations remain central to local economies."],
    body: ["Port cities are examining how waterfront land can serve both industry and the public. Plans often include new paths, green space and measures to manage flooding.", "Balancing these goals requires coordination between port operators, residents and city officials."]
  },
  {
    id: "small-business", category: "Business", title: "Independent shops turn to shared logistics to cut costs",
    summary: "Retailers are exploring pooled deliveries and storage to manage overhead.",
    image: "photo-1441986300917-64674bd600d8", source: "Financial Times", url: "https://www.ft.com/",
    minutesAgo: 380, readTime: 4,
    bullets: ["Shared deliveries can reduce duplicate trips.", "Pooled storage helps smaller retailers manage inventory.", "Coordination is essential for reliable service."],
    body: ["Independent retailers are experimenting with shared delivery routes and storage. By combining orders, shops can reduce the number of separate journeys needed to move goods.", "The arrangements depend on clear schedules and reliable communication between participating businesses."]
  },
  {
    id: "community-running", category: "Sports", title: "Community running clubs find a place in the city",
    summary: "Weekly group runs are creating new opportunities for accessible outdoor exercise.",
    image: "photo-1552674605-db6ffd4facb5", source: "The Guardian", url: "https://www.theguardian.com/sport",
    minutesAgo: 440, readTime: 3,
    bullets: ["Clubs welcome runners at different abilities.", "Public routes make regular gatherings accessible.", "Organizers emphasize safety and social connection."],
    body: ["Weekly running groups are bringing people together on familiar public routes. Many offer several pace groups so that beginners can participate alongside experienced runners.", "Organizers coordinate meeting points and emphasize safe routes to keep the sessions welcoming."]
  }
];
