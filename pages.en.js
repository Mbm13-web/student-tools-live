const guides = [
  {
    slug: "how-weighted-grades-work",
    title: "How weighted grades actually work",
    blurb:
      "Why a 95% on homework can matter less than a 78% on a test — and how to see which category is holding your grade down.",
    minutes: 5,
    description:
      "A clear explanation of weighted grades: how category weights turn several scores into one class grade, with a worked example and the mistakes that cost students points.",
    body: [
      {
        h: "One grade, several weights",
        p: "Most courses do not average your scores equally. The syllabus splits the grade into categories — homework, quizzes, tests, the final — and gives each one a weight. Your class grade is the sum of each category's average multiplied by its weight. A category worth 40% decides twice as much of the final mark as one worth 20%.",
      },
      {
        h: "A worked example",
        p: "Homework is 20% and you average 95, so it contributes 19 points. Quizzes are 20% at 88, contributing 17.6. Tests are 35% at 78, contributing 27.3. The final is 25% at 90, contributing 22.5. Add them: 86.4%. Notice the tests — your weakest category — still contributed more than your excellent homework, because their weight is larger.",
      },
      {
        h: "Where students lose points",
        p: "Two mistakes are common. The first is averaging percentages as if every assignment counted the same; a 100% quiz and a 60% exam are not equally important. The second is forgetting a category entirely: if the weights in your calculation add to 85%, the missing 15% is probably a participation or final-exam category that will decide your grade later.",
      },
      {
        h: "Use the weights to decide where to spend effort",
        p: "Compare the weight of each category with your average in it. A category with a high weight and a low average is where one more hour of work buys the most points. A category with a 5% weight cannot move your grade much no matter how hard you try, so do not trade sleep for it.",
      },
    ],
    faqs: [
      {
        q: "What does “points possible” mean in a weighted course?",
        a: "Inside a category, your average is usually points earned ÷ points possible. The category average is then weighted. Both steps matter: 180 out of 200 is 90% inside the category, and that 90 is what gets multiplied by the category weight.",
      },
      {
        q: "What if the weights add up to more than 100%?",
        a: "Extra credit categories can push the total above 100. If the syllabus lists it, include it; otherwise check with your teacher, because the total weight should normally be exactly 100%.",
      },
    ],
  },
  {
    slug: "how-gpa-is-calculated",
    title: "How GPA is calculated (and why schools differ)",
    blurb:
      "Credit hours, grade points, weighted vs unweighted GPA, and the four scales you are most likely to meet.",
    minutes: 6,
    description:
      "How a grade point average is calculated from credit hours and grade points, why schools use different scales, and how weighted and unweighted GPA differ.",
    body: [
      {
        h: "Grade points × credit hours",
        p: "Every letter grade maps to a number of grade points: typically A = 4.0, B = 3.0, C = 2.0, D = 1.0 and F = 0, with plus and minus grades in between. Each course's grade points are multiplied by its credit hours to give quality points. The GPA is total quality points divided by total credits. A three-credit A earns 12 quality points; a two-credit A earns 8.",
      },
      {
        h: "Why a heavy course moves your GPA more",
        p: "Because credit hours are the multiplier. A B in a four-credit course costs you more GPA than a B in a two-credit elective. This is deliberate: the system is designed to reflect how much of your week each course takes.",
      },
      {
        h: "Four scales you will meet",
        p: "The standard 4.0 scale, where an A+ is often still 4.0. The 4.3 scale, where an A+ earns 4.3. The 5.0 weighted scale used by many high schools, where honours and AP courses carry extra points. And percentage-only systems, where a GPA is derived from bands. Two students with identical grades can therefore have different GPAs, and both can be correct.",
      },
      {
        h: "Weighted vs unweighted",
        p: "An unweighted GPA treats every course as equally difficult and cannot exceed 4.0. A weighted GPA adds points for advanced courses, so it can reach 5.0. Universities often recalculate an unweighted GPA from your transcript, which is why the number on your report card and the number a college uses may differ.",
      },
      {
        h: "What does not count",
        p: "Pass/fail courses, transfer credits from another system, and courses you withdrew from usually stay out of the calculation. Some schools replace a repeated course's grade; others average both attempts. Check your registrar's rules before estimating.",
      },
    ],
    faqs: [
      {
        q: "Is a 3.5 GPA good?",
        a: "It is a strong B+ average and sits above the typical threshold for many scholarships and graduate programmes. Whether it is “good” depends on your school's distribution and your goals, not on the number alone.",
      },
      {
        q: "How much can one semester change my cumulative GPA?",
        a: "Less as you accumulate credits. With 60 credits already, a 15-credit term carries only a fifth of the weight. Use the cumulative GPA calculator with your own numbers to see the exact effect.",
      },
    ],
  },
  {
    slug: "what-grade-do-i-need-on-my-final",
    title: "What grade do I need on my final?",
    blurb:
      "The exact formula, worked through with three real targets — including what to do when the number is impossible.",
    minutes: 5,
    description:
      "The formula for the score you need on a final exam, three worked examples, and how to read a result above 100% or below zero.",
    body: [
      {
        h: "The formula",
        p: "Required exam score = (Desired overall grade − Current grade × (1 − exam weight)) ÷ exam weight. The exam weight is a decimal: 30% is 0.30. The first part works out the points you already hold from everything else; the division by the weight converts the remaining gap into a score on the exam itself.",
      },
      {
        h: "Three worked examples",
        p: "An 85% current grade, a 30% final and an 87% target need (87 − 59.5) ÷ 0.30 = 91.7%. The same student aiming for 90% needs 101.7% — impossible. With a 50% final, the 90% target needs (90 − 42.5) ÷ 0.50 = 95%, which is hard but achievable. The heavier the final, the closer the required score sits to your target.",
      },
      {
        h: "Reading the result",
        p: "Above 100% means the target cannot be reached by the exam alone. At or below 0% means the grade is already secured and any exam score keeps you there. A number between 90 and 100 means you need an excellent paper, so confirm whether there is extra credit or a score-replacement rule before you plan.",
      },
      {
        h: "Before you panic",
        p: "Check three things: whether your current grade is weighted or points-based, whether the syllabus drops your lowest score, and whether your school rounds up. Each can change the required score by several points. Then decide how much of your remaining time the target is worth.",
      },
    ],
    faqs: [
      {
        q: "Is it worth studying for a final if I only need 40%?",
        a: "Yes, for two reasons: a low required score still assumes you keep your current grade in every other category, and finals often cover material that returns in the next course. Aim for a comfortable margin rather than the bare minimum.",
      },
      {
        q: "Does the formula work if the final is worth 100%?",
        a: "Yes. With a 100% final the required score equals your target exactly, because nothing else counts toward the grade.",
      },
    ],
  },
  {
    slug: "attendance-and-your-grade",
    title: "How attendance percentage affects your grade",
    blurb:
      "How attendance rates are counted, how many classes you can miss, and why policies differ by school.",
    minutes: 4,
    description:
      "How attendance percentages are calculated, how to work out how many classes you can still miss, and how attendance policies differ between schools.",
    body: [
      {
        h: "The basic ratio",
        p: "Attendance percentage is classes attended divided by classes held, multiplied by 100. Thirty-four out of forty is 85%. Each class you attend adds to both numbers, slowly pulling your rate toward 100%; each class you miss adds only to the denominator, pulling it down.",
      },
      {
        h: "Working out your remaining allowance",
        p: "If your school requires 90%, you may miss up to 10% of the classes held. With 40 classes held that is four absences, rounded down. If you have already missed six, you are two over the limit — the calculator shows this immediately, which is more useful than a percentage alone.",
      },
      {
        h: "Policies vary, so read yours",
        p: "Some schools count unexcused absences only, some count tardies as a fraction of an absence, and some require attendance to sit the exam at all. Others include participation in the course grade. None of these rules is universal, so treat the calculator as arithmetic on your own numbers, not as your school's policy.",
      },
      {
        h: "When attendance matters most",
        p: "Courses that build week to week — languages, labs, seminars — are where missed classes cost the most, because the material compounds. If you must miss a class, ask for the notes and do the reading before the next session rather than after.",
      },
    ],
    faqs: [
      {
        q: "Does one absence ruin my attendance?",
        a: "Early in a term, yes, proportionally: one absence in ten classes is 10%. Later, one absence in a hundred classes is 1%. The percentage is a ratio, so timing changes its effect.",
      },
      {
        q: "Can I make up an absence?",
        a: "Some schools allow a make-up session or an excused absence with documentation. Ask your office before the deadline, and keep any medical or official notes.",
      },
    ],
  },
];

const about = {
  title: "About StudentTools",
  description:
    "StudentTools builds free, accurate grade, GPA and study calculators for middle school, high school and college students — with no account and no personal data collection.",
  h1: "Built so a grade question takes ten seconds, not ten minutes",
  lede: "StudentTools is a small, independent set of school calculators. Every tool answers one question precisely, shows the formula it used, and asks for nothing in return.",
  body: [
    {
      h: "What we do",
      p: "We build calculators for the questions students actually ask: what do I need on the final, what is my grade right now, what will this semester do to my GPA, how many classes can I still miss, and how should I plan the week before an exam. Each one runs in your browser and shows its working.",
    },
    {
      h: "Who it is for",
      p: "Middle school, high school and college students — and the parents, tutors and teachers who help them. The tools use plain language, work on any phone, and never assume one country's grading system. Grade points and letter boundaries are editable, because schools genuinely disagree about them.",
    },
    {
      h: "How we calculate",
      p: "Every result comes from a standard formula published on the page it appears on: weighted grades use Σ(weight × grade) ÷ 100, GPA uses Σ(points × credits) ÷ Σ credits, and the final grade calculator uses the weighted-exam formula. When a target is impossible we say so instead of showing a number that cannot happen.",
    },
    {
      h: "No account, no data collection",
      p: "There is nothing to sign up for. The grades you type are never sent to us — they are processed on your device. Saved tools, recent results, study plans and countdowns are stored in your own browser, and you can clear them whenever you like.",
    },
    {
      h: "How the site is funded",
      p: "StudentTools is supported by advertising. Ads are only shown in fixed positions between sections of content — never next to an input, a Calculate button or a result — and only after you agree to advertising cookies. If you decline, every calculator still works exactly the same.",
    },
    {
      h: "Something wrong? Tell us",
      p: "If a calculation looks off, a page is hard to read on your phone, or a translation reads awkwardly, write to us. Specific reports are how the tools get better.",
    },
  ],
};

const contact = {
  title: "Contact StudentTools",
  description:
    "Contact StudentTools with questions, corrections, translation feedback or partnership enquiries. We read every message.",
  h1: "Contact us",
  lede: "Questions, corrections, translation feedback or a tool you wish existed — send it over. We read everything.",
  body: [
    {
      h: "What to include",
      p: "For a calculation question, tell us the tool, the numbers you entered and the result you expected. Please do not send screenshots of your school portal with your name, student ID or grades visible — we do not need them and would rather not receive them.",
    },
    {
      h: "What we can help with",
      p: "How a formula works, why a result differs from your portal, an accessibility problem, a translation that reads oddly, or a suggestion for a new calculator. We cannot access your school's systems, change your grades, or advise officially on your school's policy.",
    },
  ],
};

const faqs = {
  title: "Frequently asked questions",
  description:
    "Answers about StudentTools calculators, GPA scales, accuracy, privacy, advertising and multilingual support.",
  h1: "Frequently asked questions",
  lede: "The questions we are asked most, grouped so you can find yours quickly.",
  groups: [
    {
      title: "Using the calculators",
      items: [
        {
          q: "Are the calculators free?",
          a: "Yes. All sixteen tools are free and there is no usage limit. No account, no email address, no sign-up.",
        },
        {
          q: "Do I need to install anything?",
          a: "No. Everything runs in your browser, including on a phone. Some study tools save your data locally so it is still there next time you open the page on the same device.",
        },
        {
          q: "How accurate are the results?",
          a: "Each tool applies a published formula to the numbers you enter, with no rounding until the final display. Accuracy therefore depends on the numbers: if your school weights categories differently from what you entered, the result will differ too.",
        },
        {
          q: "Can I print or copy a result?",
          a: "Yes. Every calculator has Copy and Print buttons under the result, and the printed page leaves out navigation and advertising.",
        },
      ],
    },
    {
      title: "Grades and GPA",
      items: [
        {
          q: "Why does my school's GPA differ from the calculator?",
          a: "Because GPA rules are local. Scales range from 4.0 to 5.0, some schools give an A+ 4.3, some weight honours courses, and rounding differs. Open the grading scale in any GPA tool and edit the grade points to match your school's handbook.",
        },
        {
          q: "What is the difference between weighted and unweighted GPA?",
          a: "An unweighted GPA treats every course equally and tops out at 4.0. A weighted GPA gives extra points for harder courses and can exceed 4.0. Colleges often recalculate an unweighted version from your transcript.",
        },
        {
          q: "My required final score is over 100%. What now?",
          a: "That target cannot be reached by the final exam alone, given your current grade and the exam weight. Options are usually: aim for the highest grade still possible, ask about extra credit, or check whether another category can still improve.",
        },
        {
          q: "Do credit hours really change my GPA that much?",
          a: "Yes — credit hours are the multiplier. A four-credit course moves your GPA roughly twice as much as a two-credit course with the same grade.",
        },
      ],
    },
    {
      title: "Privacy and data",
      items: [
        {
          q: "Do you store the grades I enter?",
          a: "No. Calculations happen on your device and the numbers are never sent to us. Saved tools, recent results, planner tasks and countdowns are kept in your browser's local storage.",
        },
        {
          q: "Do I need an account?",
          a: "No, and there is no way to create one. StudentTools has no login, no profiles and no student records.",
        },
        {
          q: "How do I delete my saved data?",
          a: "Use the Clear button next to recent results and saved tools, or clear site data in your browser settings. That removes everything StudentTools stored.",
        },
        {
          q: "Do you show ads?",
          a: "The site is supported by advertising, shown only in fixed positions between content sections and only if you accept advertising cookies. Ads never appear beside inputs, buttons or results, and every calculator works without accepting them.",
        },
      ],
    },
    {
      title: "Languages and accessibility",
      items: [
        {
          q: "Which languages are available?",
          a: "English, Spanish, German and French. Each language has its own URL, and every page declares the others with hreflang links so search engines show the right version.",
        },
        {
          q: "Do the calculators work with decimal commas?",
          a: "Yes. You can type 87,5 or 87.5 in any number field; both are read the same way, and results are formatted for the language you selected.",
        },
        {
          q: "Is StudentTools accessible?",
          a: "Forms have real labels, results are announced to screen readers, colour contrast is checked against WCAG AA, and every control works with a keyboard.",
        },
      ],
    },
  ],
};

const privacy = {
  title: "Privacy Policy",
  description:
    "How StudentTools handles data: calculations run in your browser, no accounts, no student records, and local storage you control.",
  h1: "Privacy Policy",
  lede: "The short version: your grades stay on your device. We do not have accounts, we do not collect student records, and we do not sell data.",
  updated: "5 December 2026",
  body: [
    {
      h: "What this policy covers",
      p: "This policy explains what happens to information when you use StudentTools — the calculators, study tools and guides on this website. It describes the site as it actually works today.",
    },
    {
      h: "The numbers you enter",
      p: "Every calculation runs in your browser using JavaScript. Grades, points, credit hours, exam dates and study plans are never transmitted to our servers, never stored in a database, and never attached to a profile, because there are no accounts on StudentTools.",
    },
    {
      h: "What is stored on your device",
      p: "To make the tools convenient, some data is saved in your browser's local storage: your saved tools, the most recent result for each calculator, your study planner tasks, your exam countdowns, and any custom grading scale you create. This data stays on your device, is not readable by us, and can be deleted at any time from your browser settings or with the Clear controls on the site.",
    },
    {
      h: "Technical logs",
      p: "Like any website, our hosting provider processes standard technical information when a page is requested — such as the IP address, browser type, the page requested and the time. This is used to deliver the site, keep it secure and diagnose faults, and is retained only as long as needed for those purposes.",
    },
    {
      h: "Advertising and cookies",
      p: "StudentTools is supported by advertising. If advertising is enabled and you accept advertising cookies, Google AdSense may set cookies or use device identifiers to select and measure ads. Ad slots are fixed positions between sections of content — never beside inputs, Calculate buttons or results. If you decline, no advertising cookies are set and every calculator continues to work. See the Cookie Policy for details and controls.",
    },
    {
      h: "Contact messages",
      p: "If you email us, we receive your address and whatever you write. We use it only to reply and keep it no longer than needed. Please do not send student IDs, grades or other personal records — we do not need them to answer a question about a formula.",
    },
    {
      h: "Children's privacy",
      p: "StudentTools is a general-audience study tool that collects no personal information from anyone, including children. We do not knowingly collect personal data from children under 13. Because there is no account system, no age or identity information is requested anywhere on the site.",
    },
    {
      h: "Your choices",
      p: "You can clear everything StudentTools has stored by removing site data in your browser, and you can withdraw advertising consent at any time using the cookie settings control. You can also browse with tracking protection enabled; the calculators do not depend on it.",
    },
    {
      h: "Changes and contact",
      p: "If this policy changes, the date at the top of the page changes with it. For any privacy question, write to the address on the contact page.",
    },
  ],
};

const terms = {
  title: "Terms of Service",
  description:
    "The terms for using StudentTools: an educational calculator, provided as-is, not affiliated with any school or examination board.",
  h1: "Terms of Service",
  lede: "Plain terms for a free study tool. Use it to learn and to plan; check your school's own rules for anything official.",
  updated: "5 December 2026",
  body: [
    {
      h: "Using StudentTools",
      p: "StudentTools is a free educational website. By using it you agree to these terms. If you do not agree, please do not use the site. There is no account to create and no fee to pay.",
    },
    {
      h: "Educational purpose only",
      p: "The calculators apply standard mathematical formulas to the numbers you enter. They are a study aid, not an official record. Your school, college or examination board is the only authority on your grades, GPA, credit and attendance status.",
    },
    {
      h: "Accuracy and assumptions",
      p: "We aim for correct arithmetic and show the formula used on every page. Results depend entirely on the numbers you enter and on the grading rules you choose: schools weight categories, round scores and treat repeated courses differently. We do not warrant that a result matches your institution's official calculation.",
    },
    {
      h: "Not affiliated with any school",
      p: "StudentTools is independent. We are not connected to, endorsed by or acting on behalf of any school, university, examination board or education authority. Names of grading systems are used descriptively.",
    },
    {
      h: "Acceptable use",
      p: "Use the site for personal study and teaching. Do not attempt to disrupt it, scrape it at a rate that degrades service for others, or reproduce large parts of it commercially without permission.",
    },
    {
      h: "Intellectual property",
      p: "The site's design, text and code belong to StudentTools. You may print or save individual results and pages for your own study. Republishing the content as your own is not permitted.",
    },
    {
      h: "Availability and liability",
      p: "The site is provided as-is, without warranties of any kind. We do not guarantee uninterrupted availability. To the extent permitted by law, we are not liable for decisions made on the basis of a calculation — always confirm important results with your school.",
    },
    {
      h: "Changes",
      p: "We may update these terms as the site changes. The date above shows the current version. Continued use after a change means you accept the updated terms.",
    },
  ],
};

const cookies = {
  title: "Cookie Policy",
  description:
    "Which cookies and local storage StudentTools uses, what advertising cookies do when enabled, and how to control them.",
  h1: "Cookie Policy",
  lede: "StudentTools uses local storage to remember your tools and plans. Advertising cookies are only used with your consent.",
  updated: "5 December 2026",
  body: [
    {
      h: "Strictly necessary storage",
      p: "The site stores a small amount of information in your browser's local storage so the tools work as expected: your saved tools, your most recent result per calculator, your study planner tasks, your exam countdowns, your grading scale and your cookie choice. This is not used for tracking and never leaves your device.",
    },
    {
      h: "Local storage is not a cookie",
      p: "Local storage keeps data in your browser and is not sent with every request the way a cookie is. We use it because it is more private than a cookie: only this site can read it, on this device.",
    },
    {
      h: "Advertising cookies",
      p: "If advertising is enabled and you accept advertising cookies, Google AdSense may set cookies or read device identifiers to select, cap and measure ads. These cookies are set by Google, not by StudentTools, and are governed by Google's own policies. If you decline, no advertising cookies are set and no ads are shown.",
    },
    {
      h: "Your consent",
      p: "The consent banner appears on your first visit. Accepting enables advertising cookies; declining keeps them off. Your choice is stored locally and can be changed at any time from the cookie settings link in the footer.",
    },
    {
      h: "Managing cookies",
      p: "You can delete or block cookies and site data in your browser settings. Blocking all storage means the study planner, countdowns and saved tools will not remember anything between visits, but every calculator still works.",
    },
    {
      h: "No tracking by StudentTools",
      p: "We do not run our own analytics profiles, we do not build advertising audiences, and we do not share data with data brokers. The site collects no personal information about you.",
    },
  ],
};

const pages = { guides, about, contact, faqs, privacy, terms, cookies };

export default pages;