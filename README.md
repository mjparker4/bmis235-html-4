# Business Law Exam Prep

**Name:** Matthew Parker

**GU username:** mparker13

**Live site:** https://bmis235-html-4.mparker13.workers.dev

**Repo:** https://github.com/mjparker4/bmis235-html-4

## The problem

My problem statement is at the top of the home page, written by me without AI:

> In Business Law, I struggle on the exams with the conceptual and fill-in-the-blank questions.
> I know this because my average score pre-curve on tests is a 71, and I got a 72 on a practice exam.
> It will be fixed when I can get at least an 80% on the practice test.

## The tools

All four tools cover the material for the Business Law final, Modules 19–23: partnerships; limited partnerships, LLCs, and LLPs; corporate formation; stock and shareholder rights; and corporate management.

| Tool | What it targets | My reason for it (written before it was built) |
|---|---|---|
| Flashcards | The terms and definitions both question types depend on | Flashcards to help learn the material |
| Fill-in-the-Blank | The fill-in-the-blank questions. Pick from four choices, or type the answer like on the exam. | Fill in the blank to study |
| Scenario Practice | The conceptual questions: 31 exam-style fact patterns where you pick what happens and see the rule that decides it | Scenario practice to study |
| Cheat Sheet | Review: the whole final on one printable page, with everything I missed in the other tools flagged | |

The tools don't use AI when you use them. The questions and cards come from a lesson file (`notes.js`) and are run by JavaScript in the browser.

## Changes from classmate testing

James tested the site and said the scenario questions were kind of basic and should be more complex. So all of them were rewritten as exam-style fact patterns. They have more facts than you need, so you have to pick out the ones that matter. Some cover several events at once, like matching three events to three types of dissolution. Some need a calculation, like distributing a partnership's assets, book value, or preemptive rights. And the wrong answers sound right, often a real rule applied to the wrong situation.

## How the content was checked for accuracy

Every term, fill-in-the-blank, and scenario comes from my class slides for Modules 19–23. Where the slides only list a term, like de jure and de facto corporations, corporation by estoppel, cumulative preferred stock, derivative suits, and mergers vs. consolidations, the definition comes from the textbook (Anderson's Business Law). Each fill-in-the-blank has one right answer and three wrong ones, written by hand and checked one by one so only one answer is right.

That check caught real mistakes:
- "Obedience" was offered as a wrong answer for the duties partners owe each other. The textbook lists obedience as a partner duty, so it was replaced.
- "Consolidation" was offered as a wrong answer for how a corporation can end. In a consolidation, the old corporations stop existing, so it was arguably right and was replaced.
- "Corporation by charter" sounded too real to be a fair wrong answer, and one wrong answer was a joke. Both were replaced.

Testing also found two bugs, which were fixed. In type-it-in mode, pressing Enter skipped past the feedback, and typed answers like "profit and loss" weren't accepted for "profits and losses."

Module 24 (Catholic Intellectual Tradition) isn't covered, because its slides are almost all pictures, with not enough text to build questions from.

## Did it work?

This is on the home page, in my own words: how I used the tools, my new practice test score compared to my 72 and the 80% goal, my classmate tester and the change I made, and what I decided versus what AI built.

## What I decided vs. what AI built

**I decided:** the problem and the evidence for it (my 71 test average and my 72 practice exam), what "fixed" means (80% on a practice test), that the tools should cover the final's modules, which tools to build and why, and the class material everything is checked against (my slides, the textbook, and my study sheet).

**Claude built (using Claude Code connected to this repo):** all the code and the lesson content in `notes.js`, written from my slides and the textbook. It also redesigned the home page around my problem statement and tested everything in a browser.
