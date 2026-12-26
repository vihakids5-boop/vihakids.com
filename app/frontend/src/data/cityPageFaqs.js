// Per-city FAQs for the /online-tuition-<city> pages, rendered by
// TuitionLandingPage.jsx with FAQPage structured data (one block per page).
//
// These exist for the same reason as cityPageDetails.js: the city pages were
// near-duplicates of each other. Questions are picked to be the ones a parent in
// that specific city would actually ask — the state language, the board switch,
// the time zone — not the same three questions with the city name swapped in.
//
// Two answers must never drift from the truth: we teach English, Hindi,
// Mathematics, Science and Kannada only, and our tutors are in India (classes
// are online, so no tutor is claimed to be local to the city).

const TUTORS_ANSWER = (city) =>
  `Our tutors are based in India — Bengaluru mostly — and every class is live and online, one-on-one over video. So no, we do not send a tutor to your home in ${city}; what you get instead is a tutor who is free to be chosen for how well they teach your child’s board and subject rather than for living nearby.`;

const FEES_ANSWER =
  'The first class is a free 30-minute demo, with no payment details taken. Regular classes are a simple monthly fee for 8 or more classes, with no other commitment. The fee depends on the class and the number of subjects, so we share it with you on WhatsApp after the demo — you decide only then.';

export const CITY_PAGE_FAQS = {
  'online-tuition-bengaluru': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Bangalore?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids is based in Bengaluru and teaches every class 1-on-1, from your child’s own Karnataka State Board, CBSE or ICSE textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Bengaluru?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'Do you teach the Karnataka SSLC syllabus, or only CBSE and ICSE?',
      a: 'We teach all three. Karnataka SSLC is the board our tutors work with most, since we are based in Bengaluru, and we follow the KSEAB textbook your child’s school uses, chapter by chapter, in the school’s order.',
    },
    {
      q: 'My child is in an English-medium school but has to write Kannada exams. Can you help?',
      a: 'Yes, and it is one of our most common requests in Bengaluru. Many children speak Kannada at home yet cannot read or write it for marks. We teach Kannada reading and writing from your child’s school textbook, starting at whatever level they are actually at.',
    },
    { q: 'Are your tutors in Bengaluru, and do they come home?', a: TUTORS_ANSWER('Bengaluru') },
    {
      q: 'Do you teach in Whitefield, Electronic City, HSR Layout and other parts of Bengaluru?',
      a: 'Yes. Every class is live and online, so children join from any area of Bengaluru, including Whitefield, Electronic City, HSR Layout, Koramangala, Jayanagar, Hebbal, Yelahanka and Rajajinagar. No one has to travel across the city.',
    },
  ],

  'online-tuition-mumbai': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Mumbai?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Mumbai online, 1-on-1, from the child’s own CBSE, ICSE and Maharashtra State Board (SSC) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'Do you teach Marathi?',
      a: 'No. Marathi is a compulsory school language subject across Maharashtra, but we teach only English, Hindi, Mathematics, Science and Kannada — for Marathi you want a local tutor. Telling you that now is better than discovering it in the demo class.',
    },
    {
      q: 'Can you follow the Maharashtra SSC syllabus as well as CBSE and ICSE?',
      a: 'Yes. We teach from the exact textbook your child’s school uses, so SSC, CBSE and ICSE are all fine. For ICSE children in Mumbai we put extra weight on the English papers, which carry more marks in that board than in the others.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in Bandra, Andheri, Powai and other parts of Mumbai?',
      a: 'Yes. Every class is live and online, so children join from any area of Mumbai, including Bandra, Andheri, Powai, Thane and Navi Mumbai. No one has to travel across the city.',
    },
  ],

  'online-tuition-delhi': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Delhi NCR?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Delhi NCR online, 1-on-1, from the child’s own CBSE and ICSE textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Delhi NCR?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'My child speaks Hindi fluently but loses marks in the Hindi paper. Is that something you fix?',
      a: 'Yes, and it is the most common Hindi request we get from Delhi, Gurgaon and Noida. Speaking fluently and writing for marks are different skills — grammar, comprehension, formal letters and answer structure. We work through those in the school textbook rather than as conversation practice.',
    },
    {
      q: 'Do you teach Sanskrit, which our school adds from Class 6?',
      a: 'No. We teach English, Hindi, Mathematics, Science and Kannada only. Many NCR schools do add Sanskrit as a third language, and for that you will need a separate tutor.',
    },
    { q: 'Are your tutors in Delhi NCR, and do they come home?', a: TUTORS_ANSWER('Delhi NCR') },
    {
      q: 'Do you teach in Dwarka, Rohini, Saket and other parts of Delhi NCR?',
      a: 'Yes. Every class is live and online, so children join from any area of Delhi NCR, including Dwarka, Rohini, Saket, Gurgaon and Noida. No one has to travel across the city.',
    },
  ],

  'online-tuition-hyderabad': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Hyderabad?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Hyderabad online, 1-on-1, from the child’s own CBSE, ICSE and Telangana State Board (SSC) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Hyderabad?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'Do you teach Telugu?',
      a: 'No. Telugu is a compulsory language subject in Telangana schools, but our five subjects are English, Hindi, Mathematics, Science and Kannada. For Telugu you want a local tutor.',
    },
    {
      q: 'We are moving our child from the state board to a CBSE school. Where will the gap be?',
      a: 'Usually Mathematics and Science rather than the languages — the NCERT books assume ground the previous syllabus may have covered later or lightly. The demo class is largely about finding exactly where that gap starts, so the first weeks fix the right thing.',
    },
    { q: 'What are the usual class timings?', a: 'Early morning, after school, evenings and weekends. After the demo we fix a regular weekly slot with you on WhatsApp, and that slot stays yours.' },
    {
      q: 'Do you teach in Gachibowli, Kondapur, Kukatpally and other parts of Hyderabad?',
      a: 'Yes. Every class is live and online, so children join from any area of Hyderabad, including Gachibowli, Kondapur, Kukatpally, Banjara Hills and Secunderabad. No one has to travel across the city.',
    },
  ],

  'online-tuition-chennai': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Chennai?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Chennai online, 1-on-1, from the child’s own CBSE, ICSE and Tamil Nadu State Board (Samacheer Kalvi) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Chennai?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'My child had no Hindi in a state school and now needs it in CBSE. Can you start from the beginning?',
      a: 'Yes. Tamil Nadu’s two-language pattern means many children meet Hindi for the first time when they move to a CBSE or ICSE school. We start from the alphabet and basic reading if that is where your child is, not from the chapter the class happens to be on.',
    },
    {
      q: 'Do you teach Tamil, or follow the Samacheer Kalvi books?',
      a: 'We follow the Samacheer Kalvi textbooks for Mathematics, Science and English, so state board children are well covered. Tamil itself we do not teach — our subjects are English, Hindi, Mathematics, Science and Kannada.',
    },
    { q: 'Are your tutors in Chennai, and do they come home?', a: TUTORS_ANSWER('Chennai') },
    {
      q: 'Do you teach in Adyar, Velachery, Anna Nagar and other parts of Chennai?',
      a: 'Yes. Every class is live and online, so children join from any area of Chennai, including Adyar, Velachery, Anna Nagar, T. Nagar and Sholinganallur. No one has to travel across the city.',
    },
  ],

  'online-tuition-pune': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Pune?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Pune online, 1-on-1, from the child’s own CBSE, ICSE and Maharashtra State Board (SSC) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'Do you teach Marathi?',
      a: 'No — Marathi is a compulsory school language subject in Maharashtra, and it is outside our five subjects (English, Hindi, Mathematics, Science, Kannada). A local Marathi tutor is the right answer there.',
    },
    {
      q: 'Which classes and subjects do Pune families use you for most?',
      a: 'Mathematics and Science from about Class 6 onward, where both the SSC and CBSE syllabuses pick up pace, plus Hindi and English writing practice. We teach Classes 1 to 10.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in Kothrud, Baner, Wakad and other parts of Pune?',
      a: 'Yes. Every class is live and online, so children join from any area of Pune, including Kothrud, Baner, Wakad, Viman Nagar and Hadapsar. No one has to travel across the city.',
    },
  ],

  'online-tuition-kolkata': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Kolkata?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Kolkata online, 1-on-1, from the child’s own CBSE, ICSE and West Bengal Board (Madhyamik) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Kolkata?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'Do you prepare children for the Madhyamik exam?',
      a: 'Yes. For WBBSE children we teach from the school textbook and, in Classes 9 and 10, add practice in the answer formats the Madhyamik paper expects — full working shown, answers structured for the marks available.',
    },
    {
      q: 'Do you teach Bengali?',
      a: 'No. Our subjects are English, Hindi, Mathematics, Science and Kannada. Bengali, taught as a language subject across the state, needs a local tutor.',
    },
    { q: 'Are your tutors in Kolkata, and do they come home?', a: TUTORS_ANSWER('Kolkata') },
    {
      q: 'Do you teach in Ballygunge, Gariahat, Jadavpur and other parts of Kolkata?',
      a: 'Yes. Every class is live and online, so children join from any area of Kolkata, including Ballygunge, Gariahat and Jadavpur. No one has to travel across the city.',
    },
  ],

  'online-tuition-ahmedabad': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Ahmedabad?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Ahmedabad online, 1-on-1, from the child’s own CBSE, ICSE and Gujarat State Board (GSEB) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Ahmedabad?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'Do you teach Gujarati?',
      a: 'No. Gujarati is a school language subject across the state, including in many CBSE schools, and it is outside our five subjects — English, Hindi, Mathematics, Science and Kannada.',
    },
    {
      q: 'Can you teach a GSEB child and a CBSE child in the same family?',
      a: 'Yes, and we do it often. Each child gets their own one-on-one class taught from their own textbook, so the syllabuses never get mixed up. Families taking two or more subjects or children usually ask us about fees together — we share those on WhatsApp after the demo.',
    },
    { q: 'What are the usual class timings?', a: 'Early morning, after school, evenings and weekends. The slot is fixed with you on WhatsApp after the free demo class and stays yours week to week.' },
    {
      q: 'Do you teach in Satellite, Bodakdev, Vastrapur and other parts of Ahmedabad?',
      a: 'Yes. Every class is live and online, so children join from any area of Ahmedabad, including Satellite, Bodakdev and Vastrapur. No one has to travel across the city.',
    },
  ],

  'online-tuition-jaipur': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Jaipur?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Jaipur online, 1-on-1, from the child’s own CBSE, ICSE and Rajasthan Board (RBSE) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'My child studies in Hindi medium and is weak in English. Where do you start?',
      a: 'With the school English textbook, not a spoken-English course. Reading the chapter aloud, understanding it, then writing answers — so the marks and the confidence improve together. This is the most common request we get from Jaipur families.',
    },
    {
      q: 'Do you follow the RBSE syllabus?',
      a: 'Yes. We teach from your child’s own RBSE textbook and follow the school’s chapter order; we teach CBSE children in Jaipur the same way, from their NCERT books.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in Malviya Nagar, Mansarovar, Vaishali Nagar and other parts of Jaipur?',
      a: 'Yes. Every class is live and online, so children join from any area of Jaipur, including Malviya Nagar, Mansarovar and Vaishali Nagar. No one has to travel across the city.',
    },
  ],

  'online-tuition-lucknow': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Lucknow?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Lucknow online, 1-on-1, from the child’s own CBSE, ICSE and UP Board textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Lucknow?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'Do you prepare children for the UP Board High School exam?',
      a: 'Yes. For UPMSP children we teach from the school textbook and, in Classes 9 and 10, practise writing answers the way the High School paper rewards — complete steps in Mathematics, properly structured answers in Science and the languages.',
    },
    {
      q: 'Do you teach Sanskrit?',
      a: 'No. Sanskrit is common as an additional language in Lucknow schools, but our subjects are English, Hindi, Mathematics, Science and Kannada.',
    },
    { q: 'Are your tutors in Lucknow, and do they come home?', a: TUTORS_ANSWER('Lucknow') },
    {
      q: 'Do you teach in Gomti Nagar, Indira Nagar, Aliganj and other parts of Lucknow?',
      a: 'Yes. Every class is live and online, so children join from any area of Lucknow, including Gomti Nagar, Indira Nagar and Aliganj. No one has to travel across the city.',
    },
  ],

  'online-tuition-surat': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Surat?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Surat online, 1-on-1, from the child’s own CBSE, ICSE and Gujarat State Board (GSEB) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'Can classes work around a family business schedule?',
      a: 'Yes — that is the usual reason Surat families choose online over a centre. Early morning, late evening and weekend slots are all available, and because there is no travel, a busy evening at the shop does not cost the whole class.',
    },
    {
      q: 'Do you teach Gujarati?',
      a: 'No. Gujarati is a school language subject here and sits outside our five subjects — English, Hindi, Mathematics, Science and Kannada.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in Adajan, Vesu, Piplod and other parts of Surat?',
      a: 'Yes. Every class is live and online, so children join from any area of Surat, including Adajan, Vesu and Piplod. No one has to travel across the city.',
    },
  ],

  'online-tuition-nagpur': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Nagpur?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Nagpur online, 1-on-1, from the child’s own CBSE, ICSE and Maharashtra State Board (SSC) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Nagpur?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'There are few specialist tutors near us. Does online actually work for Classes 9 and 10?',
      a: 'It is where online helps most: the tutor is chosen for how well they teach Class 9 and 10 Mathematics or Science, not for living within driving distance. Classes are live and one-on-one, with the tutor working through your child’s own textbook on screen.',
    },
    {
      q: 'Do you teach Marathi?',
      a: 'No. Marathi is a compulsory school language subject in Maharashtra and is outside our five subjects — English, Hindi, Mathematics, Science and Kannada.',
    },
    { q: 'Are your tutors in Nagpur, and do they come home?', a: TUTORS_ANSWER('Nagpur') },
    {
      q: 'Do you teach in Dharampeth, Civil Lines, Ramdaspeth and other parts of Nagpur?',
      a: 'Yes. Every class is live and online, so children join from any area of Nagpur, including Dharampeth, Civil Lines and Ramdaspeth. No one has to travel across the city.',
    },
  ],

  'online-tuition-indore': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Indore?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Indore online, 1-on-1, from the child’s own CBSE, ICSE and MP Board textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'Is this coaching for competitive exams?',
      a: 'No. We teach the school syllabus — the MP Board or NCERT textbook your child actually studies from, one-on-one. Indore has plenty of competitive-exam coaching; our job is making sure the school material underneath it is genuinely understood first.',
    },
    {
      q: 'Do you follow the MP Board syllabus?',
      a: 'Yes, and CBSE too. The tutor teaches from the textbook your child’s school uses and follows the school’s chapter order rather than a plan of our own.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in Vijay Nagar, Palasia, Scheme 54 and other parts of Indore?',
      a: 'Yes. Every class is live and online, so children join from any area of Indore, including Vijay Nagar, Palasia and Scheme 54. No one has to travel across the city.',
    },
  ],

  'online-tuition-visakhapatnam': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Visakhapatnam?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Visakhapatnam online, 1-on-1, from the child’s own CBSE, ICSE and Andhra Pradesh State Board (SSC) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Visakhapatnam?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'Do you teach Telugu?',
      a: 'No. Telugu is a compulsory language subject in Andhra Pradesh schools, and our five subjects are English, Hindi, Mathematics, Science and Kannada.',
    },
    {
      q: 'My child has just started Hindi in a CBSE school. Can you teach it from scratch?',
      a: 'Yes. For many Vizag children Hindi begins only in a CBSE school, and starting mid-syllabus is what makes it feel impossible. We begin at your child’s actual level — reading and basic writing first — and catch up to the class from there.',
    },
    { q: 'Are your tutors in Visakhapatnam, and do they come home?', a: TUTORS_ANSWER('Visakhapatnam') },
    {
      q: 'Do you teach in MVP Colony, Seethammadhara, Dwaraka Nagar and other parts of Visakhapatnam?',
      a: 'Yes. Every class is live and online, so children join from any area of Visakhapatnam, including MVP Colony, Seethammadhara and Dwaraka Nagar. No one has to travel across the city.',
    },
  ],

  'online-tuition-patna': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Patna?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Patna online, 1-on-1, from the child’s own CBSE, ICSE and Bihar Board (BSEB) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'How is this different from the batch tuition everyone here uses?',
      a: 'Every class is one-on-one. In a batch of twenty or thirty, a child who is quietly lost stays lost, because the class has to move at the room’s pace. With one child on the call, the tutor cannot move on until yours has understood.',
    },
    {
      q: 'Do you prepare children for the BSEB Matric exam?',
      a: 'Yes. We teach from the Bihar Board textbook your child uses, and in Classes 9 and 10 add practice in writing answers the way the Matric paper rewards, with full working shown.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in Boring Road, Kankarbagh, Rajendra Nagar and other parts of Patna?',
      a: 'Yes. Every class is live and online, so children join from any area of Patna, including Boring Road, Kankarbagh and Rajendra Nagar. No one has to travel across the city.',
    },
  ],

  'online-tuition-coimbatore': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Coimbatore?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Coimbatore online, 1-on-1, from the child’s own CBSE, ICSE and Tamil Nadu State Board (Samacheer Kalvi) textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Coimbatore?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'Do you follow the Samacheer Kalvi books?',
      a: 'Yes, for Mathematics, Science and English. The tutor teaches from your child’s own copy and follows the school’s chapter order, so the class reinforces the week’s lesson instead of running ahead of it.',
    },
    {
      q: 'Can you teach Hindi to a child who has never studied it?',
      a: 'Yes. Because Tamil Nadu schools follow a two-language pattern, Hindi usually starts only in a CBSE or ICSE school. We begin from reading and basic writing at whatever level your child is actually at.',
    },
    { q: 'Are your tutors in Coimbatore, and do they come home?', a: TUTORS_ANSWER('Coimbatore') },
    {
      q: 'Do you teach in RS Puram, Gandhipuram, Peelamedu and other parts of Coimbatore?',
      a: 'Yes. Every class is live and online, so children join from any area of Coimbatore, including RS Puram, Gandhipuram and Peelamedu. No one has to travel across the city.',
    },
  ],

  'online-tuition-mysuru': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Mysuru?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Mysuru online, 1-on-1, from the child’s own Karnataka State Board (SSLC), CBSE and ICSE textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'Do you teach the Karnataka SSLC syllabus?',
      a: 'Yes — it is the board our tutors know best, since we are based in Bengaluru. We teach from your child’s KSEAB textbook and follow the school’s chapter order, and we teach CBSE and ICSE children in Mysuru the same way.',
    },
    {
      q: 'Can you help with Kannada reading and writing?',
      a: 'Yes. Kannada is one of the five subjects we teach, including for children in English-medium schools who speak it at home but struggle to read and write it for marks.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in Kuvempunagar, Vijayanagar, Saraswathipuram and other parts of Mysuru?',
      a: 'Yes. Every class is live and online, so children join from any area of Mysuru, including Kuvempunagar, Vijayanagar and Saraswathipuram. No one has to travel across the city.',
    },
  ],

  'online-tuition-kochi': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Kochi?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Kochi online, 1-on-1, from the child’s own CBSE, ICSE and Kerala State Board textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Kochi?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'Do you teach Malayalam?',
      a: 'No. Malayalam is a school language subject in Kerala and falls outside our five subjects — English, Hindi, Mathematics, Science and Kannada. Hindi, which Kerala schools do teach, is one of ours.',
    },
    {
      q: 'Do you follow the Kerala state syllabus as well as CBSE?',
      a: 'Yes. For SSLC children we teach from the Kerala textbook and follow the school’s order; for CBSE children, the NCERT book. The demo class is where we check which one your child is actually working from and where the gaps are.',
    },
    { q: 'Are your tutors in Kochi, and do they come home?', a: TUTORS_ANSWER('Kochi') },
    {
      q: 'Do you teach in Kakkanad, Edappally, Kaloor and other parts of Kochi?',
      a: 'Yes. Every class is live and online, so children join from any area of Kochi, including Kakkanad, Edappally and Kaloor. No one has to travel across the city.',
    },
  ],

  'online-tuition-bhubaneswar': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Bhubaneswar?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Bhubaneswar online, 1-on-1, from the child’s own CBSE, ICSE and Odisha Board textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'Do you teach Odia?',
      a: 'No. Odia is a school language subject across Odisha, and our subjects are English, Hindi, Mathematics, Science and Kannada.',
    },
    {
      q: 'Can one tutor cover Mathematics and Science, or do we need two?',
      a: 'Most families take one subject per class slot, with the same tutor where they teach both. If your child needs Mathematics and Science, we usually set two weekly slots rather than splitting one class between subjects — half an hour each ends up helping neither.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in Patia, Chandrasekharpur, Saheed Nagar and other parts of Bhubaneswar?',
      a: 'Yes. Every class is live and online, so children join from any area of Bhubaneswar, including Patia, Chandrasekharpur and Saheed Nagar. No one has to travel across the city.',
    },
  ],

  'online-tuition-chandigarh': [
    {
      q: 'Which is the best 1-on-1 online tuition for kids in Chandigarh?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches children in Chandigarh online, 1-on-1, from the child’s own CBSE and ICSE textbook, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in Chandigarh?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families in India the monthly fee ranges from ₹1,800 to ₹5,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'We move every few years with a posting. Can classes continue?',
      a: 'Yes — that is one of the real advantages of online. The same tutor continues wherever you are posted, and when the school changes we start by finding out exactly where the new school’s syllabus sits against the old one.',
    },
    {
      q: 'Do you teach Punjabi?',
      a: 'No. Punjabi is taught as a language subject in Chandigarh schools, and our five subjects are English, Hindi, Mathematics, Science and Kannada.',
    },
    { q: 'Are your tutors in Chandigarh, and do they come home?', a: TUTORS_ANSWER('Chandigarh') },
    {
      q: 'Do you teach in Mohali, Panchkula, Zirakpur and other parts of Chandigarh?',
      a: 'Yes. Every class is live and online, so children join from any area of Chandigarh, including Mohali, Panchkula and Zirakpur. No one has to travel across the city.',
    },
  ],

  'online-tuition-uae': [
    {
      q: 'Which is the best 1-on-1 online tuition for Indian kids in the UAE?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches Indian children in the UAE online, 1-on-1, with tutors in Bengaluru who follow CBSE, ICSE and State Board textbooks, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in the UAE?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families abroad the monthly fee ranges from ₹4,000 to ₹10,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'What time would classes be in Dubai or Abu Dhabi?',
      a: 'India is 1 hour 30 minutes ahead, so almost any after-school hour works: a 6pm class in the UAE is 7.30pm in India. Morning slots before school are equally easy, and weekend timings are flexible.',
    },
    {
      q: 'Our school follows CBSE. Do you teach the same books?',
      a: 'Yes. Many Indian schools in the UAE follow CBSE, so the NCERT textbook is the one we work with every day. If your child’s school follows ICSE or a British curriculum, we teach from that material instead.',
    },
    {
      q: 'Can our child keep up Hindi or Kannada while living abroad?',
      a: 'Yes, and it is a common reason UAE families come to us. We teach both as school subjects and as reading and writing practice for children who speak the language at home but have never learnt to write it.',
    },
    {
      q: 'Do you teach in Dubai, Abu Dhabi, Sharjah and other parts of the UAE?',
      a: 'Yes. Every class is live and online, so children join from anywhere in the UAE, including Dubai, Abu Dhabi and Sharjah. Class times are fixed around your local time.',
    },
  ],

  'online-tuition-singapore': [
    {
      q: 'Which is the best 1-on-1 online tuition for Indian kids in Singapore?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches Indian children in Singapore online, 1-on-1, with tutors in Bengaluru who follow CBSE, ICSE and State Board textbooks, starting with a free 30-minute demo.',
    },
    {
      q: 'What time would classes be in Singapore?',
      a: 'Singapore is 2 hours 30 minutes ahead of India, so a 5.30pm class there is 3pm in India — a comfortable slot on both sides, which is why Singapore timings rarely need rescheduling.',
    },
    {
      q: 'Our child is in the Singapore national curriculum, not CBSE. Can you still help?',
      a: 'Yes. We teach from your child’s own school material rather than an Indian textbook. Mathematics and Science are where we help most in that case, alongside Hindi or Kannada as a home language.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in Tampines, Punggol, Jurong and other parts of Singapore?',
      a: 'Yes. Every class is live and online, so children join from anywhere in Singapore, including Tampines, Punggol and Jurong. Class times are fixed around your local time.',
    },
  ],

  'online-tuition-uk': [
    {
      q: 'Which is the best 1-on-1 online tuition for Indian kids in the UK?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches Indian children in the UK online, 1-on-1, with tutors in Bengaluru who follow CBSE, ICSE and State Board textbooks, starting with a free 30-minute demo.',
    },
    {
      q: 'What are the fees for online tuition in the UK?',
      a: 'Fees are monthly, for 8 or more classes a month, with no registration fee. For families abroad the monthly fee ranges from ₹4,000 to ₹10,000, depending on your child’s class and subjects. We share the exact fee on WhatsApp after the free demo.',
    },
    {
      q: 'What time would classes be in the UK?',
      a: 'India is 4 hours 30 minutes ahead in British Summer Time and 5 hours 30 minutes ahead in winter. Most UK families settle on a late-afternoon UK slot or a weekend morning, both of which land in a normal Indian evening.',
    },
    {
      q: 'Do you teach the GCSE syllabus?',
      a: 'We teach from your child’s own school material and specification rather than an Indian textbook. For GCSE Mathematics and Science that works well; we are not an exam board specialist, so we are upfront that our strength is explaining the underlying topics one-on-one.',
    },
    {
      q: 'Can our child learn Hindi or Kannada as a heritage language?',
      a: 'Yes. This is a frequent request from UK families — reading and writing a language the child hears at home but has never studied formally. We start from the alphabet if that is where they are.',
    },
    {
      q: 'Do you teach in London, Birmingham, Leicester and other parts of the UK?',
      a: 'Yes. Every class is live and online, so children join from anywhere in the UK, including London, Birmingham and Leicester. Class times are fixed around your local time.',
    },
  ],

  'online-tuition-usa': [
    {
      q: 'Which is the best 1-on-1 online tuition for Indian kids in the USA?',
      a: 'The best fit depends on how your child learns. Large platforms suit self-motivated children. A child who hesitates to ask questions in a batch usually does better one-to-one. Viha Kids teaches Indian children in the USA online, 1-on-1, with tutors in Bengaluru who follow CBSE, ICSE and State Board textbooks, starting with a free 30-minute demo.',
    },
    {
      q: 'How do the timings work with the time difference?',
      a: 'India is roughly 9 hours 30 minutes ahead of US Eastern time and 12 hours 30 minutes ahead of Pacific, shifting an hour with daylight saving. Two patterns work: early morning before school US time, which is a normal Indian evening, or weekend mornings.',
    },
    {
      q: 'Our child is in a US school. Can you teach that curriculum?',
      a: 'We teach from your child’s own class material rather than an Indian textbook, and we are honest about the fit: Mathematics and Science support one-on-one is where we help most, plus Hindi or Kannada for children growing up away from the language.',
    },
    { q: 'What do classes cost?', a: FEES_ANSWER },
    {
      q: 'Do you teach in New Jersey, California, Texas and other parts of the USA?',
      a: 'Yes. Every class is live and online, so children join from anywhere in the USA, including New Jersey, California and Texas. Class times are fixed around your local time.',
    },
  ],
};
