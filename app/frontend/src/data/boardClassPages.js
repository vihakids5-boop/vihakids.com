// Board + class landing pages: one page for each CBSE and ICSE class from 1 to
// 10 (/cbse-class-7-online-tuition, /icse-class-9-online-tuition, ...).
//
// Why they exist: a parent asking "online tuition for Class 7 CBSE Maths" is
// answered by search engines and AI assistants with pages written for exactly
// that board and class. The board pages (all classes) and the class pages (all
// boards) are each one step too general.
//
// Rendered by TuitionLandingPage.jsx like every other landing page. The facts
// about how classes run (fees, class length, same tutor, free demo) must stay
// in line with src/data/faqs.js. The topics named for each class are the usual
// ones for that board and class; update them if the syllabus changes.

const CBSE = {
  1: {
    titleTail: '1-on-1 Classes',
    desc: 'Live 1-on-1 online tuition for CBSE Class 1 in Maths, English, Hindi and Kannada. Patient teachers, your child’s own NCERT books, free 30-minute demo.',
    lead: 'A gentle start with numbers, letters and reading.',
    opening: 'Class 1 is where a child learns to sit with a book, read a line and write a number. Our teachers take one child at a time, keep classes short and friendly, and use the NCERT books your child carries to school.',
    covers: [
      'Maths (Joyful Mathematics): counting to 100, adding and taking away, shapes, patterns and simple measuring.',
      'English (Mridang): letter sounds, sight words, reading short sentences and neat handwriting.',
      'Hindi (Sarangi) and Kannada: letters, matras, simple words and reading aloud.',
    ],
    q: 'My child is only six. Can a child this young learn online?',
    a: 'Yes, when the class is one teacher with one child. The teacher uses pictures, counting objects and short activities, and a parent is welcome to sit beside the child for the first few classes.',
  },
  2: {
    titleTail: '1-on-1 Classes',
    desc: '1-on-1 online tuition for CBSE Class 2 in Maths, English, Hindi and Kannada. Reading fluency, number sense and spelling with a free 30-minute demo.',
    lead: 'From reading words to reading stories, and from counting to calculating.',
    opening: 'In Class 2 children move from sounding out words to reading on their own, and from counting to adding and subtracting bigger numbers. A 1-on-1 teacher makes sure neither skill is left half-learnt before Class 3.',
    covers: [
      'Maths (Joyful Mathematics): numbers to 100, addition and subtraction with carrying, early multiplication, money, time and measurement.',
      'English (Mridang): reading short stories, spelling, simple grammar and writing three or four sentences.',
      'Hindi (Sarangi) and Kannada: matras, joint letters, reading short passages and dictation.',
    ],
    q: 'My child can read but guesses the words. Can you fix that?',
    a: 'Yes. The teacher goes back to letter sounds for the words your child guesses, then builds reading speed with short daily passages.',
  },
  3: {
    titleTail: 'Maths and English',
    desc: 'Live 1-on-1 online tuition for CBSE Class 3 in Maths, English, Hindi, Kannada and EVS. Multiplication tables, grammar and reading with a free demo class.',
    lead: 'Multiplication tables, first grammar rules and answering in full sentences.',
    opening: 'Class 3 is the first year with written tests in many CBSE schools. Children meet multiplication, division and grammar rules together, and are expected to write answers in full sentences. We teach each idea slowly and practise it until it is easy.',
    covers: [
      'Maths (Maths Mela): multiplication tables, division, numbers to 1,000, fractions as parts of a whole, time and money.',
      'English (Santoor): nouns, verbs, adjectives, punctuation, comprehension passages and short paragraph writing.',
      'Hindi (Veena) and Kannada: reading lessons, question answers, grammar basics and handwriting.',
      'EVS (Our Wondrous World): plants, animals, family, food, water and the world around us.',
    ],
    q: 'How do you teach tables without rote learning?',
    a: 'The teacher shows each table as groups and patterns first, then uses quick daily oral practice so your child remembers it.',
  },
  4: {
    titleTail: '1-on-1 Classes',
    desc: '1-on-1 online tuition for CBSE Class 4 in Maths, English, Hindi, Kannada and EVS. Fractions, word problems and writing skills. Book a free 30-minute demo.',
    lead: 'Bigger numbers, fractions and word problems that need careful reading.',
    opening: 'In Class 4 the sums get longer and the questions are hidden inside words. Many children know the method but get stuck reading the problem. Our teachers work on both: the Maths, and the habit of reading a question twice.',
    covers: [
      'Maths (Maths Mela): four-digit numbers, multiplication and division, fractions, measuring length and perimeter, weight and capacity, time, and word problems.',
      'English (Santoor): tenses, comprehension, letter writing and paragraph writing.',
      'Hindi (Veena) and Kannada: grammar, unseen passages, question answers and composition.',
      'EVS (Our Wondrous World): maps and directions, living things, food, water and our surroundings.',
    ],
    q: 'My child makes careless mistakes in Maths. Will tuition help?',
    a: 'Yes. The teacher watches your child solve each sum live, spots where the slip happens and teaches a simple checking habit.',
  },
  5: {
    titleTail: 'Maths and English',
    desc: 'Live 1-on-1 online tuition for CBSE Class 5 in Maths, English, Hindi, Kannada and EVS. Fractions, factors and grammar made clear before middle school.',
    lead: 'The last primary year: getting fractions, multiplication and grammar solid before Class 6.',
    opening: 'Class 5 decides how comfortable a child will be in middle school. Fractions, multiplication and division, and grammar taught this year are used in every class after it. We find the gaps left from earlier classes, close them, and then move ahead with the school.',
    covers: [
      'Maths (Maths Mela): large numbers, fractions, factors and multiples, angles, area and perimeter, weight and capacity, time and data handling.',
      'English (Santoor): grammar, comprehension, essay and letter writing, and vocabulary.',
      'Hindi (Veena) and Kannada: grammar, composition and reading practice.',
      'EVS (Our Wondrous World): the body, plants and animals, weather, and how things work, as a base for Class 6 Science.',
    ],
    q: 'Can you prepare my child for Class 6 before the year ends?',
    a: 'Yes. Once the Class 5 portion is steady, the teacher introduces Class 6 ideas such as integers and number patterns in the last term.',
  },
  6: {
    titleTail: 'Maths and Science',
    desc: '1-on-1 online tuition for CBSE Class 6 Maths, Science, English, Hindi and Kannada. A smooth move into middle school with NCERT-based lessons. Free demo.',
    lead: 'A smooth move into middle school, with Science as a full subject for the first time.',
    opening: 'Class 6 brings a new textbook style, more subjects and longer answers. Science becomes a subject of its own and Maths introduces integers and number patterns. Our teachers help your child settle into the new pace in the first term itself.',
    covers: [
      'Maths (Ganita Prakash): number patterns, integers, fractions, lines and angles, perimeter and area, symmetry and data handling.',
      'Science (Curiosity): living things, food and health, materials, magnets, measurement, temperature and water.',
      'English (Poorvi): comprehension, grammar, and letter, notice and paragraph writing.',
      'Hindi (Malhar) and Kannada: textbook lessons, grammar and composition.',
    ],
    q: 'My child did well in Class 5 but marks have dropped in Class 6. Why?',
    a: 'Class 6 papers ask children to explain and apply, not only recall. The teacher practises this style of question chapter by chapter.',
  },
  7: {
    titleTail: 'Maths and Science',
    h1Tail: ' for Maths and Science',
    desc: 'Live 1-on-1 online tuition for CBSE Class 7 Maths and Science, plus English, Hindi and Kannada. NCERT chapter order, regular practice, free 30-minute demo.',
    lead: 'Algebra, geometry and real Science concepts, taught one child at a time.',
    opening: 'Class 7 Maths and Science are where many children first say “I don’t understand”. Algebra uses letters for numbers, and Science moves to circuits, acids and life processes. A 1-on-1 teacher can stop at the exact step that is unclear.',
    covers: [
      'Maths (Ganita Prakash): large numbers, fractions and decimals, integers, algebraic expressions, simple equations, parallel lines, triangles and congruence.',
      'Science (Curiosity): acids and bases, electric circuits, metals and non-metals, life processes in plants and animals, heat, light and motion.',
      'English (Poorvi): essay, letter and story writing, grammar and unseen passages.',
      'Hindi (Malhar) and Kannada: grammar, essay and letter writing in the exam format.',
    ],
    q: 'Can my child take only Maths, or only Science?',
    a: 'Yes. You can take one subject or both, and add or drop a subject from the next billing month with no penalty.',
  },
  8: {
    titleTail: 'Maths and Science',
    desc: '1-on-1 online tuition for CBSE Class 8 Maths, Science, English, Hindi and Kannada. Strong basics and CBSE-style practice before Class 9. Free demo class.',
    lead: 'The year to make basics strong before the board-exam classes begin.',
    opening: 'What a child learns in Class 8 is assumed in Class 9 and 10. Exponents, algebraic identities, force and the nature of matter all return in harder form. From this class we add CBSE-style test practice, so writing full, well-set answers becomes a habit.',
    covers: [
      'Maths (Ganita Prakash): squares and cubes, exponents and powers, algebraic identities, quadrilaterals, proportion and percentages, the Pythagoras theorem, area and data handling.',
      'Science (Curiosity): force and pressure, electricity, light, elements and compounds, microbes, and health.',
      'English (Poorvi): writing formats, grammar and literature answers.',
      'Hindi (Malhar) and Kannada: grammar, composition and textbook lessons.',
    ],
    q: 'Should my child start preparing for Class 10 boards now?',
    a: 'Not the board syllabus, but the habits: clear working in Maths, labelled diagrams in Science and timed answers. The teacher builds these in Class 8.',
  },
  9: {
    titleTail: 'Maths and Science',
    h1Tail: ' for Maths and Science',
    desc: 'Live 1-on-1 online tuition for CBSE Class 9 Maths and Science, plus English, Hindi and Kannada. NCERT concepts, periodic-test practice and a free demo.',
    lead: 'A big step up from Class 8, and the foundation for the Class 10 board exam.',
    opening: 'Class 9 is a sharp jump. Maths brings proofs and coordinate geometry, and Science splits clearly into Physics, Chemistry and Biology. Children who fall behind here struggle in Class 10, so we teach each chapter fully and test it before moving on.',
    covers: [
      'Maths (Ganita Manjari): coordinates, linear polynomials, number systems, algebraic identities, perimeter and area, probability, sequences and progressions, quadrilaterals, linear equations in two variables, surface area and volume, and statistics.',
      'Science (Exploration): cells and tissues, motion, force and laws of motion, work and energy, mixtures and their separation, atoms and atomic structure, sound, reproduction and the diversity of living things.',
      'English: reading, writing and grammar sections, and literature answers.',
      'Hindi and Kannada: grammar, writing formats and textbook lessons.',
    ],
    q: 'How do you prepare for periodic tests and the annual exam?',
    a: 'After each chapter the teacher gives CBSE-pattern questions, corrects them with your child, and revises weak chapters before every school test.',
  },
  10: {
    titleTail: 'Board Exam Prep',
    h1Tail: ' for the Board Exam',
    desc: '1-on-1 online tuition for CBSE Class 10 Maths and Science board exams, plus English, Hindi and Kannada. Past papers, revision plan and a free demo.',
    lead: 'Full syllabus, previous-year board questions and a clear revision plan.',
    opening: 'In Class 10 every mark counts. Our teachers cover the NCERT syllabus chapter by chapter with the school, then work through previous-year board questions, sample papers and the chapters your child finds hardest. Each answer is checked for the steps examiners look for.',
    covers: [
      'Maths: real numbers, polynomials, pair of linear equations, quadratic equations, arithmetic progressions, triangles, coordinate geometry, trigonometry, circles, mensuration, statistics and probability.',
      'Science: chemical reactions, acids, bases and salts, metals and non-metals, carbon compounds, life processes, heredity, light, electricity and magnetic effects of current.',
      'English: reading, writing and grammar sections, and literature answers.',
      'Hindi and Kannada: grammar, writing formats and textbook lessons.',
    ],
    q: 'My child is joining in the middle of the year. Is it too late?',
    a: 'No. The teacher first checks which chapters are weak, covers those, and then follows a week-by-week plan up to the board exam.',
  },
};

const ICSE = {
  1: {
    titleTail: '1-on-1 Classes',
    desc: '1-on-1 online tuition for ICSE Class 1 in Maths, English, Hindi and Kannada. Phonics, reading and number work from your child’s school books. Free demo.',
    lead: 'Strong English and number basics from the very first year.',
    opening: 'ICSE schools expect more reading and writing in English from Class 1 than most boards. Our teachers work with one child at a time on phonics, spelling and number work, using the books your child’s school has chosen.',
    covers: [
      'Maths: numbers to 100, addition and subtraction, shapes, patterns, time and money.',
      'English: phonics, reading aloud, spelling, simple sentences and handwriting.',
      'Hindi and Kannada: letters, matras, simple words and reading.',
    ],
    q: 'The ICSE English level feels high for my child. Can you help?',
    a: 'Yes. The teacher starts from the sounds and words your child already knows and builds up to the school’s reader step by step.',
  },
  2: {
    titleTail: '1-on-1 Classes',
    desc: '1-on-1 online tuition for ICSE Class 2 in Maths, English, Hindi and Kannada. Reading, spelling, grammar and tables with patient teachers. Free demo.',
    lead: 'Reading with understanding, first grammar and early multiplication.',
    opening: 'In ICSE Class 2, children begin separate English grammar and reading work, and Maths moves to bigger numbers and tables. We keep the two in step, so your child is not strong in one and anxious about the other.',
    covers: [
      'Maths: three-digit numbers, addition and subtraction with carrying, multiplication tables, measurement and time.',
      'English: reading short stories, naming words and doing words, punctuation, spelling and sentence writing.',
      'Hindi and Kannada: joint letters, short passages, dictation and simple question answers.',
    ],
    q: 'My child’s school gives a lot of written work. Will you help with it?',
    a: 'The teacher uses the school’s own worksheets and notebooks in class, so tuition supports the school work and does not add a second load.',
  },
  3: {
    titleTail: 'Maths and English',
    desc: 'Live 1-on-1 online tuition for ICSE Class 3 in Maths, English, Science, Hindi and Kannada. Grammar, composition, tables and division with a free demo.',
    lead: 'English Language and Literature as two papers, and Science as its own subject.',
    opening: 'From Class 3, many ICSE schools test English as two papers, Language and Literature, and teach Science separately. That is a lot for an eight-year-old. Our teachers break each subject into small weekly goals and revise before every test.',
    covers: [
      'Maths: four-digit numbers, multiplication and division, fractions, money, time and geometry basics.',
      'English Language and Literature: grammar, comprehension, picture composition and answers from the reader.',
      'Science: plants, animals, the human body, food, air and water.',
      'Hindi and Kannada: lessons, grammar basics and handwriting.',
    ],
    q: 'How do you teach composition writing?',
    a: 'The teacher shows your child how to plan a beginning, middle and end, writes one piece together in class, and then corrects the pieces your child writes alone.',
  },
  4: {
    titleTail: '1-on-1 Classes',
    desc: '1-on-1 online tuition for ICSE Class 4 in Maths, English, Science, Hindi and Kannada. Fractions, grammar, composition and Science answers. Free demo class.',
    lead: 'Longer answers, harder sums and more subjects to manage.',
    opening: 'ICSE Class 4 asks for detailed written answers in every subject. Children who understand the lesson still lose marks for short or untidy answers. We teach the content and also how to write it the way the school expects.',
    covers: [
      'Maths: large numbers, factors and multiples, fractions and decimals, perimeter and area, and word problems.',
      'English Language and Literature: tenses, parts of speech, letter and essay writing, and prose and poem answers.',
      'Science: food and digestion, plants, animals and their adaptations, matter, and air and water.',
      'Hindi and Kannada: grammar, unseen passages and composition.',
    ],
    q: 'Can you help my child manage so many subjects?',
    a: 'Yes. The teacher sets a simple weekly plan around the school timetable and test dates, so revision happens a little at a time.',
  },
  5: {
    titleTail: 'Maths and English',
    desc: '1-on-1 online tuition for ICSE Class 5 in Maths, English, Science, Hindi and Kannada. Solid basics before Physics, Chemistry and Biology begin in Class 6.',
    lead: 'The last year before Science divides into Physics, Chemistry and Biology.',
    opening: 'In ICSE schools, Class 6 brings Physics, Chemistry and Biology as separate subjects. Class 5 is the year to make Maths and Science basics firm, so that change feels easy. We find the weak spots early and fix them one by one.',
    covers: [
      'Maths: decimals and fractions, percentages, factors and multiples, geometry, area and volume, and data.',
      'English Language and Literature: grammar, comprehension, essay, letter and story writing, and literature answers.',
      'Science: the human body, plants, matter and materials, force and energy, and the solar system.',
      'Hindi and Kannada: grammar, composition and reading practice.',
    ],
    q: 'Will you get my child ready for ICSE Class 6?',
    a: 'Yes. In the last term the teacher introduces how Physics, Chemistry and Biology answers are written, along with integers and basic algebra.',
  },
  6: {
    titleTail: 'Maths and Science',
    desc: '1-on-1 online tuition for ICSE Class 6 Maths, Physics, Chemistry, Biology, English, Hindi and Kannada. Taught from your child’s school books. Free demo.',
    lead: 'Physics, Chemistry and Biology begin as three separate subjects.',
    opening: 'ICSE Class 6 is a heavy year. Science becomes three subjects, Maths adds integers and algebra, and English stays as two papers. Our teachers help your child organise the load and understand each new subject from its first chapter.',
    covers: [
      'Maths: integers, fractions and decimals, ratio and proportion, basic algebra, geometry, mensuration and data handling.',
      'Physics, Chemistry and Biology: matter, force, energy, light, elements and compounds, air and water, the cell, plant and animal life.',
      'English Language and Literature: grammar, composition, comprehension, and prose and poetry answers.',
      'Hindi and Kannada: grammar, composition and textbook lessons.',
    ],
    q: 'Does Science tuition cover Physics, Chemistry and Biology?',
    a: 'Yes. Science classes follow all three in the order your child’s school teaches them, with more time on whichever one your child finds hardest.',
  },
  7: {
    titleTail: 'Maths and Science',
    h1Tail: ' for Maths and Science',
    desc: 'Live 1-on-1 online tuition for ICSE Class 7 Maths, Physics, Chemistry, Biology, English, Hindi and Kannada. Clear concepts and written practice. Free demo.',
    lead: 'Algebra, geometry and three sciences, explained until they make sense.',
    opening: 'ICSE Class 7 goes deeper than most boards at this age. Algebraic expressions, simple interest, chemical symbols and the laws of reflection all arrive in one year. A 1-on-1 teacher explains each idea at your child’s speed and checks it with written practice.',
    covers: [
      'Maths: integers and rational numbers, exponents, algebraic expressions, linear equations, percentage, profit and loss, simple interest, triangles and mensuration.',
      'Physics: measurement, motion, energy, light, heat, sound and electricity.',
      'Chemistry and Biology: elements, compounds and mixtures, atomic structure, acids and bases, plant and animal tissues, and life processes.',
      'English, Hindi and Kannada: grammar, composition and literature answers.',
    ],
    q: 'My child understands in class but cannot write the answer in tests. Can you help?',
    a: 'Yes. After each topic the teacher asks your child to write the answer as the school expects, and corrects it line by line.',
  },
  8: {
    titleTail: 'Maths and Science',
    desc: '1-on-1 online tuition for ICSE Class 8 Maths, Physics, Chemistry, Biology, English, Hindi and Kannada. Firm basics and exam-style practice before Class 9.',
    lead: 'Getting ready for the two-year ICSE course that starts in Class 9.',
    opening: 'The ICSE board syllabus starts in Class 9 and assumes everything from Class 8. Factorisation, linear equations, chemical reactions and the human body all return in harder form. We make these firm now and begin exam-style practice.',
    covers: [
      'Maths: rational numbers, exponents, squares and cubes, algebraic identities, factorisation, linear equations, percentage and interest, quadrilaterals, mensuration and data handling.',
      'Physics: matter, force and pressure, energy, light, heat, sound and electricity.',
      'Chemistry and Biology: atomic structure, chemical reactions, hydrogen, carbon, water, transport in plants, reproduction and human body systems.',
      'English, Hindi and Kannada: grammar, composition formats and literature answers.',
    ],
    q: 'Should we start ICSE Class 9 topics in Class 8?',
    a: 'Only after the Class 8 portion is steady. In the last term the teacher introduces the Class 9 chapters that build directly on Class 8.',
  },
  9: {
    titleTail: 'Maths and Science',
    h1Tail: ' for Maths and Science',
    desc: 'Live 1-on-1 online tuition for ICSE Class 9 Maths, Physics, Chemistry, Biology and English. Board-pattern practice from the first chapter. Free demo.',
    lead: 'The first year of the ICSE board course.',
    opening: 'ICSE Class 9 Maths and Science are wide and detailed. Logarithms, simultaneous equations, laws of motion and the language of chemistry are all new. Our teachers teach each chapter from your child’s textbook and add board-pattern questions from the start.',
    covers: [
      'Maths: rational and irrational numbers, compound interest, expansions, factorisation, simultaneous equations, indices, logarithms, triangles, Pythagoras theorem, mensuration, trigonometry, coordinate geometry and statistics.',
      'Physics: measurements, motion, laws of motion, fluids, heat and energy, light, sound, and electricity and magnetism.',
      'Chemistry and Biology: the language of chemistry, chemical changes, water, atomic structure, the periodic table, cells and tissues, plant physiology and the human body.',
      'English Language and Literature, Hindi and Kannada: composition, letters, comprehension, grammar and literature answers.',
    ],
    q: 'Can my child take tuition for Maths only?',
    a: 'Yes. You can take one subject or several, and change subjects from the next billing month.',
  },
  10: {
    titleTail: 'Board Exam Prep',
    h1Tail: ' for the Board Exam',
    desc: '1-on-1 online tuition for the ICSE Class 10 board exam in Maths, Physics, Chemistry, Biology and English. Past papers, revision plan and a free demo class.',
    lead: 'Full syllabus, past ICSE papers and step-by-step answers.',
    opening: 'The ICSE Class 10 exam rewards clear working and precise answers. Our teachers cover the syllabus chapter by chapter with the school, then work through past ICSE papers with your child. Every answer is checked for the steps and key words examiners look for.',
    covers: [
      'Maths: GST and banking, linear inequations, quadratic equations, ratio and proportion, factorisation of polynomials, matrices, arithmetic and geometric progressions, coordinate geometry, similarity, loci, circles, mensuration, trigonometry, statistics and probability.',
      'Physics: force, work, power and energy, light, sound, electricity and magnetism, heat, and modern physics.',
      'Chemistry and Biology: periodic properties, chemical bonding, acids, bases and salts, mole concept, electrolysis, metallurgy, organic chemistry, cell division, genetics, plant physiology and human anatomy.',
      'English Language and Literature, Hindi and Kannada: composition, letters, comprehension, grammar and literature answers.',
    ],
    q: 'How many past papers will my child solve?',
    a: 'That depends on when your child joins. The teacher plans the papers week by week after the demo, starting with the chapters that need the most work.',
  },
};

const BOARDS = [
  { board: 'CBSE', prefix: 'cbse', content: CBSE, boardSlug: 'cbse-online-tuition' },
  { board: 'ICSE', prefix: 'icse', content: ICSE, boardSlug: 'icse-online-tuition' },
];

export const boardClassSlug = (prefix, grade) => `${prefix}-class-${grade}-online-tuition`;

function subjectsFor(board, grade) {
  if (board === 'CBSE') {
    if (grade <= 2) return 'Maths, English, Hindi and Kannada';
    if (grade <= 5) return 'Maths, English, Hindi, Kannada and EVS';
    return 'Maths, Science, English, Hindi and Kannada';
  }
  if (grade <= 2) return 'Maths, English, Hindi and Kannada';
  if (grade <= 5) return 'Maths, English, Science, Hindi and Kannada';
  return 'Maths, Physics, Chemistry, Biology, English, Hindi and Kannada';
}

const classLength = (grade) =>
  grade >= 5 ? 'About an hour' : '45 minutes to an hour, depending on your child’s attention span';

export const BOARD_CLASS_PAGES = BOARDS.flatMap(({ board, prefix, content, boardSlug }) =>
  Object.entries(content).map(([g, c]) => {
    const grade = Number(g);
    const related = [
      { to: `/${boardSlug}`, label: `${board} online tuition for Classes 1–10` },
      { to: `/online-tuition-class-${grade}`, label: `Online tuition for Class ${grade}, all boards` },
    ];
    if (grade > 1) related.push({ to: `/${boardClassSlug(prefix, grade - 1)}`, label: `${board} Class ${grade - 1} online tuition` });
    if (grade < 10) related.push({ to: `/${boardClassSlug(prefix, grade + 1)}`, label: `${board} Class ${grade + 1} online tuition` });
    related.push({ to: '/fees', label: 'How the fees work' });
    return {
      slug: boardClassSlug(prefix, grade),
      category: 'board-class',
      board,
      grade,
      navLabel: `${board} Class ${grade}`,
      metaTitle: `${board} Class ${grade} Online Tuition | ${c.titleTail} | Viha Kids`,
      metaDescription: c.desc,
      eyebrow: `${board} · Class ${grade}`,
      h1: `${board} Class ${grade} Online Tuition${c.h1Tail || ''}`,
      lead: c.lead,
      paragraphs: [c.opening],
      snapshot: {
        heading: `${board} Class ${grade} tuition at a glance`,
        facts: [
          ['Format', 'Live 1-on-1 online classes (one tutor, one child) on a simple video link. No app to install.'],
          ['Board and class', `${board} Class ${grade}`],
          ['Subjects', subjectsFor(board, grade)],
          ['Textbook', board === 'CBSE'
            ? 'Your child’s own NCERT textbook, in the order the school is teaching it'
            : 'The textbooks your child’s ICSE school has chosen, in the order the school is teaching them'],
          ['Class length', classLength(grade)],
          ['Schedule and fees', '8 or more classes a month, billed monthly per subject. The monthly fee ranges from ₹1,800 to ₹5,000 for families in India and from ₹4,000 to ₹10,000 for families abroad. No registration fee and no long-term commitment.'],
          ['Free demo', '30 minutes, from your child’s own textbook. No payment or card details.'],
          ['Call or WhatsApp', '+91 99725 77828'],
        ],
      },
      highlightsHeading: `What we cover in ${board} Class ${grade}`,
      highlights: c.covers,
      showBoardBadges: false,
      related,
    };
  }),
);

// Questions for each page: the class-specific one first, then the ones every
// parent asks, worded for this board and class.
export const BOARD_CLASS_FAQS = Object.fromEntries(
  BOARDS.flatMap(({ board, prefix, content }) =>
    Object.entries(content).map(([g, c]) => {
      const grade = Number(g);
      return [boardClassSlug(prefix, grade), [
        { q: c.q, a: c.a },
        {
          q: `What are the fees for ${board} Class ${grade} online tuition?`,
          a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000 per subject, and for families abroad from ₹4,000 to ₹10,000. The first 30-minute demo is free, and we share the exact fee on WhatsApp after it.',
        },
        {
          q: `How long is a Class ${grade} class, and how many classes are there in a month?`,
          a: `${grade >= 5 ? 'A regular class is about an hour.' : 'A regular class is 45 minutes to an hour, depending on your child’s attention span.'} Most children start with 8 classes a month (about two a week), and up to 12 a month when a child needs closer attention. The tutor suggests the pace only after the free demo.`,
        },
        {
          q: 'Will my child have the same tutor every time?',
          a: 'Yes. The tutor who takes the free demo is the tutor your child continues with.',
        },
        {
          q: `Can I try a ${board} Class ${grade} class before paying?`,
          a: 'Yes. The first class is a free 30-minute demo taught from your child’s own textbook, with no payment or card details.',
        },
        {
          q: 'What do we need at home for the class?',
          a: 'A phone, tablet or laptop with a normal internet connection, plus the school textbook and a notebook. Classes run on a simple video link sent on WhatsApp, with no app to install.',
        },
      ]];
    }),
  ),
);
