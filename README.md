<div align="center">

<h1>🌱 &nbsp;Plants Lab</h1>

**Cambridge IGCSE Biology 0610 · the plant topics — 6, 8, 14.5, 16.3 and 18.2**

[![Open the lab](https://img.shields.io/badge/▶_Open_the_lab-0969DA?style=for-the-badge&logoColor=white)](https://nlcsbiology.com/plants-lab/)

![12 stations](https://img.shields.io/badge/12-stations-3D7A54)
![116 questions](https://img.shields.io/badge/116-questions-8F5D09)
![Marks itself](https://img.shields.io/badge/questions-mark_themselves-0B6A8C)
![No sign-up](https://img.shields.io/badge/students-no_sign--up_needed-6FA287)

by **Dr Daniel Mompel Riera**

</div>

![The Plants Lab: the plant on the left at its seed stage, the station A seed wakes open on the right](docs/img/screen.jpg)

---

## What a student does

Click a part of the plant and work through what it does: the theory in the wording the exam wants,
the pictures from the lessons, the videos, and questions that say right or wrong — never the answer.

|  |  |
|---|---|
| 🌱 **12 stations** | a seed wakes · roots and water uptake · xylem and phloem · the leaf · photosynthesis · water up, water out · the potometer · sugar on the move · growing towards the light · the flower · from flower to seed · built for its place |
| ✍️ **116 questions** | fill the gaps · drag & drop · multiple choice · put in order · match up · sort into groups · **tick a grid** · **click the picture** |
| 🔬 **The exam's pictures** | a real leaf, root and stem cut across and stained, with the layers to find; a half-flower to label; wheat anthers to point at; a leaf tested for starch |
| 🧪 **The investigations** | germination, the starch test, limiting factors, a seedling on its side — each one worked through as the exam sets it |
| 🔬 **A potometer you run** | choose the plant, set light, temperature, humidity, wind, the leaves, the joint at the bung and the time, start the clock and watch the bubble; record runs into a table, get a mean when you repeat one, use a shoot from another plant for a true replicate, and a graph that picks its own axis from what you changed — with as many lines as you like, one table each, to compare a plant against a plant or the fan against still air |
| 🎯 **Evaluating it** | systematic and random error, accuracy, precision, reliability and validity, in the potometer — taught from the students' own guide and tested in the questions; the results table keeps up to five trials per set of conditions and works out the mean, standard deviation, standard error and a 95 % confidence interval, each explained on a click, with error bars or a confidence band on the graph |
| 🎞 **Seven lesson videos** | germination, the coloured-flower experiment, water uptake, water transport, the potometer, transport in the stem, photosynthesis — the ones shown in class, built in — plus four films embedded from YouTube (a bean time-lapse and three tropism demonstrations) |
| 📖 **A shared glossary** | one wording per term, the same in every lab; press 한국어, 中文 or 日本語 to see each word's name in Korean, Chinese or Japanese (the definitions stay in English) |
| 🗣 **Command phrases** | a button beside the glossary: what the words after the command word ask for (*State why* wants a reason, *Describe the results* none), one line a phrase, each with a real exam question |
| 🎓 **IB and beyond, your choice** | a switch at the top of every station's Learn tab, *Show IB and beyond the syllabus*: on the first time a pupil opens the lab; turned off, it hides the IB lines and the ideas beyond the IGCSE syllabus, and the lab remembers the choice |
| ✏️ **Typed answers** | hyphens and spaces do not count (*semi-permeable* = *semipermeable*); the right word with another ending or a small spelling slip counts as right, shown in amber with a short note so the pupil puts it right; a word that could be another term is never accepted by its sound |

> [!NOTE]
> **The right answers are stored only as scrambled fingerprints.** The lab can tell a student they
> are wrong, but its questions cannot show what *right* is. The explanations of the multiple-choice
> options are published with the lab, scrambled, for the pupils whose teacher gives them the Accommodation:
> each sees an explanation after a second wrong try. Someone who unscrambles them could learn an
> answer. How that works is explained below.

## Where it sits

Behind the [Plants Hub](https://nlcsbiology.com/plants-hub/), one shelf of the
[Biology Hub](https://nlcsbiology.com/biology-hub/) — the front door to every Biology app
here. The **← Plants** button goes back up, and a stage of the plant on that hub opens the
matching station here.

> [!TIP]
> **Want your students' scores in a spreadsheet of your own?**
> Set it up once, for every lab at the same time:
> **[Would you like to see how your students are doing?](https://github.com/Mompel226/biology-hub#-would-you-like-to-see-how-your-students-are-doing)**

<details>
<summary><b>Behind the scenes</b> — how this lab works, in plain English</summary>

<br>

**One plant, two places.** The plant on the left is not a picture — it is drawn by the page from a
single written description of its parts and the stages it grows through. That same description
draws the plant on the [Plants Hub](https://nlcsbiology.com/plants-hub/), so both show exactly
the same plant and correcting it once corrects it in both. Each station lights the part it is
about, flies to it, and where it helps, sets the sap running or the leaves breathing.

**Why the right answers are not in the page.** This is the part worth understanding.

Anything a web page can show, a student can find by digging around in it. So the answers are
never sent to the student at all. Instead, each question carries a *scrambled fingerprint* of
its answer. When a student answers, the page scrambles what they did in exactly the same way and
compares the two fingerprints. The same answer always makes the same fingerprint, so a match
means they were right.

Scrambling only works one way — you cannot start from a fingerprint and work back to the answer.
So no fingerprint can say what the right answer is. It can only ever say *not that one*.

The real answers live in one file on my own computer, which is never published.

**The one exception: the explanations (since 8 October 2026).** For a pupil whose teacher has
switched on the Accommodation, the page fetches `js/data/whys.js` and, after a second, different
wrong try at a multiple-choice question, shows the explanation of each option they chose. That file
is public like every file here and scrambled with a key the page itself carries, so it is not a
secret: no other pupil's page fetches it, but someone who unscrambles it by hand could learn which
options are right.

**The answers for teachers (since 18 November 2026).** `js/data/answers.lock.json` holds this lab's answers and
explanations, **locked** (AES-256 encryption). The lab's pages never load it. Only the Biology Hub's teacher page opens it,
when a teacher presses **Show the answers** on Homework analysis, with a key kept in the labs script's settings and on the
author's computer, never in this repository. Without that key the file cannot be read. How it works, and what it means for a
school running its own copy: the Biology Hub's README, *Teacher mode, and the teacher page*.

**What is shared with the other labs.** Drawing a question, handling the dragging, the marking,
the sync between devices, the widgets that the theory pages are built from, the glossary and the
plant are all kept in one place and copied in whenever a lab is rebuilt, so a fix reaches every
lab at once. What belongs to this lab alone is its content: the 12 stations, the 116 questions,
the pictures, the videos, and the twelve small interactive pieces of theory — a seed that
germinates, an equation that assembles, a graph of limiting factors, a starch test, a potometer,
a seedling that bends, a flower to label, a pollen tube that grows.

**Rebuilding it** (only needed if you change the content). One command reads the master file
with the answers in it and writes out the published version with only the fingerprints. It
refuses to finish unless every answer still marks correctly.

The `tools/` named here stay on Daniel's computer: they are not in this repository (since 18 Oct 2026).

```
node tools/build.mjs
```

**Copying it for your own school.** Everything the page needs is in this repository, so a copy
runs straight away. You cannot change the questions, because the file with the answers was never
published. If you just want to use the lab, send your students the link — there is nothing to
copy.

Picture and video credits: [`assets/photos/CREDITS.md`](assets/photos/CREDITS.md).

Pronunciation: the 🔊 UK and 🔊 US buttons beside the hard words play the Cambridge Dictionary's own recordings from its website (© Cambridge University Press & Assessment; nothing of theirs is stored here), with Wikimedia Commons recordings as the backup: [`assets/say/CREDITS.md`](assets/say/CREDITS.md).

</details>

Made by **Dr Daniel Mompel Riera** ·
[dmompelriera@nlcsjeju.kr](mailto:dmompelriera@nlcsjeju.kr)

## Licence

| What | Licence |
|---|---|
| **The software** — everything that runs: JavaScript, Apps Script, Python, Swift, HTML structure, CSS, build tools | [AGPL-3.0](LICENSE) |
| **The teaching material** — question text, explanations, diagrams and images I made, wherever they are stored | [CC BY-NC-SA 4.0](LICENSE-CONTENT) |

**In plain English.** Use it, change it, run it for your students — free, and you never need to ask.
If you change the software and let anyone else use it, *including over a network*, you have to publish
your source under the same licence. You may not sell the teaching material or use it commercially, and
the credit has to stay.

**Not covered:** third-party images and media keep their own licences — see the picture credits.

© 2026 Dr Daniel Mompel Riera. I hold the copyright, so I can grant other terms: if you want to use any of
this commercially, ask me at <dmompelriera@nlcsjeju.kr>.
