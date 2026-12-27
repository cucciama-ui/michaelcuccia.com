const DRAFT = false;

const ROLES = [
  { id: "head-of-consulting", tone: "sage", short: "franchise locations supported by my team",
    org: "Fit Body Boot Camp HQ", title: "Head of Franchise Business Consulting", dates: "August 2026–Present",
    fig: "200+", figLabel: "franchise locations supported by a four-person team",
    facts: [
      "Promoted to department head while continuing to lead launches and advise franchise owners.",
      "Own the team’s hiring, training, reviews, and coaching, with direct responsibility for partner retention, renewals, and average unit volume (AUV).",
      "Set department priorities with the CEO and Chief Development Officer, and lead initiatives across operations, compliance, technology, client experience, and marketing.",
      "Secured executive approval and funding to put consultants on site during grand opening week.",
      "Found gaps in new-owner support and led three departments to redesign onboarding within one quarter, creating a 60-day launch training program.",
      "Designed the operating structure, service standards, and sales approach for an in-house paid media service for franchise partners."],
    story: [
      "Getting 200+ elite entrepreneurs on the same page, with the support they deserve, is no easy task. I build the processes and training that help our franchise partners and our brand thrive.",
      "We’re a small team that makes a big impact. Just four of us support 200+ locations. Each of us works with more than 30 owners, helping them grow their business and lead their own teams.",
      "I’m the conduit between executive leadership and the consultants who carry our decisions to the field. I develop and equip that team, and I stay close to our partners by:",
      ["Advising owners myself as a franchise business consultant","Speaking on stage at our annual World Conference","Leading monthly and quarterly brand-wide trainings","Building new processes, from client experience and financial forecasting to sales and marketing"]], audio: "" },

  { id: "service-based-selling", tone: "white", short: "locations using the sales process I created",
    org: "Fit Body Boot Camp HQ", title: "Franchise Business Consultant", dates: "August 2025–Present",
    fig: "150+", figLabel: "locations now use the sales process I created",
    facts: [
      "Advise 30+ franchise owners on sales, marketing, client retention, leadership, staffing, P&L, financial forecasting, and construction buildout.",
      "Created Service-Based Selling and continue to lead its training and implementation across the franchise."],
    story: [
      "Being a franchise business consultant gives me a superpower: I can speak for both the executives who lead the company and the owners who run our brand in each location.",
      "I hold 12+ one-on-one coaching sessions with franchise partners every week. Most department heads never get that view.",
      "It’s how Service-Based Selling happened. I found a simpler, more effective way to sell in a coaching environment, then spent 12 months building and optimizing it. Now it’s Fit Body’s core sales process, used at 150+ locations."], audio: "" },

  { id: "sales-optimization", tone: "sage",
    org: "Fit Body Boot Camp HQ", title: "Service-Based Selling", dates: "12-month build and optimization",
    fig: "Under $150", figLabel: "to acquire a client, down from approximately $311",
    facts: [
      "Built the relationships with the franchise partners and their locations.",
      "Developed each asset and trained the teams to use it.",
      "Ran the marketing, analyzed the data, and made the pivots.",
      "Used AI and our CRM software to build the full process: lead collection, automated workflows, AI bot communication, confirmations, trial tracking, operations, and converting the sale.",
      "Launched it franchise-wide at the August 2026 World Conference.",
      "Used our learning management software to build the course that teaches it. More than 400 people have completed it, and I update it regularly."],
    story: [
      "Service-Based Selling was a 12-month build and optimization, and I ran it from end to end. We recruited 15+ locations from around our network and poured more than $80,000 into it.",
      "We split tested everything, across the full cycle of the sale, from lead collection to conversion. We followed the data, turning the dials up or down as we went.",
      "The results:",
      ["Cost per lead dropped to under $13","Show rate rose 15 percentage points","Conversion rate rose 15 percentage points","Cost to acquire a client fell from approximately $311 to under $150"]], audio: "" },

  { id: "director-of-launch", tone: "moss", short: "new locations launched in three years",
    org: "Fit Body Boot Camp HQ", title: "Director of Launch", dates: "December 2023–Present",
    fig: "40+", figLabel: "location launches in three years",
    facts: [
      "Oversee sales, marketing, and training from presale through handoff to ongoing operations.",
      "Build the processes, assets, and courses behind the 60-day program, including a five-week client experience roadmap for coaches.",
      "Created the playbook for the teams we send to openings, and lead their rollout.",
      "Turn partner feedback, customer service surveys, and performance data from each launch into standardized playbooks and training."],
    story: [
      "A launch is arguably the most important part of any business, especially in fitness, where reputation is everything. After a weak start, it’s very difficult to claw your way back.",
      "I’ve led the changes to our launch program, and the data speaks for itself: average trial memberships per launch went from 100 to 150+, and trial-to-member conversion rose 15 percentage points.",
      "Today every new location gets 60 days of training in client experience, sales and marketing, financial forecasting, and leadership. We reach our partners sooner, teach them more, and help them open ready."], audio: "" },

  { id: "world-conference", tone: "white",
    org: "Fit Body Boot Camp HQ", title: "World Conference Keynote Speaker", dates: "Selected annually",
    fig: "450+", figLabel: "attendees from across the franchise network",
    facts: [
      "Selected annually to speak on business operations, new processes, and strategic development.",
      "Launched Service-Based Selling franchise-wide at the August 2026 conference."],
    story: [
      "Once a year, our whole franchise network is in one room. I’m there to give 450+ people something they can take home and use.",
      "That stage lets me reach franchise partners I don’t speak with regularly. I share what’s working for the owners I coach and what our consulting team is doing, so we can roll it out brand-wide."], audio: "" },

  { id: "haven", tone: "ink", short: "operating licenses I helped secure",
    org: "Haven", title: "Director of Vendor and Public Relations", dates: "September 2020–December 2023",
    fig: "10+", figLabel: "operating licenses I helped secure, with 15–20 applicants for each competitive opportunity",
    note: "State-licensed, multi-site retail, manufacturing, and distribution company in Long Beach, CA",
    facts: [
      "Reported directly to the founder and CEO, and led government relations with California regulators and municipal officials.",
      "Represented Haven at dozens of city council sessions and worked with officials on zoning, licensing, and compliance.",
      "Led fundraising and philanthropy, raising and donating more than $80,000 over three years to charities in the cities where Haven operated.",
      "Haven passed all scheduled and unannounced regulatory audits with zero violations."],
    story: [
      "A city doesn’t give an operating license to a company it doesn’t trust. When 15–20 applicants want the same opportunity, the relationship matters as much as the paperwork.",
      "I worked on both. I contributed to every application, wrote sections, managed other writers, and presented in the interviews. I helped secure 10+ licenses as the company grew to 17."], audio: "" },

  { id: "haven-vendors", tone: "white", short: "product margin across 25+ vendors",
    org: "Haven", title: "Vendor Partnerships and Margin", dates: "September 2020–December 2023",
    fig: "60%+", figLabel: "product margin, supported by 25+ active vendors including leading industry brands",
    note: "Part of my role as Director of Vendor and Public Relations",
    facts: [
      "Negotiated contracts with leading industry brands, in deals worth millions of dollars a year.",
      "Created a rebate program that rewarded performance across 25+ active vendors."],
    story: [
      "The best vendor deals make both sides stronger.",
      "We were negotiating in one of the most heavily regulated and heavily taxed industries in the country, where many of the taxes hit revenue, not profit. There, how you structure a deal matters as much as the price.",
      "So I got creative. I built a program that turned vendor rebates into marketing revenue for our marketing company and rewarded the brands that performed. Our vendors had a reason to keep investing in us, and it all contributed to a product margin of more than 60%."], audio: "" },

  { id: "two-maids", tone: "sage", short: "clients in a business I helped open",
    org: "Two Maids & A Mop", title: "Partner and Operations Manager", dates: "March 2018–March 2020",
    fig: "0 to 520+", figLabel: "clients, through digital and local marketing",
    note: "Anaheim, CA",
    facts: [
      "Secured business licenses and built staffing, scheduling, and customer service operations.",
      "Recruited, trained, and managed 20+ employees."],
    story: [
      "I found the franchise opportunity, started the acquisition, and opened the doors as an equity partner. We had zero clients. I built the operation from there, and we grew to more than 520.",
      "Today, when I sit down with a franchise owner, I’m not guessing at what they’re going through. I’ve been in that seat."], audio: "" },

  { id: "enterprise-car-sales", tone: "white",
    org: "Enterprise Holdings", title: "Sales Consultant, Enterprise Car Sales", dates: "February 2017–March 2018",
    fig: "100+", figLabel: "sales calls a day",
    note: "Orange County, CA",
    facts: [
      "Guided each customer from the first call through the final sale."],
    story: [
      "A hundred calls a day teaches you to listen quickly, find out what someone really needs, and treat the last call like the first.",
      "It’s where I learned that selling is mostly about earning trust, and I still build on that today."], audio: "" },

  { id: "enterprise-branch-manager", tone: "earth",
    org: "Enterprise Holdings", title: "Assistant Branch Manager", dates: "November 2015–February 2017",
    fig: "$1M+", figLabel: "monthly revenue at the John Wayne Airport branch",
    note: "Orange County, CA",
    facts: [
      "Managed sales operations and coached a team of 12+ employees.",
      "Earned three promotions in under four years at Enterprise, moving to higher-volume branches based on sales and customer service performance."],
    story: [
      "An airport branch moves fast, and customers expect to be on the road in minutes. I learned to lead from the counter, not the back office: stay calm, set the pace, and help people perform when the line is long.",
      "After one busy day, a team member I was responsible for leading gave me a compliment that has always stuck with me:",
      { quote: "Mike is so cool under pressure. The building could be burning around him, and you would have no clue when you looked him in the eyes." }], audio: "" },

  { id: "enterprise-trainee", tone: "sage",
    org: "Enterprise Holdings", title: "Management Trainee", dates: "October 2014–November 2015",
    fig: "12 of 12", figLabel: "months with Enterprise’s “Elite” sales designation",
    note: "Orange County, CA",
    facts: [
      "Ranked first in the assigned sales area."],
    story: [
      "This was my first job out of Arizona State, and I wanted to win from day one.",
      "One good month can be luck. Twelve in a row comes from doing the basics well every day, and I’ve carried that into every role since."], audio: "" }
];

