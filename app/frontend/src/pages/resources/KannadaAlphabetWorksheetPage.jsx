import { useEffect } from 'react';
import WorksheetParentCallout from '../../components/WorksheetParentCallout';
import { Link } from 'react-router-dom';
import MinimalPageLayout from '../../components/MinimalPageLayout';
import { MoreWorksheets, TracingTips } from '../../components/WorksheetTraceCard';
import { useDocumentHead } from '../../lib/useDocumentHead';
import { STATIC_ROUTE_HEADS } from '../../data/staticRouteHeads';

const FONT_LINK_ID = 'noto-sans-kannada-font';

const VOWELS = [
  { kn: 'ಅ', translit: 'a' },
  { kn: 'ಆ', translit: 'ā' },
  { kn: 'ಇ', translit: 'i' },
  { kn: 'ಈ', translit: 'ī' },
  { kn: 'ಉ', translit: 'u' },
  { kn: 'ಊ', translit: 'ū' },
  { kn: 'ಋ', translit: 'ṛ' },
  { kn: 'ಎ', translit: 'e' },
  { kn: 'ಏ', translit: 'ē' },
  { kn: 'ಐ', translit: 'ai' },
  { kn: 'ಒ', translit: 'o' },
  { kn: 'ಓ', translit: 'ō' },
  { kn: 'ಔ', translit: 'au' },
  { kn: 'ಅಂ', translit: 'aṁ' },
  { kn: 'ಅಃ', translit: 'aḥ' },
];

const CONSONANT_GROUPS = [
  {
    label: 'ಕ ವರ್ಗ',
    letters: [
      { kn: 'ಕ', translit: 'ka' }, { kn: 'ಖ', translit: 'kha' }, { kn: 'ಗ', translit: 'ga' }, { kn: 'ಘ', translit: 'gha' }, { kn: 'ಙ', translit: 'ṅa' },
    ],
  },
  {
    label: 'ಚ ವರ್ಗ',
    letters: [
      { kn: 'ಚ', translit: 'cha' }, { kn: 'ಛ', translit: 'chha' }, { kn: 'ಜ', translit: 'ja' }, { kn: 'ಝ', translit: 'jha' }, { kn: 'ಞ', translit: 'ña' },
    ],
  },
  {
    label: 'ಟ ವರ್ಗ',
    letters: [
      { kn: 'ಟ', translit: 'ṭa' }, { kn: 'ಠ', translit: 'ṭha' }, { kn: 'ಡ', translit: 'ḍa' }, { kn: 'ಢ', translit: 'ḍha' }, { kn: 'ಣ', translit: 'ṇa' },
    ],
  },
  {
    label: 'ತ ವರ್ಗ',
    letters: [
      { kn: 'ತ', translit: 'ta' }, { kn: 'ಥ', translit: 'tha' }, { kn: 'ದ', translit: 'da' }, { kn: 'ಧ', translit: 'dha' }, { kn: 'ನ', translit: 'na' },
    ],
  },
  {
    label: 'ಪ ವರ್ಗ',
    letters: [
      { kn: 'ಪ', translit: 'pa' }, { kn: 'ಫ', translit: 'pha' }, { kn: 'ಬ', translit: 'ba' }, { kn: 'ಭ', translit: 'bha' }, { kn: 'ಮ', translit: 'ma' },
    ],
  },
  {
    label: 'ಯ ಲ ವ ಶ ಳ',
    letters: [
      { kn: 'ಯ', translit: 'ya' }, { kn: 'ರ', translit: 'ra' }, { kn: 'ಲ', translit: 'la' }, { kn: 'ವ', translit: 'va' },
      { kn: 'ಶ', translit: 'śa' }, { kn: 'ಷ', translit: 'ṣa' }, { kn: 'ಸ', translit: 'sa' }, { kn: 'ಹ', translit: 'ha' }, { kn: 'ಳ', translit: 'ḷa' },
    ],
  },
];

function TraceCard({ kn, translit }) {
  return (
    <div className="trace-card">
      <span className="trace-letter" lang="kn">{kn}</span>
      <span className="trace-translit">{translit}</span>
      <div className="practice-boxes" aria-hidden="true">
        <span className="practice-box" lang="kn">{kn}</span>
        <span className="practice-box" />
        <span className="practice-box" />
      </div>
    </div>
  );
}

export default function KannadaAlphabetWorksheetPage() {
  useDocumentHead(STATIC_ROUTE_HEADS['/kannada-alphabet-tracing-worksheet']);

  useEffect(() => {
    if (document.getElementById(FONT_LINK_ID)) return;
    const link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Kannada:wght@400;600&display=swap';
    document.head.appendChild(link);
  }, []);

  // Scopes the print stylesheet to just this page, so the site header/
  // footer are hidden when printing without affecting other pages that
  // share MinimalPageLayout.
  useEffect(() => {
    document.body.classList.add('print-worksheet');
    return () => document.body.classList.remove('print-worksheet');
  }, []);

  return (
    <MinimalPageLayout backTo="/kannada-online-tuition" backLabel="Kannada tuition">
      <div className="page-head">
        <span className="eyebrow no-print">Free Printable · Kannada</span>
        <h1>Kannada Alphabet (Varnamale) Tracing Worksheet</h1>
        <p className="post-meta no-print">Free to print · No sign-up required</p>
      </div>

      <div className="worksheet-intro prose no-print">
        <p>This is a complete, printable Kannada Varnamale worksheet — all 15 vowels (<span lang="kn">ಸ್ವರಗಳು</span>, swaragalu) and all 34 consonants (<span lang="kn">ವ್ಯಂಜನಗಳು</span>, vyanjanagalu), grouped the way they're traditionally taught in school. It's meant for children just starting to read and write Kannada, including kids who don't hear the language much at home.</p>
        <p><strong>How to use it:</strong> trace over the light grey letter first, then copy it freehand in the two blank boxes next to it. Ten minutes a day, a few letters at a time, works better than doing the whole sheet in one sitting.</p>
        <button type="button" className="btn btn-primary worksheet-print-btn" onClick={() => window.print()}>
          🖨️ Print this worksheet
        </button>
      </div>

      <WorksheetParentCallout subject="Kannada" topic="Kannada reading and writing" tuitionTo="/kannada-online-tuition" source="kannada-alphabet" />

      <section className="worksheet-section">
        <h2>Vowels — <span lang="kn">ಸ್ವರಗಳು</span></h2>
        <div className="worksheet-grid">
          {VOWELS.map((v) => <TraceCard key={v.kn} {...v} />)}
        </div>
      </section>

      {CONSONANT_GROUPS.map((group) => (
        <section className="worksheet-section" key={group.label}>
          <h2><span lang="kn">{group.label}</span></h2>
          <div className="worksheet-grid">
            {group.letters.map((l) => <TraceCard key={l.kn} {...l} />)}
          </div>
        </section>
      ))}

      <TracingTips>
        <h2>Kannada letters: what to watch for</h2>
        <ul>
          <li><strong>Warm up with curves.</strong> Kannada letters are built from loops and curves rather than straight lines. Drawing a few circles and loops on rough paper first loosens the hand.</li>
          <li><strong>Short and long vowels.</strong> <span lang="kn">ಇ</span> and <span lang="kn">ಈ</span>, <span lang="kn">ಉ</span> and <span lang="kn">ಊ</span>, <span lang="kn">ಎ</span> and <span lang="kn">ಏ</span>, <span lang="kn">ಒ</span> and <span lang="kn">ಓ</span> come in pairs. Say the long one for twice as long, so your child hears the difference as well as sees it.</li>
          <li><strong>Teach look-alikes as pairs.</strong> Several consonants are the plain letter with one small extra stroke: <span lang="kn">ಪ</span> and <span lang="kn">ಫ</span>, <span lang="kn">ದ</span> and <span lang="kn">ಧ</span>, <span lang="kn">ಡ</span> and <span lang="kn">ಢ</span>. Write each pair side by side and point out the stroke that changes.</li>
          <li><strong>If you do not read Kannada yourself.</strong> The small English letters under each letter show how it sounds. A line over a vowel (ā, ī, ū) means it is held for longer, and a dot under a consonant (ṭ, ḍ, ṇ) means the tip of the tongue curls back to touch the roof of the mouth.</li>
          <li><strong>What comes next.</strong> Once the letters are familiar, try short words that need no vowel signs, such as <span lang="kn">ಮರ</span> (tree) and <span lang="kn">ಜನ</span> (people), before moving on to the <span lang="kn">ಕಾಗುಣಿತ</span> (kaagunita), where each consonant is joined with the vowel signs.</li>
        </ul>
      </TracingTips>

      <MoreWorksheets current="/kannada-alphabet-tracing-worksheet" />

      <div className="cta-band no-print">
        <h2>Need more than a worksheet?</h2>
        <p>
          For children who are still reading noticeably slower than their grade level, our{' '}
          <Link to="/blog-kannada-reading-tips.html">5 tips for building Kannada reading confidence at home</Link>{' '}
          is a good next step — and for one-on-one support from native-speaker tutors, see{' '}
          <Link to="/kannada-online-tuition">online Kannada classes for kids</Link>.
        </p>
        <Link className="btn btn-primary" to="/register">Book a free demo class</Link>
      </div>
    </MinimalPageLayout>
  );
}
