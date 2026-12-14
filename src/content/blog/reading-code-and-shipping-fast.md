Four in ten software-engineering job adverts I analysed ask for the same pair of abilities: understand code that already exists, and get changes into production quickly. Writing new code from a blank page, the skill most of us were hired for a decade ago, is rarely what the advert dwells on.

I went looking for this pattern because of a hunch. AI tools now produce a large share of the code that teams commit, so I expected employers to care less about who can type it and more about who can read it, judge it and ship it. Rather than rely on the hunch, I took a sample of real postings and counted.

This post sets out what I did, what the postings say, and how the result lines up with what Gartner and other research groups have published this year about where the profession is heading.

## What I analysed

I started from a public sample of 1,000 Indeed job postings from 2026, most of them posted between February and June. From these I kept the 333 software-engineering postings: those Indeed tags as software development, or whose title names an engineer, developer or programmer. Product-manager and data-scientist titles were left out.

I then read every job description one sentence at a time with a set of text patterns, looking for two requirements.

1. **Code understanding.** The description mentions a code base or existing and legacy systems, reading or understanding code, code review, maintaining or refactoring, or debugging.
2. **Fast deployment.** The description has a delivery term (ship, deploy, CI/CD) and a speed term (fast-paced or move-fast wording, quick delivery, iteration or prototyping).

A posting counts as asking for both only when it meets each requirement on its own. All the rules sit in one configuration file, and the pipeline records the hash of every input, so each figure below can be traced back to the raw postings and the exact rules that produced it.

## What the postings say

Of the 333 software-engineering postings, 141 (42%) ask for both code understanding and fast deployment. Each requirement on its own appears in a clear majority.

| Requirement in the description | Postings | Share of 333 |
| --- | --- | --- |
| Code understanding | 196 | 59% |
| Fast deployment | 210 | 63% |
| Both | 141 | 42% |
| Neither | 68 | 20% |

**Employers describe the work, not the code base.** Only 37 postings (11%) name a code base or an existing system outright. The requirement shows up far more often through the activities around existing code: maintaining and refactoring (32% of postings), debugging (25%), code review (20%) and understanding systems (15%).

**Speed is a cultural expectation.** Just over half of the postings (53%) use pace wording such as fast-paced, move fast, velocity or urgency. Deploy appears in 49% and ship in 46%, while CI/CD, the tooling that makes speed safe, appears in only 23%.

**The pairing is strongest where systems are long-lived.** Backend roles lead the larger groups, and frontend roles trail.

| Role family | Postings | Ask for both | Share |
| --- | --- | --- | --- |
| Backend | 46 | 24 | 52% |
| General software engineer | 79 | 34 | 43% |
| AI / ML | 97 | 41 | 42% |
| Full stack | 41 | 15 | 37% |
| Frontend / mobile | 40 | 12 | 30% |

The three forward-deployed engineer postings in the sample all ask for both. Three postings prove nothing by themselves, but the role comes up again below.

**The skills around these roles are operational.** Postings that ask for both mention observability twice as often as the rest (45% against 22%), and the same holds for Kubernetes (32% against 17%), GCP (28% against 15%) and Terraform (17% against 5%). These are the tools for watching and changing a running system, which fits the picture of work centred on software that already exists.

**There is no pay premium yet.** Median listed pay is $193,000 for postings that ask for both and $197,500 for the rest. Employers appear to treat the pairing as a baseline expectation, not a specialism they pay extra for.

## Explore the data

The panel below recomputes these figures in your browser from the 333 classified postings. Filter by role family, seniority or work mode, or select a role in the chart, and every number updates.

[[job-analysis-explorer]]

## What the industry research says

My sample is small, so I checked it against larger studies published over the past year. They describe the same shift from the other side: not what employers ask for, but what engineers now spend their time doing.

### Gartner: the job is moving to context, evaluation and deployment

On 18 November 2026, Gartner named six strategic technology trends in software engineering: AI-native development platforms, harness engineering, agent sandboxing, local AI, eval-driven development and forward-deployed engineers [\[1\]](https://www.gartner.com/en/newsroom/press-releases/2026-11-18-gartner-identifies-the-top-strategic-technology-trends-in-software-engineering-for-2026-and-beyond). Three of them bear directly on what I found.

- **Harness engineering** means giving AI coding agents the context, standards and guardrails they need to work reliably. Gartner predicts that by 2028, organisations with this infrastructure will see 60% fewer post-deployment defects than those without. Supplying that context depends on someone understanding the code base first.
- **AI-native development platforms** are forecast to underpin 40% of custom enterprise applications by 2030, up from 2% in 2025. When generation is that cheap, delivery speed stops being a differentiator and becomes an assumption.
- **Forward-deployed engineers** work inside customer environments to get AI solutions running. Gartner expects more than 70% of AI technology and service providers to use them by 2028, up from 10% today.

### Surveys: engineers write less and review more

The developer surveys agree on the direction of travel.

- In BairesDev's Q3 2026 Dev Barometer, a survey of 705 developers, only 21% said they spend more than half their week writing new code from scratch. Two thirds (67%) spend more time reviewing AI-generated code than a year ago, and 52% spend more time debugging problems AI introduced [\[2\]](https://venturebeat.com/ai/the-share-of-developers-using-ai-to-write-half-or-more-code-jumped-from-12-to-42-yoy-in-latest-bairesdev-survey/).
- IEEE Spectrum reports that review has become the bottleneck. In the Sonar survey it cites, developers estimated that AI produced 42% of the code they added to shared code bases, and 38% said reviewing it takes more effort than reviewing a colleague's work [\[3\]](https://spectrum.ieee.org/ai-code-review-software-engineers).
- The LeadDev AI Code Review Report 2026 found that 70% of engineers do not fully understand the AI-generated code they approve, and 45% name code review as the biggest bottleneck in delivery. The report was sponsored by a code-review vendor, which is worth bearing in mind [\[4\]](https://sdtimes.com/coderabbit-survey-finds-most-engineers-dont-fully-understand-the-ai-generated-code-they-approve/).
- Stack Overflow's 2026 Developer Survey, with over 30,000 responses, found that nearly half of developers trust AI output only when they can verify it, and just 6.6% would trust it with an important decision [\[5\]](https://devopsdigest.com/developers-positive-about-ai-trust-remains-conditional).

### Delivery: faster, and expected to be

Google's 2025 DORA report, based on nearly 5,000 technology professionals, found AI use at 90% and linked AI adoption to higher software delivery throughput, reversing its finding from the year before [\[6\]](https://blog.google/technology/developers/dora-report-2025/). Teams are shipping more, which helps explain why speed wording appears in more than half of the postings I read.

The labour market shows the same pull towards deployment. Fortune, citing Lightcast data, reported that postings for forward-deployed engineers rose more than 1,000% between January and August 2026 compared with a year earlier, against 13% for technology postings overall [\[7\]](https://fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/).

## Where the two pictures meet

Put together, the postings and the research describe one trend: software engineering is turning from a job of producing code into a job of understanding code and getting it safely into production.

The mechanism is simple. When AI writes a large share of new code, the scarce skill is no longer writing. It is knowing a system well enough to tell whether a change is right, and having the delivery discipline to ship it without breaking what is already there. The surveys show engineers spending their weeks on exactly that, and the adverts I read ask for it by name.

Three consequences follow.

- **For engineers:** comprehension is the skill to invest in. Reading unfamiliar code, tracing how a change spreads through a system and reviewing with real understanding are what employers describe. The LeadDev finding that most engineers approve AI-generated code they do not fully understand shows how much room there is.
- **For employers:** speed without understanding is a risk, not an advantage. More than half of the postings ask for pace, but fewer than a quarter mention the CI/CD tooling that makes pace safe. Gartner's emphasis on harnesses, sandboxes and evaluations points at the same gap.
- **For hiring:** the market has not priced this in. The pairing carries no pay premium in my sample, which suggests it is still seen as ordinary competence. If review stays the bottleneck, I expect that to change.

The forward-deployed engineer is the clearest expression of the trend: a role defined by understanding someone else's systems and deploying into them quickly. It is one of the fastest-growing titles in the market, and the three such postings in my sample all asked for both abilities.

## Limits of the analysis

These figures are indicative, and four limits matter when reading them.

- **Sample.** The analysis covers 333 software postings from a 1,000-posting sample, almost all from San Francisco and New York searches. It says nothing yet about other markets, including the UK.
- **Method.** Classification is by text pattern. It can miss unusual phrasing and can count a passing mention as a requirement.
- **Adverts are not jobs.** A posting shows what an employer chose to write, which is not always what the role involves day to day.
- **One point in time.** The sample is a snapshot from the first half of 2026, so it shows the current mix, not how fast it is changing. The trend claim rests on the external research, not on my data alone.

My next step is to repeat the analysis on UK postings and over a longer period, to see whether the 42% holds and whether it is rising.

## References

1. Gartner, [Gartner Identifies the Top Strategic Technology Trends in Software Engineering for 2026 and Beyond](https://www.gartner.com/en/newsroom/press-releases/2026-11-18-gartner-identifies-the-top-strategic-technology-trends-in-software-engineering-for-2026-and-beyond), press release, 18 November 2026.
2. Carl Franzen, [The share of developers using AI to write half or more code jumped from 12% to 42% YOY in latest BairesDev survey](https://venturebeat.com/ai/the-share-of-developers-using-ai-to-write-half-or-more-code-jumped-from-12-to-42-yoy-in-latest-bairesdev-survey/), VentureBeat, 15 September 2026.
3. Aaron Mok, [AI Slop Is Changing How Engineers Review Code](https://spectrum.ieee.org/ai-code-review-software-engineers), IEEE Spectrum, 8 September 2026.
4. SD Times, [CodeRabbit Survey Finds Most Engineers Don't Fully Understand the AI-generated Code They Approve](https://sdtimes.com/coderabbit-survey-finds-most-engineers-dont-fully-understand-the-ai-generated-code-they-approve/), 24 November 2026. Reports the LeadDev AI Code Review Report 2026.
5. DEVOPSdigest, [Developers Positive About AI - but Trust Remains Conditional](https://devopsdigest.com/developers-positive-about-ai-trust-remains-conditional), 16 October 2026. Reports Stack Overflow's 2026 Developer Survey.
6. Ryan J. Salva, [How are developers using AI? Inside our 2025 DORA report](https://blog.google/technology/developers/dora-report-2025/), Google, 23 September 2025.
7. Preston Fore, [Forward-deployed engineers](https://fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/), Fortune, 3 September 2026. Reports Lightcast job-postings data.
8. Job postings data: Indeed Jobs + Company Firmographics, Sample (2026), a public dataset of 1,000 Indeed postings and 536 company profiles. Analysis and figures are my own.
