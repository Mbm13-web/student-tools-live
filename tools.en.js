const tools = {
  "final-grade-calculator": {
    name: "Final Grade Calculator",
    short: "Find the score you need on your final exam to reach your target grade.",
    title: "Final Grade Calculator — What Grade Do I Need on My Final?",
    description:
      "Enter your current grade and the final exam weight to see the exact score you need on the final to reach your target grade, with a clear explanation when the target is out of reach.",
    h1: "Final Grade Calculator",
    lede: "Work out the exact score you need on the final exam to finish the course with the grade you want.",
    steps: [
      "Enter your current grade as a percentage — the grade you hold before the final is counted.",
      "Enter the final exam weight: how much of the overall grade the exam is worth.",
      "Enter the overall grade you are aiming for.",
      "Press Calculate. The required exam score appears, along with a warning if the target is not mathematically possible.",
    ],
    formula:
      "Required exam score = (Desired overall grade − Current grade × (1 − exam weight)) ÷ exam weight\n\nAll values are percentages. The exam weight is used as a decimal, so 30% becomes 0.30.",
    example:
      "Current grade 85%, final worth 30%, target 90%: (90 − 85 × 0.70) ÷ 0.30 = (90 − 59.5) ÷ 0.30 = 101.7%. Because that is above 100%, a 90% overall is not reachable with this final. With a target of 87% the answer is (87 − 59.5) ÷ 0.30 = 91.7%, which is achievable.",
    sections: [
      {
        h: "Why the answer can be above 100%",
        p: "The final exam only pulls your grade part of the way. If the exam is worth 30%, the other 70% of your grade is already fixed. When your current grade sits far below your target, the exam alone cannot close the gap — no score on that one test is worth enough points. In that case the honest answer is that the target is out of reach, and the calculator says so instead of inventing a number.",
      },
      {
        h: "What the result really tells you",
        p: "A required score of 72% means any exam result of 72% or better finishes at or above your target. A required score of 0% means you have already secured the grade and cannot fall below it. A required score close to 100% means you need a near-perfect paper, so it is worth checking whether your school offers extra credit or replaces the lowest test score.",
      },
      {
        h: "Check your school's rounding and replacement rules",
        p: "Schools round differently, and some drop your lowest quiz or allow the final to replace a previous test score. Run the calculator with and without those rules before you decide how hard to push. The maths here is the standard weighted formula; your teacher's policy decides how the final number is rounded.",
      },
    ],
    faqs: [
      {
        q: "What if my final is worth 50% of my grade?",
        a: "Half your grade is still undecided, so the exam has enormous leverage. With a 85% current grade, a 30% final and a 90% target you would need 101.7%, but with a 50% final you would need (90 − 85 × 0.5) ÷ 0.5 = 95%. The heavier the final, the closer your required score moves toward your target.",
      },
      {
        q: "Does this work for a final project or paper instead of an exam?",
        a: "Yes. The formula only cares about the weight of the remaining work, not what form it takes. Enter the weight of the project, paper or portfolio in the final exam weight field.",
      },
      {
        q: "Why is my calculated grade different from my school portal?",
        a: "Portals usually round each assignment, apply category rules and sometimes curve scores. This calculator uses the raw percentages you enter. If the difference is more than a rounding point, check whether a category is weighted or whether a score has been dropped.",
      },
    ],
  },

  "weighted-grade-calculator": {
    name: "Weighted Grade Calculator",
    short: "Combine homework, quizzes, tests and exams using category weights.",
    title: "Weighted Grade Calculator — Calculate Your Class Grade by Category",
    description:
      "Add your grading categories, set each weight and enter your average to see your weighted overall grade and exactly how much each category contributes.",
    h1: "Weighted Grade Calculator",
    lede: "Turn homework, quizzes, tests and exams into one overall grade — and see which category is pulling it up or down.",
    steps: [
      "Name each grading category from your syllabus (homework, quizzes, tests, final).",
      "Enter the weight of each category as a percentage.",
      "Enter your current average in that category.",
      "Press Calculate to see the weighted total and each category's contribution in points.",
    ],
    formula:
      "Weighted grade = Σ (category weight × category grade) ÷ 100\n\nEach category contributes weight × grade ÷ 100 points. If the weights do not add up to 100%, the result is normalised by the total weight you entered.",
    example:
      "Homework 20% at 92, quizzes 20% at 88, tests 35% at 84 and final 25% at 90 gives 18.4 + 17.6 + 29.4 + 22.5 = 87.9%. Homework looks like your strongest category, but the tests carry 35% of the grade, so one point on a test is worth almost twice one point of homework.",
    sections: [
      {
        h: "How weighted grades work",
        p: "A weighted grade gives each category a share of the final mark. Instead of averaging every score equally, the category weight decides how much each one counts. A 95% in a category worth 10% adds 9.5 points; an 80% in a category worth 40% adds 32 points. That is why a single test can matter more than a whole term of homework.",
      },
      {
        h: "What if my weights do not add up to 100%?",
        p: "Some syllabi leave a category unweighted, or your teacher may add a participation category later. The calculator warns you when the weights miss 100% and shows a normalised result based on the total you entered, so you still get a usable estimate instead of a misleading number.",
      },
      {
        h: "Where to find your weights",
        p: "The course syllabus or the grading breakdown in your school portal lists the weights. If two documents disagree, ask your teacher which one applies — the difference can be several points on the final grade.",
      },
    ],
    faqs: [
      {
        q: "Can I use points instead of percentages for a category?",
        a: "Convert the points to a percentage first: points earned ÷ points possible × 100. For example 180 out of 200 is 90%. Then enter 90 as the category grade.",
      },
      {
        q: "Should I include a category I have not been graded on yet?",
        a: "Leave it out to see your grade so far, or enter your best estimate to project the final result. The total weight tells you how much of the course is still undecided.",
      },
      {
        q: "How is this different from a simple average?",
        a: "A simple average treats every score as equally important. A weighted average multiplies each score by its share of the grade, which is how most courses are actually marked.",
      },
    ],
  },

  "gpa-calculator": {
    name: "GPA Calculator",
    short: "Turn course grades and credit hours into a grade point average.",
    title: "GPA Calculator — Calculate Your Grade Point Average by Credit Hour",
    description:
      "Enter each course grade and credit hours to calculate a credit-weighted GPA on a 4.0, 4.3 or 5.0 scale, with editable grade points for your school's own system.",
    h1: "GPA Calculator",
    lede: "Add your courses, choose the grading scale your school uses, and get a credit-weighted grade point average.",
    steps: [
      "Choose the grading scale your school uses, or edit the grade points yourself.",
      "Add each course and pick the letter grade you received.",
      "Enter the credit hours for each course.",
      "Press Calculate to see your GPA, total credits and the quality points behind it.",
    ],
    formula:
      "GPA = Σ (grade points × credit hours) ÷ Σ credit hours\n\nA three-credit A (4.0) contributes 12 quality points; a three-credit B (3.0) contributes 9. Total quality points divided by total credits gives the GPA.",
    example:
      "Four courses: A in a 3-credit course (12), B+ in a 4-credit course (13.2), A− in a 3-credit course (11.1) and B in a 2-credit course (6). Total = 42.3 quality points over 12 credits, so the GPA is 3.53.",
    sections: [
      {
        h: "How GPA is calculated",
        p: "GPA is a weighted average of grade points, weighted by credit hours. A course that meets five hours a week usually carries more credits than a two-hour elective, so it moves your GPA more. That is why a B in a heavy course can hurt more than a B in a light one.",
      },
      {
        h: "Why schools disagree about grade points",
        p: "Some schools use a 4.0 scale where an A+ is still 4.0, others give an A+ 4.3, and many high schools run a 5.0 scale where honours and AP courses earn extra points. Some schools do not count plus and minus grades at all. Use the editable scale so the result matches your school's published policy instead of a generic assumption.",
      },
      {
        h: "Weighted vs unweighted GPA",
        p: "An unweighted GPA treats every course the same. A weighted GPA adds extra points for harder courses, so it can go above 4.0. Colleges often recalculate a GPA in their own system, so both numbers can be correct at the same time.",
      },
    ],
    faqs: [
      {
        q: "Do failed courses count in my GPA?",
        a: "Usually yes, as zero grade points while still counting the credits, which is why an F is so damaging. Some schools exclude courses you retake. Enter the grade your school actually records.",
      },
      {
        q: "How do pass/fail courses affect GPA?",
        a: "Most schools leave pass/fail credits out of the GPA calculation entirely. Check your transcript rules before adding them.",
      },
      {
        q: "Can my GPA go above 4.0?",
        a: "Only on a weighted scale, or where an A+ earns 4.3. On a standard unweighted 4.0 scale the maximum is 4.0.",
      },
    ],
  },

  "semester-gpa-calculator": {
    name: "Semester GPA Calculator",
    short: "Work out one semester's GPA subject by subject.",
    title: "Semester GPA Calculator — Term GPA by Subject and Credit Hour",
    description:
      "Calculate your GPA for a single semester or term. Add each subject with its grade and credit hours and see the course-by-course breakdown.",
    h1: "Semester GPA Calculator",
    lede: "Calculate the GPA for one term, subject by subject, using the same credit-weighted formula your school uses.",
    steps: [
      "Pick the grading scale for your school.",
      "Add every subject you took this semester.",
      "Enter the letter grade and the credit hours for each subject.",
      "Press Calculate for your term GPA and the quality points behind it.",
    ],
    formula:
      "Semester GPA = Σ (grade points × credit hours) ÷ Σ credit hours for that term only",
    example:
      "Five subjects worth 3, 4, 3, 3 and 2 credits with grades A, B, A−, C+ and B give quality points of 12, 12, 11.1, 6.9 and 6 — 48 points over 15 credits, a semester GPA of 3.20.",
    sections: [
      {
        h: "Semester GPA vs cumulative GPA",
        p: "A semester GPA covers one term. A cumulative GPA blends every term you have completed. A strong semester can lift a weak cumulative GPA, but the effect shrinks as your total credits grow — which is why a 15-credit semester barely moves a 90-credit transcript.",
      },
      {
        h: "Drop a course? Check the deadline first",
        p: "A dropped course usually leaves no grade on the transcript, but a withdrawal may appear as a W. Neither normally changes your GPA, though a W can affect financial aid or full-time status. Confirm with your advisor before the deadline passes.",
      },
    ],
    faqs: [
      {
        q: "Should I include courses I am currently taking?",
        a: "You can, using your expected grades, to project the term. The result is a forecast, not an official GPA.",
      },
      {
        q: "What if my subjects have different credit values?",
        a: "That is exactly what this calculator handles: each subject is weighted by its credits, so a 4-credit course counts more than a 2-credit one.",
      },
    ],
  },

  "grade-percentage-calculator": {
    name: "Grade Percentage Calculator",
    short: "Convert points earned into a percentage and a letter grade.",
    title: "Grade Percentage Calculator — Points to Percentage and Letter Grade",
    description:
      "Enter points earned and points possible to get the exact percentage, plus the letter grade on your school's scale with editable grade boundaries.",
    h1: "Grade Percentage Calculator",
    lede: "Turn any score into a percentage and see which letter grade it corresponds to.",
    steps: [
      "Enter the points you earned.",
      "Enter the total points possible.",
      "Press Calculate for the percentage.",
      "Open the grading scale to match your school's letter-grade boundaries.",
    ],
    formula: "Percentage = (points earned ÷ points possible) × 100",
    example: "42 out of 50 is 42 ÷ 50 × 100 = 84%. On a standard scale with 83–86 as a B, that is a B.",
    sections: [
      {
        h: "Why percentages and letter grades disagree",
        p: "A percentage is objective: 84% is 84%. A letter grade depends on the scale your school publishes. One school calls 84% a B, another calls it a B+, and a third rounds it to 85 and then calls it a B+. The percentage is the fact; the letter is the policy.",
      },
      {
        h: "Rounding matters more than you think",
        p: "An 89.5% can become an A− or a B+ depending on whether your school rounds up. Keep the decimal places until the final step, then apply your school's rounding rule once.",
      },
    ],
    faqs: [
      {
        q: "Can I calculate a percentage for a test with extra credit?",
        a: "Yes. Add the extra credit to the points earned. If the extra credit is added to the total possible instead, increase the total instead.",
      },
      {
        q: "How do I find my grade for a single assignment?",
        a: "Use points earned and points possible for that assignment only. For a whole course, use the current grade calculator or the weighted grade calculator.",
      },
    ],
  },

  "exam-score-calculator": {
    name: "Exam Score Calculator",
    short: "Score a test from correct and incorrect answers, with penalty options.",
    title: "Exam Score Calculator — Test Score from Correct and Wrong Answers",
    description:
      "Enter the number of questions, correct answers and any wrong-answer penalty to get your exam percentage and letter grade instantly.",
    h1: "Exam Score Calculator",
    lede: "Score a test from the number of correct answers — including tests that subtract points for wrong answers.",
    steps: [
      "Enter the total number of questions.",
      "Enter how many you answered correctly and how many you got wrong.",
      "If your test penalises wrong answers, enter the penalty per wrong answer (0.25 for the common quarter-point rule).",
      "Press Calculate for your exam score.",
    ],
    formula:
      "Score = (correct − penalty × wrong) ÷ total questions × 100\n\nWith no penalty, this is simply correct ÷ total × 100.",
    example:
      "40 questions, 34 correct, 6 wrong and a 0.25 penalty: (34 − 1.5) ÷ 40 × 100 = 81.25%. Without the penalty the same paper would score 85%.",
    sections: [
      {
        h: "Why some tests subtract points",
        p: "Multiple-choice tests with four or five options often subtract a fraction of a point for a wrong answer so guessing does not pay. The quarter-point rule is the most common: four wrong answers cancel one correct answer. Your raw number correct stays the same; the penalty changes the final score.",
      },
      {
        h: "Blank answers are not wrong answers",
        p: "Leave blank answers out of both the correct and wrong counts. They score zero either way, but they do not trigger a penalty.",
      },
    ],
    faqs: [
      {
        q: "How do I score a test marked out of points instead of questions?",
        a: "Use the grade percentage calculator with points earned and points possible. The maths is identical when every question carries the same value.",
      },
      {
        q: "What score do I need to pass?",
        a: "Passing marks vary: 60%, 65% or 70% depending on the school and the subject. Check your syllabus rather than assuming.",
      },
    ],
  },

  "current-grade-calculator": {
    name: "Current Grade Calculator",
    short: "See exactly where you stand from the work you have been graded on.",
    title: "Current Grade Calculator — What Is My Grade Right Now?",
    description:
      "Add each graded assignment with points earned and points possible to see your current class percentage and letter grade.",
    h1: "Current Grade Calculator",
    lede: "Add the work you have been graded on so far and see your grade in the class today.",
    steps: [
      "List each graded item: quiz, essay, test or project.",
      "Enter the points earned and the points possible for each one.",
      "Add rows for every graded item you want to include.",
      "Press Calculate for your current percentage and letter grade.",
    ],
    formula: "Current grade = (total points earned ÷ total points possible) × 100",
    example:
      "Quiz 18/20, essay 42/50 and test 76/100 give 136 points out of 170, which is 80%. The same scores averaged as percentages (90, 84, 76) would give 83.3% — the points method is the one most courses use.",
    sections: [
      {
        h: "Points-based or weighted?",
        p: "This calculator uses points, which suits courses where every assignment is worth a number of marks. If your syllabus weights categories such as homework 20% and tests 40%, use the weighted grade calculator instead — the two methods give different answers.",
      },
      {
        h: "What is not included",
        p: "Only the work you have entered counts. Unfinished assignments and the final exam are not in the result, so your current grade can still move a long way.",
      },
    ],
    faqs: [
      {
        q: "Why is my current grade higher than my portal shows?",
        a: "Portals may include a zero for a missing assignment or weight categories differently. Add the missing item with 0 points to see the portal's number.",
      },
      {
        q: "Can I use this to predict my final grade?",
        a: "Use it for your grade so far, then take that number to the final grade calculator along with the final exam weight.",
      },
    ],
  },

  "attendance-calculator": {
    name: "Attendance Percentage Calculator",
    short: "Track your attendance rate and how many classes you can still miss.",
    title: "Attendance Percentage Calculator — Rate and Classes You Can Miss",
    description:
      "Calculate your attendance percentage from classes attended and classes held, and see how many more classes you can miss before dropping below your school's minimum.",
    h1: "Attendance Percentage Calculator",
    lede: "See your attendance rate and how much room you have before you fall below the minimum.",
    steps: [
      "Enter the number of classes you attended.",
      "Enter the number of classes held so far.",
      "Enter your school's minimum attendance percentage.",
      "Press Calculate to see your rate and how many classes you can still miss.",
    ],
    formula:
      "Attendance rate = (classes attended ÷ classes held) × 100\n\nAllowed absences at a target of T% = ⌊classes held × (1 − T ÷ 100)⌋",
    example:
      "34 classes attended out of 40 gives 85%. With a 90% requirement, the maximum allowed absences are ⌊40 × 0.10⌋ = 4, and you already have 6, so you are below the target by 2 classes.",
    sections: [
      {
        h: "How attendance percentages work",
        p: "Attendance is usually a simple ratio of sessions attended to sessions held. Some schools count tardies as a fraction of an absence, and some count only unexcused absences. The ratio here uses the numbers you enter, so adjust for your school's rules.",
      },
      {
        h: "Why the number keeps changing",
        p: "Every new class adds one to both the numerator and the denominator if you attend, which slowly pulls your rate toward 100%. Missing a class adds only to the denominator, which is why one absence late in the term hurts less than one early on — but a missed class near an attendance threshold can still cost you credit.",
      },
    ],
    faqs: [
      {
        q: "Does attendance affect my grade?",
        a: "It depends on the school and the course. Some courses include participation in the grade; some schools require a minimum attendance to sit the exam; others only record it. Check your syllabus.",
      },
      {
        q: "How many classes can I miss in total?",
        a: "At a 90% requirement you may miss up to 10% of classes held. The calculator shows the exact allowed number for the classes you enter, rounded down.",
      },
    ],
  },

  "required-assignment-score-calculator": {
    name: "Required Assignment Score",
    short: "The score you need on remaining work to reach your target grade.",
    title: "Required Assignment Score Calculator — What Do I Need on the Rest?",
    description:
      "Enter your current grade, the weight of the work still to come and your target grade to see the score you need on the remaining assignments.",
    h1: "Required Assignment Score Calculator",
    lede: "Find the score you need on the work that is still ahead — a project, a paper, a test or the rest of the term.",
    steps: [
      "Enter your current grade in the course.",
      "Enter the weight of the remaining work as a percentage of the final grade.",
      "Enter the grade you want to finish with.",
      "Press Calculate to see the score you need on that remaining work.",
    ],
    formula:
      "Required score = (Target grade − Current grade × (1 − remaining weight)) ÷ remaining weight",
    example:
      "You hold 82%, the remaining project is worth 25% and you want 88%: (88 − 82 × 0.75) ÷ 0.25 = (88 − 61.5) ÷ 0.25 = 106%. The project alone cannot get you there, so the target needs to come down or another category needs to improve.",
    sections: [
      {
        h: "Same formula, different question",
        p: "This is the final grade formula applied to any piece of remaining work. The only thing that changes is the label: instead of the final exam weight you enter the weight of whatever is still to be graded.",
      },
      {
        h: "When the answer is impossible",
        p: "If the required score is above 100%, that single piece of work cannot lift you to the target. Ask whether other categories can still improve, whether extra credit exists, or whether the target should be adjusted before you plan your effort.",
      },
    ],
    faqs: [
      {
        q: "What if several assignments are left?",
        a: "Add their weights together and enter the total as the remaining weight. The result is the average score you need across all of them.",
      },
      {
        q: "Does this include work already graded?",
        a: "Yes — your current grade already reflects it. Only the weight of the work still to come goes in the weight field.",
      },
    ],
  },

  "percentage-calculator": {
    name: "Percentage Calculator",
    short: "Percent of a number, percent change, and how much one value is of another.",
    title: "Percentage Calculator — Percent Of, Percent Share and Percent Change",
    description:
      "A three-mode percentage calculator: find a percentage of a number, express one value as a percentage of another, or calculate percentage increase and decrease.",
    h1: "Percentage Calculator",
    lede: "Three everyday percentage questions, answered with the exact formula.",
    steps: [
      "Choose the question you are asking: percent of a number, a share of another value, or a change between two values.",
      "Enter the two numbers.",
      "Press Calculate. The result appears with the working shown.",
    ],
    formula:
      "Percent of a number: (percent ÷ 100) × value\nShare: (part ÷ whole) × 100\nChange: ((new − old) ÷ |old|) × 100",
    example:
      "25% of 80 is 0.25 × 80 = 20. 20 out of 80 is 25%. A rise from 80 to 96 is ((96 − 80) ÷ 80) × 100 = 20%.",
    sections: [
      {
        h: "Percentage points vs percent",
        p: "Going from 80% to 90% is a rise of 10 percentage points, but a 12.5% increase. Exam boards, news reports and grade boundaries mix the two constantly, so check which one is meant.",
      },
      {
        h: "Where students use this most",
        p: "Working out how much a category contributes to a grade, how much a score improved between two tests, or what a discount does to a textbook price. The share mode is the same maths as a grade percentage.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate a percentage decrease?",
        a: "Use the change mode with the larger number first. A drop from 96 to 80 gives −16.7%, meaning a 16.7% decrease.",
      },
      {
        q: "What if the starting value is zero?",
        a: "Percentage change from zero is undefined, because you cannot divide by zero. The calculator reports no result in that case.",
      },
    ],
  },

  "cumulative-gpa-calculator": {
    name: "Cumulative GPA Calculator",
    short: "Merge your existing GPA with a new term to see your cumulative GPA.",
    title: "Cumulative GPA Calculator — Combine Your GPA with a New Term",
    description:
      "Combine your existing GPA and credit hours with a new term's GPA and credits to see your new cumulative GPA before results are official.",
    h1: "Cumulative GPA Calculator",
    lede: "See what your overall GPA becomes after this term — before the transcript updates.",
    steps: [
      "Enter your current cumulative GPA.",
      "Enter the total credit hours behind that GPA.",
      "Enter the GPA you expect this term and its credit hours.",
      "Press Calculate for your new cumulative GPA.",
    ],
    formula:
      "New cumulative GPA = (GPA₁ × credits₁ + GPA₂ × credits₂) ÷ (credits₁ + credits₂)",
    example:
      "A 3.40 GPA over 60 credits plus a 3.80 term over 15 credits gives (204 + 57) ÷ 75 = 3.48. The strong term lifts the average by only 0.08 because 60 old credits outweigh 15 new ones.",
    sections: [
      {
        h: "Why old credits dominate",
        p: "A cumulative GPA is an average of every credit you have taken. The more credits you already have, the harder it is to move the number. That is why a single bad semester early on follows students longer than a single good one later.",
      },
      {
        h: "Use quality points if you have them",
        p: "If your transcript shows quality points and attempted credits, the calculation is exact. If you only know the GPA, this formula gives the same answer, because the old GPA already encodes those quality points.",
      },
    ],
    faqs: [
      {
        q: "Does this replace my school's official GPA?",
        a: "No. It is a projection based on the numbers you enter. Your registrar applies its own rules on repeated courses, transfer credits and rounding.",
      },
      {
        q: "How many credits do I use for the current term?",
        a: "Use the credits you are enrolled in, not the number of courses. A typical full-time term is 12–18 credits.",
      },
    ],
  },

  "grade-point-converter": {
    name: "Grade Point Converter",
    short: "Convert between letter grades, percentages and grade points.",
    title: "Grade Point Converter — Letters, Percentages and Grade Points",
    description:
      "Convert a letter grade to grade points, a percentage to a letter grade, or grade points back to a letter, using an editable scale that matches your school.",
    h1: "Grade Point Converter",
    lede: "Move between letters, percentages and grade points without guessing your school's scale.",
    steps: [
      "Choose which direction you are converting.",
      "Enter the letter grade, percentage or grade point value.",
      "Open the grading scale to match your school's boundaries and points.",
      "The conversion updates as you change the scale.",
    ],
    formula:
      "Grade points come from the school's scale, not from a universal formula. Percentages map to letters through the minimum percentage for each letter.",
    example:
      "On a standard US scale a B+ is 3.3 grade points and covers 87–89%. On a 5.0 weighted scale the same B+ is 4.3 points — the letter is identical, the points are not.",
    sections: [
      {
        h: "No universal conversion exists",
        p: "A percentage is a percentage everywhere, but what counts as an A varies from 90% to 93% depending on the school, and grade points vary from a 4.0 to a 5.0 scale. Use the editable table to match the policy printed in your student handbook.",
      },
      {
        h: "Why A+ is often still 4.0",
        p: "Many universities cap grade points at 4.0 and treat an A+ as an A. Others award 4.3. Neither is wrong — they are different policies, which is why a converted GPA can differ from a school's official one.",
      },
    ],
    faqs: [
      {
        q: "How do I convert a percentage to a 4.0 GPA?",
        a: "Find the letter grade your school assigns to that percentage, then read the grade points for that letter. A direct percentage-to-GPA formula does not exist because the mapping is a school policy.",
      },
      {
        q: "Can I save my own scale?",
        a: "Yes. The scale you edit is stored in your browser and used by the GPA, percentage and converter tools on this device.",
      },
    ],
  },

  "study-time-calculator": {
    name: "Study Time Calculator",
    short: "Plan how much study time you need before an exam.",
    title: "Study Time Calculator — How Many Hours Do I Need to Study?",
    description:
      "Estimate the total study time your revision needs, then see how many minutes a day and how many focused sessions it takes before the exam.",
    h1: "Study Time Calculator",
    lede: "Turn your revision list into a realistic daily plan before the exam.",
    steps: [
      "Enter how many topics or chapters you need to cover.",
      "Estimate the minutes each topic needs — reading, notes and practice.",
      "Enter how many days you have until the exam.",
      "Add your session length and how many sessions you can do per week.",
    ],
    formula:
      "Total study time = topics × minutes per topic\nStudy per day = total study time ÷ days until the exam\nSessions needed = ⌈total study time ÷ session length⌉",
    example:
      "12 topics at 25 minutes is 300 minutes, or 5 hours. With 7 days left that is about 43 minutes a day — two 25-minute Pomodoro sessions with a short break between them.",
    sections: [
      {
        h: "Why active study beats rereading",
        p: "A realistic plan leaves room for recall practice: closing the book and writing what you remember, then checking. Twenty-five focused minutes of self-testing usually beats an hour of highlighting, which is why the session length here defaults to a Pomodoro.",
      },
      {
        h: "Leave a buffer",
        p: "Plan to finish a day early. Schedules slip, and the last evening before an exam is better spent on a light review than on covering new material. If the daily number looks impossible, cut the scope rather than the sleep.",
      },
    ],
    faqs: [
      {
        q: "How long should a study session be?",
        a: "Most students focus best in 25–50 minute blocks with a 5–10 minute break. Longer sessions work if you take real breaks and change activity.",
      },
      {
        q: "What if I have less time than the plan needs?",
        a: "Prioritise the topics most likely to be examined and the ones you understand least. The calculator shows the honest total so you can decide what to cut.",
      },
    ],
  },

  "study-timer": {
    name: "Study Timer",
    short: "A Pomodoro timer with custom study and break lengths.",
    title: "Study Timer — Free Pomodoro Timer for Studying",
    description:
      "A free Pomodoro study timer with adjustable focus and break lengths, completed-round tracking and optional sound. No account, nothing to install.",
    h1: "Study Timer",
    lede: "A focus timer that runs in your browser: choose your lengths, start, and let it keep the time.",
    steps: [
      "Set your focus length — 25 minutes is the classic Pomodoro.",
      "Set a short break, usually 5 minutes.",
      "Press Start and study until the timer finishes.",
      "When it sounds, take the break and start the next round.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "How the Pomodoro technique works",
        p: "You work in short, fixed blocks and rest between them. The fixed end makes starting easier, and the break keeps attention from fading. After four rounds, take a longer break of 15–30 minutes.",
      },
      {
        h: "Make the timer work for you",
        p: "If 25 minutes feels short, try 50 with a 10-minute break. If you keep losing focus, drop to 15. The right length is the one you can repeat five times without dreading the next round.",
      },
    ],
    faqs: [
      {
        q: "Does the timer keep running if I close the tab?",
        a: "No. The timer runs in the page, so keep the tab open. For a phone, keep the screen on or use your device's own timer.",
      },
      {
        q: "Can I turn the sound off?",
        a: "Yes — use the sound toggle in the top right of the timer. Your choice applies immediately.",
      },
    ],
  },

  "study-planner": {
    name: "Study Planner",
    short: "Plan tasks by subject and date — saved on your own device.",
    title: "Study Planner — Organise Schoolwork by Subject and Date",
    description:
      "A simple study planner: add tasks, assign a subject and date, tick them off, and keep everything saved in your browser without an account.",
    h1: "Study Planner",
    lede: "A short list of what to do next, organised by subject and date.",
    steps: [
      "Write the task — be specific, like “finish chapter 4 questions”.",
      "Add the subject so you can filter your list later.",
      "Set a date if the task has a deadline.",
      "Tick tasks off as you finish them; they stay saved on this device.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Small tasks get done",
        p: "“Study biology” is hard to start. “Read pages 40–52 and write five questions” is easy to start and easy to finish. Break each subject into tasks you could complete in one sitting.",
      },
      {
        h: "Saved locally, not online",
        p: "Your planner is stored in this browser only. Nothing is uploaded, and there is no account to sign into — but it also will not follow you to another device or survive clearing your browser data.",
      },
    ],
    faqs: [
      {
        q: "Where are my tasks stored?",
        a: "In your browser's local storage on this device. They are never sent to a server.",
      },
      {
        q: "Can I use the planner on my phone?",
        a: "Yes, the planner works on any screen size. Tasks are saved separately on each device and browser you use.",
      },
    ],
  },

  "exam-countdown": {
    name: "Exam Countdown",
    short: "Count down the days to every exam on your list.",
    title: "Exam Countdown — Days Until Your Next Exam",
    description:
      "Add your exam dates and see how many days are left before each one. Countdowns are saved in your browser, with no account needed.",
    h1: "Exam Countdown",
    lede: "Every exam on one list, with the days remaining in front of you.",
    steps: [
      "Type the exam name and pick the date.",
      "Add as many exams as you need.",
      "Read the days remaining next to each exam.",
      "Delete an exam once it is done.",
    ],
    formula: null,
    example: null,
    sections: [
      {
        h: "Why a countdown helps",
        p: "A date on a syllabus is easy to ignore; a number of days left is not. Seeing “6 days left” turns a vague intention into a plan you can act on today.",
      },
      {
        h: "Plan backwards from the date",
        p: "Take the days remaining and divide your revision into blocks — one topic per block, with the final block kept for practice papers. The study time calculator turns that into minutes per day.",
      },
    ],
    faqs: [
      {
        q: "How are the days counted?",
        a: "The countdown compares today's date with the exam date, so an exam tomorrow shows 1 day left and an exam today shows “Today”.",
      },
      {
        q: "Are my exams saved?",
        a: "Yes, in your browser on this device. They are not uploaded anywhere.",
      },
    ],
  },
};

export default tools;