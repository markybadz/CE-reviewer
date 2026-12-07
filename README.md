# CE Board Exam Reviewer

A practice app for the Philippine Civil Engineering licensure exam. It covers the three board subjects:

- **MSTE**: Mathematics, Surveying & Transportation Engineering
- **HGE**: Hydraulics & Geotechnical Engineering
- **PSAD**: Structural Design & Construction

## Features

- **Practice mode**: answer an item, check it, and read the worked solution right away.
- **Mock exam mode**: timed session (minutes per item is adjustable), answers and solutions shown at the end, scored against the 70% passing mark.
- **Retry missed items**: run a session with only the questions you got wrong last time.
- **Progress page**: coverage and accuracy per subject, weakest topics, and recent session scores. Progress is saved in the browser (localStorage).

## Run it

No install or build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Add questions

All questions live in `data/questions.js`. Each entry looks like this:

```js
{
  id: "hge-011", subject: "HGE", topic: "Fluid Statics",
  q: "Question stem…",
  choices: ["A", "B", "C", "D"],
  answer: 0,            // index of the correct choice
  solution: "Worked solution shown after answering",
}
```

`subject` must be one of `MSTE`, `HGE` or `PSAD`. Choices are shuffled each time an item is shown.
