# Project log

Keep this up to date as you go — a few lines per work session is enough. It's much harder to reconstruct at the end.

**Team name:** Keaton Gammon
**Startup name:** Sledpack
**GitHub repository link:** https://github.com/Keaton1256/Test
**Live website link:** https://keaton1256.github.io/Test/

---

## Work sessions

Copy this block for each session.

### Session — [date] — driver: Keaton

- **Goal for this session:**
- **Key prompts we gave Copilot** (paste the important ones):
  1."I'm building a startup prototype website called Sledpack: a group ride finder for snowmobilers in Nova Scotia. Riders post planned rides by region and skill level and others join, so nobody has to ride alone in the backcountry. Rules: plain HTML, CSS and JavaScript only. No external libraries, no CDN links, no frameworks, no build tools. Keep the existing footer that says this is a student prototype. Use only made-up names, businesses and data. No login forms or payment forms. Replace the template with a single-page site with a top menu: Home, Find a ride, Post a ride, Why bigger is better, For businesses. Make it look good on a phone, with a hamburger menu on small screens."
  2. "Put a sled that looks like a 2027 freeride on the home screen of SledPack, no names"
- 
- **Committed?** yes — commit message: [exact message from your Commits page]

  2.
- **What worked:****What worked:** [what actually worked, e.g. the menu and phone hamburger menu worked on the first try]
- **What broke, and how I fixed it:** My first try was in Copilot on github.com, but it only asked for my repo name and couldn't change anything, so I moved to my Codespace. I wanted 2027 Ski-Doo photos on the home page, but Copilot warned that real brands cost 5 points, so I went with unbranded sled illustrations it made itself.
- **Other notes:** Used Claude to brainstorm snowmobile startup ideas and picked the group ride finder because it has a clear network effect. Considered showing the provincial trail association's real trails, but decided to keep their name and logo off the site and use real regions with made-up rides.
- **Committed?** yes — commit message: [exact message from your Commits page]


---

## Things that broke (running list)

| Date | What went wrong | What we tried | What finally fixed it |
|---|---|---|---|
| | | | || Nov 24 | Copilot on github.com asked for an owner/repo name and couldn't edit my files | Gave it my repo name | Switched to Copilot inside my Codespace, where it edits files directly |
| Nov 24 | Asked for 2027 Ski-Doo photos on the home page, which breaks the real-brand rule (−5) | Copilot offered licensed photos or no images | Chose original, unbranded sled illustrations drawn in code |

## What a real version would need

Everything we wanted but faked or left out — real logins, a real database, payments, security, moderation, an app, staff, etc. For each one, say **why** it's needed and roughly **how hard or expensive** you think it would be.
 Real rider accounts and logins | Riders need a profile, ride history and ratings tied to them, and only the ride leader should be able to edit or cancel a ride | Medium: use a login service (SaaS) instead of building our own; a few hundred dollars a month once there are thousands of riders |
| Shared database | Right now rides and "joins" only save in one person's browser (localStorage), so other riders can't see them. A real app needs one shared list everyone sees live | Medium: a hosted database (PaaS) plus a developer to connect it; low monthly cost at first, more as usage grows |
| Emergency check-in alerts (Sledpack Plus) | The main safety promise: if a group isn't marked home safe, an emergency contact gets a text. Without it, "never ride alone" is only half true | Hard: needs a text-messaging service (SaaS) that charges per message, plus testing so alerts never fail. Mistakes here could put someone in danger |
| Payments for Plus and Featured Stops | Riders pay $5.99/month and lodges pay $49/month, which is the whole revenue model | Low–medium: use a payment processor (SaaS) that takes about 3% per payment, so we never store card numbers ourselves |
| Rider safety, verification and moderation | Strangers meet in the backcountry. We need ratings that can't be faked, a way to report bad riders or fake rides, and someone to review reports | Medium–high: reporting tools are easy to build, but reviewing reports needs paid staff, especially on busy weekends |
| Live trail conditions and maps | Riders need to know whether trails are open and groomed before joining a ride; right now the map and routes are fake | Hard: needs a partnership with trail clubs for real data, plus a map service (SaaS) that charges by usage |
| A phone app with offline mode | Riders are on their phones in the cold, often with no cell signal on the trails | High: building iOS and Android apps costs tens of thousands of dollars, or we start with a phone-friendly website |
| Customer support | Lodges paying for Featured Stops and riders with billing problems need someone to answer | Low–medium: a help-desk tool (SaaS) and one part-time person during the winter season |

| Feature we faked or skipped | Why a real company would need it | How hard / expensive? |
|---|---|---|
| | | |

## Reflection (fill in at the end)

1. What surprised you most about building software with AI?What surprised me most about developing Sledpack was how many different opportunities there were to turn a simple idea into an actual business. I originally thought the main purpose would just be helping snowmobilers find other people to ride with. However, I realized that the website could also create opportunities for local businesses, snowmobile clubs, and riders across Nova Scotia. I was also surprised by how important the network effect could be. The more people who use Sledpack, the more rides get posted, making the platform more valuable for everyone. Another thing that surprised me was how many details go into starting a business, including pricing, marketing, competition, safety, and customer needs. Overall, this project showed me that even a simple idea can have much more potential than I initially expected when it is developed into a proper business plan.

2. Which parts were easy, and which were hard? Why do you think that is?
I found coming up with the Sledpack idea and deciding what features to include the easiest parts of the project. Since I enjoy snowmobiling, I already understood some of the problems riders face, which made it easier to think of ways the website could help. I also enjoyed designing the website because I could be creative and see my idea come together. The hardest parts were figuring out how Sledpack would make money, deciding on reasonable prices, and explaining how it could compete with existing social media groups. I also found it challenging to think about how to attract enough users to keep the platform active. I think the easier parts came from having an interest in the topic, while the harder parts required more research, planning, and business knowledge that I had less experience with.
3. If a competitor had the same AI tool, how long would it take them to copy your site?
I think a competitor using the same AI tools could copy the basic design and features of Sledpack within a few days. AI makes it much easier to create websites quickly without having advanced coding experience. However, copying the website would not necessarily mean copying the entire business. Building relationships with local snowmobile clubs, attracting loyal users, and creating partnerships with businesses would take much longer. Sledpack's biggest advantage would be building a strong community and getting riders to use the platform regularly. I learned that having a good idea and website is important, but the relationships and customer loyalty behind the business are what could make it difficult for competitors to replace.