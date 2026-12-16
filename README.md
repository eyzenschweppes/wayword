# Wayword

[Open the English studio](https://eyzenschweppes.github.io/wayword/)

A browser workbook for English learners. Choose a level between A1 and B2 or take a short, informal check. Each of the 32 lessons takes a situation such as borrowing a pencil, misunderstanding an appointment or questioning a research claim and turns it into ten activities.

![Course screen](preview.png)

## How to practise

1. Pick a level and start a lesson. Use the number keys or select an answer. Click words to build a sentence and click them again to remove them.
2. Listen at normal or reduced speed. Speech uses the browser's English voice. The transcript remains available when a voice is missing.
3. Review missed answers in the notebook. A correct retry clears the item. The progress page shows best scores and accuracy by skill.

Results and the current lesson stay in local browser storage. Reset them under Progress. Different browsers, devices and the hosted and file versions keep separate records. This is a practice resource. The placement check is a suggestion, not a validated CEFR assessment. Typed exercises use a target answer with punctuation and case normalisation, so a valid paraphrase can be marked incorrect.

## Local development

Open `index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory. There is no build step or account.

- `course.js` contains all lesson material. A lesson consists of a header, two grammar gaps, an ordering task, three vocabulary items, a dialogue, a listening passage and a reading passage.
- `engine.js` creates the ten activities, handles scoring and collects errors. The last activity revisits a grammar pattern through dictation.
- `app.js` renders the screens. `landscape.js` draws the London illustration as SVG.
- Run `node test.cjs` to validate the task bank and the review and placement logic.

## Credits

The initial code, illustrations and lesson drafts were developed with OpenAI Codex. The materials are intended for further testing with learners. Icons by Lucide contributors, see [license](LICENSE-icons.txt).
