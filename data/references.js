// Reference PDFs shown on the References tab. Files live in /references.
// Set to true when the PDFs are copied into /references (local use). Hosted builds leave them out.
window.REFERENCE_FILES_INCLUDED = false;
// year/session are used for sorting; subjects list the board subjects the file covers.
window.REFERENCES = [
  { file: "CE-Board-Exam-November-2008.pdf", title: "CE Board Exam November 2008", year: 2008, session: "Nov", subjects: ["MSTE", "HGE", "PSAD"], pages: 52 },
  { file: "CE-Board-Exam-Math-May-2010.pdf", title: "CE Board Exam Math, May 2010", year: 2010, session: "May", subjects: ["MSTE"], pages: 5 },
  { file: "CE-Board-Exam-May-2011-All-Subjects.pdf", title: "CE Board Exam May 2011, All Subjects", year: 2011, session: "May", subjects: ["MSTE", "HGE", "PSAD"], pages: 10 },
  { file: "CE-Board-Exam-May-2011-Math-and-Surveying.pdf", title: "CE Board Exam May 2011, Math & Surveying", year: 2011, session: "May", subjects: ["MSTE"], pages: 4 },
  { file: "CE-Board-Exam-November-2011-Math-and-Surveying.pdf", title: "CE Board Exam November 2011, Math & Surveying", year: 2011, session: "Nov", subjects: ["MSTE"], pages: 5 },
  { file: "CE-Board-Exam-May-2012-Math-and-Surveying.pdf", title: "CE Board Exam May 2012, Math & Surveying", year: 2012, session: "May", subjects: ["MSTE"], pages: 12 },
  { file: "CE-Board-Exam-May-2013.pdf", title: "CE Board Exam May 2013", year: 2013, session: "May", subjects: ["MSTE", "HGE", "PSAD"], pages: 46 },
  { file: "Civil-Engineering-Board-May-2013.pdf", title: "Civil Engineering Board May 2013 (second copy)", year: 2013, session: "May", subjects: ["MSTE", "HGE", "PSAD"], pages: 46 },
  { file: "CE-Board-Exam-November-2013.pdf", title: "CE Board Exam November 2013", year: 2013, session: "Nov", subjects: ["MSTE", "HGE", "PSAD"], pages: 45 },
  { file: "Civil-Engineering-Board-November-2013.pdf", title: "Civil Engineering Board November 2013 (second copy)", year: 2013, session: "Nov", subjects: ["MSTE", "HGE", "PSAD"], pages: 45 },
  { file: "CE-Board-May-2014.pdf", title: "CE Board May 2014", year: 2014, session: "May", subjects: ["MSTE", "HGE", "PSAD"], pages: 41 },
  { file: "CE-Board-Exam-May-2014-Math-and-Surveying.pdf", title: "CE Board Exam May 2014, Math & Surveying", year: 2014, session: "May", subjects: ["MSTE"], pages: 24 },
  { file: "CE-Board-Exam-November-2015-Math-and-Surveying.pdf", title: "CE Board Exam November 2015, Math & Surveying", year: 2015, session: "Nov", subjects: ["MSTE"], pages: 46 },
  { file: "CE-Board-Exam-May-2016.pdf", title: "CE Board Exam May 2016", year: 2016, session: "May", subjects: ["MSTE", "HGE", "PSAD"], pages: 17 },
  { file: "CE-Board-Exam-May-2016-(No-Answer-Key).pdf", title: "CE Board Exam May 2016 (no answer key)", year: 2016, session: "May", subjects: ["MSTE", "HGE", "PSAD"], pages: 40 },
  { file: "CE-Board-Exam-November-2016.pdf", title: "CE Board Exam November 2016", year: 2016, session: "Nov", subjects: ["MSTE", "HGE", "PSAD"], pages: 46 },
  { file: "CE-Board-Exam-May-2017-Math-and-Surveying.pdf", title: "CE Board Exam May 2017, Math & Surveying", year: 2017, session: "May", subjects: ["MSTE"], pages: 114 },
  { file: "CE-Board-Exam-May-2018.pdf", title: "CE Board Exam May 2018", year: 2018, session: "May", subjects: ["MSTE", "HGE", "PSAD"], pages: 14 },
  { file: "CE-Board-Exam-May-2018-Math-Surveying-and-Structural.pdf", title: "CE Board Exam May 2018, Math, Surveying & Structural", year: 2018, session: "May", subjects: ["MSTE", "PSAD"], pages: 52 },
  { file: "CHUA-MAY-2018-CE-Board-Exam-MSTE-Part-1-of-2.pdf", title: "May 2018 MSTE, Part 1 of 2 (Chua)", year: 2018, session: "May", subjects: ["MSTE"], pages: 12 },
  { file: "CHUA-MAY-2018-CE-Board-Exam-MSTE-Part-1-of-2-Solutions.pdf", title: "May 2018 MSTE, Part 1 of 2: Sources & Solutions (Chua)", year: 2018, session: "May", subjects: ["MSTE"], pages: 16 },
  { file: "CE-Board-Exam-May-and-November-2018-Math-and-Structural.pdf", title: "CE Board Exam May & November 2018, Math & Structural", year: 2018, session: "Nov", subjects: ["MSTE", "PSAD"], pages: 52 },
  { file: "7.-NOV-2018-CE-BOARD-EXAM-DESIGN-CHUA-Part-1-of-3.pdf", title: "November 2018 Design, Part 1 of 3 (Chua)", year: 2018, session: "Nov", subjects: ["PSAD"], pages: 3 },
  { file: "CE-Board-Exam-May-2019.pdf", title: "CE Board Exam May 2019", year: 2019, session: "May", subjects: ["MSTE", "HGE", "PSAD"], pages: 8 },
  { file: "CE-Board-Exam-Math-May-2019-(Chua).pdf", title: "CE Board Exam Math, May 2019 (Chua)", year: 2019, session: "May", subjects: ["MSTE"], pages: 6 },
  { file: "CE-Board-Exam-Math-Surveying-and-Transportation-Engineering.pdf", title: "CE Board Exam: Math, Surveying & Transportation Engineering (compilation)", year: null, session: "", subjects: ["MSTE"], pages: 10 },
  { file: "Civil-Engineering-Reference-Gillesania-Volume-4-2nd-Edition.pdf", title: "Civil Engineering Reference, Vol. 4, 2nd Ed. (Gillesania)", year: null, session: "", subjects: ["MSTE", "HGE", "PSAD"], pages: 128, book: true },
];
