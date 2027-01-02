---

title: "Looking Back on 2026 and Goals for 2027"
description: "A look back at what I did and learned in 2026, and my goals for 2027."
cover: ../_images/2026-review-2027-goals/cover.jpg
pubDate: 2027-01-01
draft: false
translatedFrom: ja
---

Happy New Year! Here's what I did and learned in 2026, along with my goals for 2027.

## Looking back on 2026

### School and work

#### My first international conference

In grad school, I focused on submitting papers to international journals. Near graduation, I rushed to finish a paper for a workshop. I was really happy when the workshop accepted it.

I presented a poster at the workshop at [CVPR 2026](https://cvpr.thecvf.com/Conferences/2026) in Denver, Colorado, in June. I also attended a few talks outside the workshop. I'd already wrapped up my research by then, and I still found the talks inspiring.

![CVPR 2026](../_images/2026-review-2027-goals/cvpr.jpg)

It was also my first trip to the US. I wish I'd felt better during the trip. The time difference and the unfamiliar surroundings took a bit of a toll.

I went to a different university for grad school and joined a new lab. Looking back, I feel lucky I landed there. My advisor took an interest in what motivated each of us. I'm grateful for all the time we spent talking through ideas, for the thoughtful advice, and for the chance to work with such talented labmates.

#### My first full-time engineering job

I started a full-time software engineering job in April and now work in platform engineering. It's the kind of place I hoped it would be, and I'm happy here.

I learn a lot from talking through ideas with my teammates. I also like having the freedom to propose a project and see it through.

I'm comfortable working in English now. I still have a way to go before I'd call myself fluent, though English rarely slows me down at work anymore. I want to make better proposals and get better results in whichever language I'm working in.

#### Co-writing a book for Tech Book Fest

I've been a fan of Tech Book Fest since I was a student. In 2026, a few of us at work put together a book, and I took part as an author for the first time. I got so excited about writing that my chapter ran to about 50 pages.

https://techbookfest.org/product/qdYrQTrhdH14DSrtBtG1PJ?productVariantID=iddRZLNis4UpxcnittEgRR

The chapter covers decision models, including [Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev), which drew attention in September. I drew on my machine learning background to try building one from scratch. The chapter tells the story of that trial and error.

AI makes it easier to learn at your own pace and focus on what you need. I think that's changing the experience of reading a technical book closely. I still enjoy how much I learn by explaining something to someone else. I want to keep learning that way and think about what makes a technical book worth reading.

### Personal life

#### Helping run two conferences

I was on the core organizing teams for [CloudNative Kaigi](https://kaigi.cloudnativedays.jp/) and [Platform Engineering Kaigi 2026](https://www.cnia.io/pek2026/) (PEK2026).

I led the website development for CloudNative Kaigi, which took place in Nagoya in May. The modern Japanese design theme was tricky, and I'm happy with how the site turned out.

https://kaigi.cloudnativedays.jp/

At PEK2026 in September, I mainly worked on the keynote. I helped invite Kaspar, design the Q&A, build the tools, and host the session on the day. It felt good to see the whole thing through.

![PEK2026](../_images/2026-review-2027-goals/pek2026.jpg)

https://www.cnia.io/pek2026/blog/live-qa.md/

I had more time to organize events as a student. Since I started working full time, I've gained even more respect for the people who make time to run conferences.

#### Side projects got more fun

I felt more motivated to work on side projects in 2026, perhaps because AI agents got better. I've always liked doing everything from design to implementation. I also like taking a detour to understand how something works. With AI as a sounding board, I can keep doing both indefinitely. This is a problem.

I often build tools to fix things I find inconvenient. A lot of the ideas come to me at work.

- **`zoekt-tools/zoekt-mcp-server`**

  https://github.com/zoekt-tools/zoekt-mcp-server

  I'm building a self-hosted code search system that lets AI agents search across repositories. It uses [Zoekt](https://github.com/sourcegraph/zoekt) as the search engine. I wrote the Model Context Protocol (MCP) server that connects the agents to Zoekt. I'm also designing the infrastructure to keep costs low, from generating indexes to serving search results.

  While building it, I enjoyed learning how trigram search finds text and how [SCIP](https://github.com/scip-code/scip) indexes help you find definitions and references.

  I used `huh`, the skill I describe next, to show what happens between an agent's search request and the results it receives. The video has Japanese narration and on-screen captions.

  <video class="h-auto w-full" aria-label="How a search request moves through zoekt-mcp-server" controls playsinline preload="none" width="1920" height="1080" poster="/videos/blog/2026-review-2027-goals/zoekt-mcp-server-explainer.webp" src="/videos/blog/2026-review-2027-goals/zoekt-mcp-server-explainer.mp4">
    <a href="/videos/blog/2026-review-2027-goals/zoekt-mcp-server-explainer.mp4">Open the explainer video</a>
  </video>

- **`kitsuyaazuma/huh`**

  https://github.com/kitsuyaazuma/huh

  I rarely read AI-generated code line by line or leave detailed comments anymore. When I trace how the code runs, I still often notice a shaky assumption or a better approach.

  <details>
  <summary>Cognitive load when reading AI-generated code</summary>

  Before I started delegating implementation to AI, reviewing other people's code taught me approaches I might never have thought of myself. When I asked someone for a review, I considered what they already knew. I used the PR description to explain why I made the change and where I wanted them to focus.

  I learn from AI-generated code too. If I give an agent vague instructions, I have to reconstruct its design assumptions from the diff afterward. Just finding the important parts of a long, AI-generated PR description can leave me feeling overloaded. The extra effort of finding the information I need feels close to what cognitive load theory calls "extraneous cognitive load."

  https://doi.org/10.1007/s10648-019-09465-5
  </details>

  I built `huh`, an Agent Skill that turns a PR into a short video with diagrams. The agent reads the diff and chooses one point to explain based on what the viewer already knows. It then matches the movement in the diagrams to the narration.

  For the animation, `huh` uses [excaliclip](https://github.com/kitsuyaazuma/excaliclip). This command-line tool lets an AI agent define motion and camera movement for Excalidraw diagrams in TypeScript, then render the video quickly.

#### I got engaged

I got engaged to my partner, whom I've been with since we were students. I'm grateful that she's always there for me. I want to cherish our time together in the years ahead.

#### Less time to read

Since I started working full time, I haven't had as much time to read as I did as a student. Two books from my [reading log](/en/reads/#book-list) stuck with me.

- **Thinking in Platforms: Platform engineering as the operating model for work in the AI era**  
  Kaspar, who gave the keynote at PEK2026, co-wrote this book. The words "in the AI era" in the subtitle threw me off in a good way. The book covers platform engineering from theory to practice, and the ideas still hold in the AI era. I recognized several mistakes I'd made myself. I tried the book's advice in a user interview, and it worked better than I'd imagined.

  https://amzn.asia/d/01N5pboD

- **絵で見てわかるWeb APIの仕組み** (_How Web APIs Work: An Illustrated Guide_)  
  I'd heard this was a thorough introduction to Web APIs. It lived up to its reputation. There are diagrams everywhere. They helped me see how some of the technologies I only vaguely knew actually worked. I'd recommend it to aspiring engineers and to anyone already in the field who, like me, wants to fill gaps in their knowledge.

  https://amzn.asia/d/0fkU7sFF

#### Matcha baumkuchen and Toyama bōcha became favorites

I already loved matcha. I happened to buy Muji's matcha baumkuchen, and it became my usual snack. The matcha comes through in the aroma and the slight bitterness, and the cake isn't too sweet. It's reasonably priced, and I'm glad I can now find it at Lawson. I think I ate at least 20 in 2026.

https://lohaco.yahoo.co.jp/store/h-lohaco/item/wka8806/

I've always liked hōjicha, or roasted green tea. On a trip to Toyama, I bought Fujiokaen's Toyama bōcha as a souvenir for myself. I liked it so much that I now order it regularly online. I ran out just as the online shop went down for [emergency maintenance](https://shopserve.estore.jp/sps-news/20261224/), so I'm looking forward to ordering more.

https://fujiokaen.co.jp/tea/

## Goals for 2027

### Work

#### Balance work and personal time

Software development is even more fun now that I can work with AI. Some days I find it hard to switch from work to my own time. I'd like to find a hobby that absorbs me as much as software development does.

#### Write blog posts and give talks

I focused on my projects in 2026 and missed chances to write blog posts or give talks. I have some technical topics I'm excited to share now. I'd like to write and speak more this year.

### Personal life

#### Go to the dentist regularly

I used being busy as an excuse and skipped the dentist for over a year. A cavity started to hurt toward the end of the year. During treatment I thought, "I never want to go through this again."

#### Make exercise a habit

I could tell I wasn't getting enough exercise this past year. Going to the gym doesn't suit me. I've enjoyed running since I was a student, so I'd like to make it a habit. I'll try setting a goal, like running a marathon, to keep it up.

## Closing thoughts

I'm glad I took the time to write about what I did in 2026 and reflect on it.

I'm looking forward to reading this again in a year and seeing how much progress I made toward my goals for 2027.
