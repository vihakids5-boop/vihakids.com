import BlogPostLayout from '../../components/BlogPostLayout';

export default function BlogEnglishGrammarBasicsPage() {
  return (
    <BlogPostLayout
      slug="/blog-english-grammar-basics.html"
      category="English"
      title="English Grammar Basics for Kids: Parts of Speech & Present Tense"
      metaTitle="English Grammar Basics for Kids: Parts of Speech | Viha Kids"
      description="An easy reference for two grammar topics every child meets early: the 8 parts of speech and the four present tenses, with examples and common mistakes."
      meta="12 Sep 2026 · 7 min read"
      ctaHeading="Want a tutor who explains grammar this simply, every week?"
      ctaBody="Tell us your child's grade and board, and we'll show you exactly how we'd build up their English grammar from where they are today."
      ctaWhatsAppText="Hi, I'd like help with my child's English grammar basics"
      relatedLinks={[
        { to: '/english-online-tuition', label: 'English & Spoken English Online Tuition for Classes 1–10' },
        { to: '/online-tuition-class-5', label: 'Online Tuition for Class 5' },
      ]}
    >
      <p>Most grammar struggles in the early years come down to two things: not knowing what job a word is doing in a sentence, and mixing up tenses that look similar on the page but mean different things. Once both of those click, everything else — comprehension, essay writing, even spoken English — gets noticeably easier.</p>
      <p>Here are both topics laid out the way we actually teach them, as a reference you can keep coming back to rather than something to memorise in one sitting.</p>

      <h2>1. Parts of Speech — the job every word does</h2>
      <p>Every word in a sentence has a job. Once a child can name that job, sentences stop being a string of memorised words and start making structural sense.</p>
      <table className="board-table">
        <thead>
          <tr><th>Part of speech</th><th>What it does</th><th>Example</th></tr>
        </thead>
        <tbody>
          <tr><td>Noun</td><td>Names a person, place, thing or idea</td><td>Riya has a <strong>book</strong>.</td></tr>
          <tr><td>Pronoun</td><td>Stands in for a noun</td><td><strong>She</strong> is reading.</td></tr>
          <tr><td>Verb</td><td>Shows an action or a state</td><td>Birds <strong>fly</strong>.</td></tr>
          <tr><td>Adjective</td><td>Describes a noun or pronoun</td><td>It is a <strong>blue</strong> bag.</td></tr>
          <tr><td>Adverb</td><td>Describes a verb, adjective or another adverb</td><td>He runs <strong>fast</strong>.</td></tr>
          <tr><td>Preposition</td><td>Shows place, time or direction</td><td>The pen is <strong>on</strong> the table.</td></tr>
          <tr><td>Conjunction</td><td>Joins words or sentences</td><td>Riya <strong>and</strong> Sita sang.</td></tr>
          <tr><td>Interjection</td><td>Shows sudden feeling</td><td><strong>Wow!</strong> That is amazing.</td></tr>
        </tbody>
      </table>

      <p><strong>One sentence, several jobs at once</strong> — this is the example that usually makes it click:</p>
      <p style={{ textAlign: 'center', fontSize: '1.1rem', margin: '0 0 24px' }}>
        <strong>The</strong> <em>smart</em> boy <u>runs</u> <em>very quickly</em> to school.
      </p>
      <p style={{ marginTop: '-14px', color: 'var(--ink-soft)', fontSize: '0.9rem', textAlign: 'center' }}>
        article · adjective · noun · verb · adverb + adverb · preposition · noun
      </p>

      <h3>Where kids usually slip up</h3>
      <ul className="checklist">
        <li><span className="mark">✓</span><span><strong>The same word can be different parts of speech.</strong> "Play" is a verb in "they play cricket" but a noun in "the play was long." What matters is the job it's doing in that specific sentence, not the word itself.</span></li>
        <li><span className="mark">✓</span><span><strong>Adjective vs. adverb gets confused constantly.</strong> An adjective describes a noun ("a <em>quick</em> runner"); an adverb describes the verb ("runs <em>quickly</em>"). If it's describing a person or thing, it's an adjective; if it's describing an action, it's an adverb.</span></li>
        <li><span className="mark">✓</span><span><strong>One sentence can, and usually does, contain several parts of speech together.</strong> Children sometimes expect one "type" per sentence — pointing out that a single short sentence uses five or six different parts of speech at once helps it stick.</span></li>
      </ul>

      <h2>2. The Present Tense — all four forms, side by side</h2>
      <p>English has four present-tense forms, and the confusion is almost always about which one to use, not how to build the sentence. Seeing all four side by side, for the same verb, makes the difference obvious.</p>

      <h3>Simple Present — habits, routines, facts</h3>
      <table className="board-table">
        <thead><tr><th>Structure</th><th>Example</th><th>Use</th></tr></thead>
        <tbody>
          <tr><td>V1 / V1 + s/es</td><td>She <strong>studies</strong> English every day.</td><td>Habits, routines, facts, and things that are regularly true.</td></tr>
        </tbody>
      </table>

      <h3>Present Continuous — happening right now</h3>
      <table className="board-table">
        <thead><tr><th>Structure</th><th>Example</th><th>Use</th></tr></thead>
        <tbody>
          <tr><td>am / is / are + V-ing</td><td>She <strong>is reading</strong> a book.</td><td>An action that is happening at this exact moment.</td></tr>
        </tbody>
      </table>

      <h3>Present Perfect — completed, but connected to now</h3>
      <table className="board-table">
        <thead><tr><th>Structure</th><th>Example</th><th>Use</th></tr></thead>
        <tbody>
          <tr><td>has / have + V3</td><td>She <strong>has finished</strong> her work.</td><td>An action completed recently, where the result still matters right now.</td></tr>
        </tbody>
      </table>

      <h3>Present Perfect Continuous — started earlier, still going</h3>
      <table className="board-table">
        <thead><tr><th>Structure</th><th>Example</th><th>Use</th></tr></thead>
        <tbody>
          <tr><td>has / have been + V-ing</td><td>She <strong>has been studying</strong> for two hours.</td><td>An action that started in the past and is still continuing now.</td></tr>
        </tbody>
      </table>

      <h3>The one rule that untangles most mistakes</h3>
      <ul className="checklist">
        <li><span className="mark">✓</span><span><strong>Use "since" for a starting point</strong> — since 5 o'clock, since Monday, since last year.</span></li>
        <li><span className="mark">✓</span><span><strong>Use "for" for a duration</strong> — for two hours, for three days, for a long time.</span></li>
        <li><span className="mark">✓</span><span><strong>He / She / It always takes the singular form</strong> — studies, is, has — while I / You / We / They take the plain form — study, are, have. This one rule fixes the majority of subject-verb agreement mistakes in present tense.</span></li>
      </ul>

      <p style={{ background: 'var(--paper-raised)', border: '1px solid var(--line)', borderRadius: 'var(--radius)', padding: '16px 20px', marginBottom: '28px' }}>
        <strong>Quick way to tell them apart:</strong> Simple Present = routine or fact. Present Continuous = happening right now. Present Perfect = completed but connected to now. Present Perfect Continuous = started earlier and still continuing.
      </p>

      <h2>A daily practice habit that actually works</h2>
      <p>Grammar sticks through use, not through re-reading a rule. A simple habit: pick one part-of-speech or one present-tense form each day, and ask your child to build three real sentences about their own day using it — not textbook examples, their own. "I have been doing my homework since 4 o'clock" teaches present perfect continuous far better than copying a sentence about someone else's homework ever will.</p>
    </BlogPostLayout>
  );
}
