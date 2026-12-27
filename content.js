const DRAFT = false;

const ROLES = [
  { id: "head-of-consulting", tone: "sage", short: "franchise locations supported by my team",
    org: "Fit Body Boot Camp HQ", title: "Head of Franchise Business Consulting", dates: "August 2026–Present",
    fig: "200+", figLabel: "franchise locations supported by a four-person team",
    facts: [
      "Promoted to department head while continuing to lead launches and advise franchise owners.",
      "Lead a four-person team supporting 200+ franchise locations. Own hiring, training, reviews, and coaching, with direct responsibility for franchise partner retention, renewals, and average unit volume (AUV).",
      "Set department priorities with the CEO and Chief Development Officer and lead initiatives across operations, compliance, technology, client experience, and marketing.",
      "Lead monthly and quarterly brand-wide trainings.",
      "Secured executive approval and funding to deploy consultants on site during grand opening week.",
      "Identified gaps in new-owner support and led three departments to redesign onboarding within one quarter, building a 60-day launch training program that covers client experience, sales and marketing, financial forecasting, and leadership.",
      "Designed the operating structure, service standards, and sales approach for an in-house paid media service for franchise partners."],
    story: [
      "Getting 200+ elite entrepreneurs on the same page, rowing in the same direction, with the support they deserve, is no easy task. My job is to understand our industry and our brand, then build the processes and training that help both our franchise partners and our brand thrive.",
      "My team of four carries a lot of responsibility. Each of us works with more than 30 owners, and our work ties directly to franchise partner retention, renewals, and average unit volume.",
      "My goal is simple: be the conduit between executive leadership and the consultants who carry our decisions to the field. I develop, equip, and train that team, and I stay close to our partners by:",
      ["Meeting with them myself as a franchise business consultant","Speaking on stage at our annual World Conference","Leading monthly and quarterly brand-wide trainings","Building new processes across the brand, from client experience and financial forecasting to sales and marketing"]], audio: "" },

  { id: "service-based-selling", tone: "white", short: "locations using the sales process I created",
    org: "Fit Body Boot Camp HQ", title: "Franchise Business Consultant", dates: "August 2025–Present",
    fig: "150+", figLabel: "locations now use the sales process I created",
    facts: [
      "Created Service-Based Selling, Fit Body’s core sales process, after finding a simpler, more effective way to sell in a coaching environment.",
      "Built it in 60 days as an end-to-end process: lead collection, automated workflows, AI bot communication, confirmation workflows, trial tracking, operations, and converting the sale.",
      "Built the course that teaches it, using AI and our CRM software. More than 400 people across 150+ locations have completed it, and I update it regularly.",
      "Collected performance data and ran split tests throughout, cutting customer acquisition cost from approximately $311 to under $150 in a pilot at 15+ locations.",
      "Launched the program franchise-wide at the August 2026 World Conference. It is now used at 150+ locations, and I continue to lead training and implementation.",
      "Advise 30+ franchise owners and hold 12+ one-on-one coaching sessions a week on sales, marketing, client retention, leadership, staffing, P&L, financial forecasting, and construction buildout."],
    story: [
      "Being a franchise business consultant gives me a superpower: I can speak for both the executives who lead the company and the owners who run our brand in each location.",
      "Every week I hold 12+ one-on-one coaching sessions with franchise partners. We cover sales, marketing, client retention, team dynamics, financial planning and forecasting, even construction buildout. Most department heads never get that view.",
      "It’s how Service-Based Selling happened. I found a simpler, more effective way to sell in a coaching environment, built it in 60 days, and tested it until the numbers proved it. Now 150+ locations use it, and more than 400 people have completed the course I built to teach it."], audio: "" },

  { id: "director-of-launch", tone: "moss", short: "new locations launched in three years",
    org: "Fit Body Boot Camp HQ", title: "Director of Launch", dates: "December 2023–Present",
    fig: "40+", figLabel: "location launches in three years",
    facts: [
      "Led 40+ location launches in three years, overseeing sales, marketing, and training from presale through handoff to ongoing operations.",
      "Build and implement the onboarding training for all new locations: the processes, assets, courses, and structure of a 60-day launch program, including a five-week client experience roadmap for coaches.",
      "Created the playbook for the teams we send to the front lines for openings, and lead their rollout.",
      "Increased average trial memberships per new location launch from 100 to 150+.",
      "Raised trial-to-member conversion by 15 percentage points.",
      "Analyzed each launch and turned lessons from franchise partner feedback, customer service surveys, and performance data into standardized playbooks and training."],
    story: [
      "A launch is arguably the most important part of any business, and even more so in fitness, where reputation is everything. Without a strong start, it’s very difficult to claw your way back.",
      "Our launch program wasn’t always what it is today. I’ve led the changes, and the data speaks for itself: average trial memberships per launch went from 100 to 150+, and trial-to-member conversion rose 15 percentage points.",
      "Today every new location gets 60 days of training in client experience, sales and marketing, financial forecasting, and leadership. We reach our partners sooner, teach them more, and help them open ready."], audio: "" },

  { id: "world-conference", tone: "white",
    org: "Fit Body Boot Camp HQ", title: "World Conference Keynote Speaker", dates: "Selected annually",
    fig: "450+", figLabel: "attendees from across the franchise network",
    facts: ["Selected annually to speak on business operations, new process implementation, and strategic development to 450+ attendees from across the franchise network.",
      "Launched Service-Based Selling franchise-wide at the August 2026 World Conference."],
    story: [
      "Once a year, our whole franchise network is in one room. I’m there to give 450+ people something they can take home and use.",
      "I speak on business operations, new processes, and where the brand is headed next. In August 2026, I used that stage to launch Service-Based Selling across the franchise.",
      "What makes it work is that I’m not talking at strangers. I coach these owners all year, so I know what they’re up against before I pick up the microphone."], audio: "" },

  { id: "haven", tone: "ink", short: "operating licenses I helped secure",
    org: "Haven", title: "Director of Vendor and Public Relations", dates: "September 2020–December 2023",
    fig: "10+", figLabel: "operating licenses I helped secure, with 15–20 applicants for each competitive opportunity",
    note: "State-licensed, multi-site retail, manufacturing, and distribution company in Long Beach, CA",
    facts: [
      "Helped secure 10+ operating licenses, contributing to every application. Worked directly with local municipalities, wrote application sections, managed other writers, and presented in interviews. Competitive opportunities drew 15–20 applicants each.",
      "Reported directly to the founder and CEO and led government relations with California regulators and municipal officials as the company expanded to 17 total licenses.",
      "Represented Haven at dozens of city council sessions and worked with officials on zoning, licensing, and compliance.",
      "Led fundraising and philanthropic efforts, raising and donating more than $80,000 over three years to local charities in the cities where Haven operated.",
      "Haven passed all scheduled and unannounced regulatory audits with zero violations."],
    story: [
      "A city doesn’t give an operating license to a company it doesn’t trust. When 15–20 applicants want the same opportunity, the relationship matters as much as the paperwork.",
      "I worked on both. I contributed to every application, wrote sections, managed other writers, and presented in the interviews. I also represented Haven at dozens of city council sessions and worked directly with officials on zoning, licensing, and compliance.",
      "I helped secure 10+ licenses as the company grew to 17. We gave back to those cities, too, raising and donating more than $80,000 to local charities."], audio: "" },

  { id: "haven-vendors", tone: "white", short: "product margin across 25+ vendors",
    org: "Haven", title: "Vendor Partnerships and Margin", dates: "September 2020–December 2023",
    fig: "60%+", figLabel: "product margin, supported by 25+ active vendors including leading industry brands",
    note: "Part of my role as Director of Vendor and Public Relations",
    facts: [
      "Negotiated contracts with leading industry brands, in high-stakes deals worth millions of dollars a year.",
      "Created a rebate program that rewarded performance across 25+ active vendors.",
      "Contributed to a 60%+ product margin."],
    story: [
      "The best vendor deals make both sides stronger. That was my approach with 25+ active vendors, including leading brands in the industry.",
      "These were high-stakes negotiations, worth millions of dollars a year. And we were doing it in one of the most heavily regulated and heavily taxed industries in the country, where many of the taxes hit revenue, not profit.",
      "In that environment, how you structure a deal matters as much as the price. So I got creative. I built a program that turned vendor rebates into marketing revenue for our marketing company, and rewarded the brands that performed.",
      "Our vendors had a reason to keep investing in us, and it all contributed to a product margin of more than 60%."], audio: "" },

  { id: "two-maids", tone: "sage", short: "clients in a business I helped open",
    org: "Two Maids & A Mop", title: "Partner and Operations Manager", dates: "March 2018–March 2020",
    fig: "0 to 520+", figLabel: "clients, through digital and local marketing",
    note: "Anaheim, CA",
    facts: [
      "Identified the franchise opportunity, initiated the acquisition, and opened the location as an equity partner.",
      "Secured business licenses and built staffing, scheduling, and customer service operations.",
      "Recruited, trained, and managed 20+ employees.",
      "Opened with zero clients and grew to 520+ through digital and local marketing."],
    story: [
      "I found the franchise opportunity, started the acquisition, and opened the doors as an equity partner. We had zero clients.",
      "From there, I built all of it: licenses, staffing, scheduling, and customer service. I recruited, trained, and managed 20+ employees, and we grew to more than 520 clients through digital and local marketing.",
      "Today, when I sit down with a franchise owner, I’m not guessing at what they’re going through. I’ve been in that seat."], audio: "" },

  { id: "enterprise-car-sales", tone: "white",
    org: "Enterprise Holdings", title: "Sales Consultant, Enterprise Car Sales", dates: "February 2017–March 2018",
    fig: "100+", figLabel: "sales calls a day",
    note: "Orange County, CA",
    facts: ["Made 100+ sales calls a day and guided customers from the first call through the final sale."],
    story: [
      "A hundred calls a day teaches you a lot about people. You learn to listen quickly, find out what someone really needs, and treat the last call of the day like the first.",
      "I stayed with each customer from that first call through the final sale. It’s where I learned that selling is mostly about earning trust, and I still build on that today."], audio: "" },

  { id: "enterprise-branch-manager", tone: "earth",
    org: "Enterprise Holdings", title: "Assistant Branch Manager", dates: "November 2015–February 2017",
    fig: "$1M+", figLabel: "monthly revenue at the John Wayne Airport branch",
    note: "Orange County, CA",
    facts: [
      "Managed sales operations at the John Wayne Airport branch, which generated more than $1 million in monthly revenue, and coached a team of 12+ employees.",
      "Earned three promotions in under four years at Enterprise, moving to higher-volume branches based on sales and customer service performance."],
    story: [
      "An airport branch moves fast. Ours, at John Wayne Airport, brought in more than $1 million a month, and customers expected to be on the road in minutes.",
      "I managed sales operations and coached a team of 12+ employees. I learned to lead from the counter, not the back office: stay calm, set the pace, and help people perform when the line is long.",
      "One compliment from that time has always stuck with me. After a busy day, one of my employees said:",
      { quote: "Mike is so cool under pressure. The building could be burning around him, and you would have no clue when you looked him in the eyes." },
      "I earned three promotions in under four years at Enterprise, each one based on sales and customer service."], audio: "" },

  { id: "enterprise-trainee", tone: "sage",
    org: "Enterprise Holdings", title: "Management Trainee", dates: "October 2014–November 2015",
    fig: "12 of 12", figLabel: "months with Enterprise’s “Elite” sales designation",
    note: "Orange County, CA",
    facts: ["Ranked first in the assigned sales area and earned Enterprise’s “Elite” sales designation in 12 of 12 months."],
    story: [
      "This was my first job out of Arizona State, and I wanted to win from day one. I ranked first in my sales area and earned Enterprise’s “Elite” sales designation in 12 of 12 months.",
      "One good month can be luck. Twelve in a row comes from doing the basics well every day, and I’ve carried that into every role since."], audio: "" }
];

