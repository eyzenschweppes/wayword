# Wayword

[English course](https://eyzenschweppes.github.io/wayword/?lang=en) · [Cours de français](https://eyzenschweppes.github.io/wayword/?lang=fr)

A browser workbook for learners of French and English. Switch between the two languages at the top of any page. Explanations and navigation are in English. Choose a level between A1 and B2 or take a short, informal check. Each of the 32 lessons per language takes a situation such as borrowing a pencil, misunderstanding an appointment or questioning a research claim and turns it into ten activities.

![French course](paris.png)

![English course](preview.png)

## How to practise

1. Pick a level and start a lesson. Use the number keys or select an answer. Click words to build a sentence and click them again to remove them.
2. Listen at normal or reduced speed. Speech uses the browser's voice for the selected language. The transcript remains available when a voice is missing.
3. Review missed answers in the notebook. A correct retry clears the item. The progress page shows best scores and accuracy by skill.

Use the accent bar for French spelling. Straight and curly apostrophes are equivalent. Accents are part of the target spelling.

Results and the current lesson for each language stay in local browser storage. Reset them under Progress. Different browsers, devices and the hosted and file versions keep separate records. This is a practice resource. The placement check is a suggestion, not a validated CEFR assessment. Typed exercises use a target answer with punctuation and case normalisation, so a valid paraphrase can be marked incorrect.

## Local development

Open `index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory. There is no build step or account.

- `course.js` and `french.js` contain the 64 lessons. A lesson consists of a header, two grammar gaps, an ordering task, three vocabulary items, a dialogue, a listening passage and a reading passage.
- `engine.js` creates the ten activities, handles scoring and collects errors. The last activity revisits a grammar pattern through dictation.
- `app.js` renders the screens. `landscape.js` and `paris.js` draw the London and Paris scenes in SVG.
- Run `node test.cjs` to validate the task bank and the review and placement logic.

## Credits

The initial code, illustrations and lesson drafts were developed with OpenAI Codex. The materials are intended for further testing with learners. Icons by Lucide contributors, see [license](LICENSE-icons.txt).
