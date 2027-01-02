import { Link } from 'react-router-dom';
import { useDocumentHead } from '../lib/useDocumentHead';
import RegisterFormWizard from '../components/RegisterFormWizard';
import { BOARD_PAGES, CLASS_PAGES, SUBJECT_PAGES, COUNTRY_PAGES, CITY_PAGES, HOMESCHOOL_PAGES, BOARD_CLASS_PAGES } from '../data/tuitionLandingPages';
import { BOARD_CLASS_FAQS } from '../data/boardClassPages';
import { TUITION_PAGE_FAQS, buildTuitionFaqJsonLd } from '../data/tuitionPageFaqs';
import { CITY_PAGE_DETAILS } from '../data/cityPageDetails';
import { CITY_PAGE_FAQS } from '../data/cityPageFaqs';

const CATEGORY_LABEL = {
  board: 'Explore by board',
  class: 'Explore by class',
  subject: 'Explore by subject',
  country: 'Explore by country',
  city: 'Explore by city',
  homeschool: 'For homeschooling families',
};

const RELATED_BLOG_POSTS = {
  'cbse-online-tuition': [{ to: '/blog-cbse-vs-icse-which-is-better.html', label: 'CBSE vs ICSE: Which Is Better for My Child?' }, { to: '/blog-cbse-icse-state-board-kannada-hindi.html', label: 'CBSE, ICSE and State Board: Meaning in Kannada, Explained for Parents' }],
  'icse-online-tuition': [{ to: '/blog-cbse-vs-icse-which-is-better.html', label: 'CBSE vs ICSE: Which Is Better for My Child?' }, { to: '/blog-cbse-icse-state-board-kannada-hindi.html', label: 'CBSE, ICSE and State Board: Meaning in Kannada, Explained for Parents' }],
  'state-board-online-tuition': [{ to: '/blog-cbse-icse-state-board-kannada-hindi.html', label: 'CBSE, ICSE and State Board: Meaning in Kannada, Explained for Parents' }, { to: '/blog-kannada-reading-tips.html', label: '5 Simple Ways to Help Your Child Read Kannada Confidently at Home' }],
  'math-online-tuition': [{ to: '/blog-choosing-online-math-tutor.html', label: 'How to Choose the Right Online Math Tutor for Your Child' }, { to: '/class-7-8-linear-equations-worksheet', label: 'Free Class 7–8 linear equations worksheet' }, { to: '/class-10-quadratic-equations-worksheet', label: 'Free Class 10 quadratic equations worksheet' }],
  'science-online-tuition': [{ to: '/blog-science-learning-tips.html', label: 'How to Help Your Child Understand Science — Not Just Memorise It' }, { to: '/class-9-motion-numericals-worksheet', label: 'Free Class 9 motion numericals worksheet' }, { to: '/class-10-balancing-chemical-equations-worksheet', label: 'Free Class 10 chemical equations worksheet' }],
  'english-online-tuition': [{ to: '/blog-english-grammar-basics.html', label: 'English Grammar Basics for Kids: Parts of Speech & Present Tense' }, { to: '/english-alphabet-tracing-worksheet', label: 'Free English A to Z tracing worksheet' }, { to: '/class-5-8-english-tenses-worksheet', label: 'Free English tenses worksheet' }],
  'kannada-online-tuition': [{ to: '/blog-kannada-reading-tips.html', label: '5 Simple Ways to Help Your Child Read Kannada Confidently at Home' }, { to: '/kannada-alphabet-tracing-worksheet', label: 'Free Kannada Varnamale tracing worksheet' }, { to: '/online-kannada-classes-usa', label: 'Online Kannada classes for kids in the USA' }, { to: '/online-kannada-classes-uae', label: 'Online Kannada classes for kids in the UAE' }, { to: '/online-kannada-classes-uk', label: 'Online Kannada classes for kids in the UK' }, { to: '/online-kannada-classes-singapore', label: 'Online Kannada classes for kids in Singapore' }],
  'online-tuition-usa': [{ to: '/online-tuition-nri-kids', label: 'Online tuition for NRI kids with Indian tutors' }, { to: '/online-kannada-classes-usa', label: 'Online Kannada classes for kids in the USA' }, { to: '/online-hindi-classes-usa', label: 'Online Hindi classes for kids in the USA' }, { to: '/kannada-online-tuition', label: 'Kannada online tuition for Classes 1–10' }, { to: '/hindi-online-tuition', label: 'Hindi online tuition for Classes 1–10' }],
  'online-tuition-uae': [{ to: '/online-tuition-nri-kids', label: 'Online tuition for NRI kids with Indian tutors' }, { to: '/online-kannada-classes-uae', label: 'Online Kannada classes for kids in the UAE' }, { to: '/online-hindi-classes-uae', label: 'Online Hindi classes for kids in the UAE' }, { to: '/kannada-online-tuition', label: 'Kannada online tuition for Classes 1–10' }, { to: '/hindi-online-tuition', label: 'Hindi online tuition for Classes 1–10' }],
  'online-hindi-classes-uae': [{ to: '/hindi-varnamala-tracing-worksheet', label: 'Free Hindi Varnamala tracing worksheet' }, { to: '/hindi-online-tuition', label: 'Hindi online tuition for Classes 1–10' }, { to: '/online-tuition-uae', label: 'Online tuition for Indian students in the UAE' }, { to: '/online-kannada-classes-uae', label: 'Online Kannada classes for kids in the UAE' }, { to: '/online-hindi-classes-usa', label: 'Online Hindi classes for kids in the USA' }],
  'online-tuition-nri-kids': [{ to: '/online-tuition-usa', label: 'Online tuition for Indian students in the USA' }, { to: '/online-tuition-uae', label: 'Online tuition for Indian students in the UAE' }, { to: '/online-tuition-uk', label: 'Online tuition for Indian students in the UK' }, { to: '/online-tuition-singapore', label: 'Online tuition for Indian students in Singapore' }, { to: '/kannada-online-tuition', label: 'Online Kannada classes for kids' }, { to: '/hindi-online-tuition', label: 'Online Hindi classes for kids' }],
  'online-tuition-uk': [{ to: '/online-tuition-nri-kids', label: 'Online tuition for NRI kids with Indian tutors' }, { to: '/online-kannada-classes-uk', label: 'Online Kannada classes for kids in the UK' }, { to: '/online-hindi-classes-uk', label: 'Online Hindi classes for kids in the UK' }, { to: '/kannada-online-tuition', label: 'Kannada online tuition for Classes 1–10' }, { to: '/hindi-online-tuition', label: 'Hindi online tuition for Classes 1–10' }],
  'online-tuition-singapore': [{ to: '/online-tuition-nri-kids', label: 'Online tuition for NRI kids with Indian tutors' }, { to: '/online-kannada-classes-singapore', label: 'Online Kannada classes for kids in Singapore' }, { to: '/online-hindi-classes-singapore', label: 'Online Hindi classes for kids in Singapore' }, { to: '/kannada-online-tuition', label: 'Kannada online tuition for Classes 1–10' }, { to: '/hindi-online-tuition', label: 'Hindi online tuition for Classes 1–10' }],
  'online-hindi-classes-uk': [{ to: '/hindi-varnamala-tracing-worksheet', label: 'Free Hindi Varnamala tracing worksheet' }, { to: '/hindi-online-tuition', label: 'Hindi online tuition for Classes 1–10' }, { to: '/online-tuition-uk', label: 'Online tuition for Indian students in the UK' }, { to: '/online-kannada-classes-uk', label: 'Online Kannada classes for kids in the UK' }],
  'online-hindi-classes-singapore': [{ to: '/hindi-varnamala-tracing-worksheet', label: 'Free Hindi Varnamala tracing worksheet' }, { to: '/hindi-online-tuition', label: 'Hindi online tuition for Classes 1–10' }, { to: '/online-tuition-singapore', label: 'Online tuition for Indian students in Singapore' }, { to: '/online-kannada-classes-singapore', label: 'Online Kannada classes for kids in Singapore' }],
  'online-kannada-classes-uk': [{ to: '/kannada-alphabet-tracing-worksheet', label: 'Free Kannada Varnamale tracing worksheet' }, { to: '/blog-kannada-reading-tips.html', label: '5 Simple Ways to Help Your Child Read Kannada Confidently at Home' }, { to: '/kannada-online-tuition', label: 'Kannada online tuition for Classes 1–10' }, { to: '/online-tuition-uk', label: 'Online tuition for Indian students in the UK' }, { to: '/online-kannada-classes-usa', label: 'Online Kannada classes for kids in the USA' }],
  'online-kannada-classes-singapore': [{ to: '/kannada-alphabet-tracing-worksheet', label: 'Free Kannada Varnamale tracing worksheet' }, { to: '/blog-kannada-reading-tips.html', label: '5 Simple Ways to Help Your Child Read Kannada Confidently at Home' }, { to: '/kannada-online-tuition', label: 'Kannada online tuition for Classes 1–10' }, { to: '/online-tuition-singapore', label: 'Online tuition for Indian students in Singapore' }, { to: '/online-kannada-classes-uae', label: 'Online Kannada classes for kids in the UAE' }],
  'online-kannada-classes-uae': [{ to: '/kannada-alphabet-tracing-worksheet', label: 'Free Kannada Varnamale tracing worksheet' }, { to: '/blog-kannada-reading-tips.html', label: '5 Simple Ways to Help Your Child Read Kannada Confidently at Home' }, { to: '/kannada-online-tuition', label: 'Kannada online tuition for Classes 1–10' }, { to: '/online-tuition-uae', label: 'Online tuition for Indian students in the UAE' }, { to: '/online-kannada-classes-usa', label: 'Online Kannada classes for kids in the USA' }],
  'online-hindi-classes-usa': [{ to: '/hindi-varnamala-tracing-worksheet', label: 'Free Hindi Varnamala tracing worksheet' }, { to: '/hindi-online-tuition', label: 'Hindi online tuition for Classes 1–10' }, { to: '/online-tuition-usa', label: 'Online tuition for Indian students in the USA' }, { to: '/online-kannada-classes-usa', label: 'Online Kannada classes for kids in the USA' }],
  'online-kannada-classes-usa': [{ to: '/kannada-alphabet-tracing-worksheet', label: 'Free Kannada Varnamale tracing worksheet' }, { to: '/blog-kannada-reading-tips.html', label: '5 Simple Ways to Help Your Child Read Kannada Confidently at Home' }, { to: '/kannada-online-tuition', label: 'Kannada online tuition for Classes 1–10' }, { to: '/online-tuition-usa', label: 'Online tuition for Indian students in the USA' }],
  'hindi-online-tuition': [{ to: '/blog-cbse-icse-state-board-kannada-hindi.html', label: 'CBSE, ICSE and State Board: Meaning in Kannada, Explained for Parents' }, { to: '/hindi-varnamala-tracing-worksheet', label: 'Free Hindi Varnamala tracing worksheet' }, { to: '/online-hindi-classes-usa', label: 'Online Hindi classes for kids in the USA' }, { to: '/online-hindi-classes-uae', label: 'Online Hindi classes for kids in the UAE' }, { to: '/online-hindi-classes-uk', label: 'Online Hindi classes for kids in the UK' }, { to: '/online-hindi-classes-singapore', label: 'Online Hindi classes for kids in Singapore' }],
  'online-tuition-class-9': [{ to: '/blog-exam-stress-confidence.html', label: 'How to Help Your Child Build Real Confidence, Not Just Chase Marks' }, { to: '/class-9-motion-numericals-worksheet', label: 'Free Class 9 motion numericals worksheet' }],
  'online-tuition-class-10': [{ to: '/blog-exam-stress-confidence.html', label: 'How to Help Your Child Build Real Confidence, Not Just Chase Marks' }, { to: '/class-10-quadratic-equations-worksheet', label: 'Free Class 10 quadratic equations worksheet' }, { to: '/class-10-trigonometry-worksheet', label: 'Free Class 10 trigonometry worksheet' }, { to: '/class-10-balancing-chemical-equations-worksheet', label: 'Free Class 10 chemical equations worksheet' }],
  'online-tuition-class-1': [{ to: '/class-1-3-plurals-s-es-worksheet', label: 'Free plurals worksheet' }, { to: '/class-1-3-nouns-worksheet', label: 'Free nouns worksheet' }],
  'online-tuition-class-2': [{ to: '/class-1-3-nouns-worksheet', label: 'Free nouns worksheet' }, { to: '/class-2-4-prepositions-worksheet', label: 'Free prepositions worksheet' }],
  'online-tuition-class-3': [{ to: '/class-2-4-adjectives-comparatives-superlatives-worksheet', label: 'Free adjectives worksheet' }, { to: '/class-2-4-contractions-worksheet', label: 'Free contractions worksheet' }],
  'online-tuition-class-4': [{ to: '/class-4-5-multiplication-division-worksheet', label: 'Free multiplication and division worksheet' }, { to: '/class-2-4-adjectives-comparatives-superlatives-worksheet', label: 'Free adjectives worksheet' }],
  'online-tuition-class-5': [{ to: '/class-4-5-multiplication-division-worksheet', label: 'Free multiplication and division worksheet' }, { to: '/class-5-6-fractions-decimals-worksheet', label: 'Free fractions and decimals worksheet' }],
  'online-tuition-class-6': [{ to: '/class-5-6-fractions-decimals-worksheet', label: 'Free fractions and decimals worksheet' }, { to: '/class-6-7-integers-bodmas-worksheet', label: 'Free integers and BODMAS worksheet' }],
  'online-tuition-class-7': [{ to: '/class-6-7-integers-bodmas-worksheet', label: 'Free integers and BODMAS worksheet' }, { to: '/class-7-8-linear-equations-worksheet', label: 'Free linear equations worksheet' }],
  'online-tuition-class-8': [{ to: '/class-7-8-linear-equations-worksheet', label: 'Free linear equations worksheet' }, { to: '/class-5-8-verb-collocations-worksheet', label: 'Free make, do, have, take worksheet' }],
  'homeschool-math-tutor-india': [{ to: '/blog-nios-vs-igcse-homeschool-india.html', label: 'NIOS vs IGCSE for Homeschooled Students in India' }, { to: '/blog-choosing-online-math-tutor.html', label: 'How to Choose the Right Online Math Tutor for Your Child' }, { to: '/worksheets', label: 'Free printable worksheets for Classes 1–10' }],
  'nios-class-10-math-online-classes': [{ to: '/blog-nios-vs-igcse-homeschool-india.html', label: 'NIOS vs IGCSE for Homeschooled Students in India' }, { to: '/class-10-quadratic-equations-worksheet', label: 'Free Class 10 quadratic equations worksheet' }, { to: '/class-10-trigonometry-worksheet', label: 'Free Class 10 trigonometry worksheet' }],
  'morning-online-tuition-homeschool': [{ to: '/blog-nios-vs-igcse-homeschool-india.html', label: 'NIOS vs IGCSE for Homeschooled Students in India' }, { to: '/worksheets', label: 'Free printable worksheets for Classes 1–10' }],
  'gcse-online-tuition': [{ to: '/blog-nios-vs-igcse-homeschool-india.html', label: 'NIOS vs IGCSE for Homeschooled Students in India' }],
  'cambridge-online-tuition': [{ to: '/blog-nios-vs-igcse-homeschool-india.html', label: 'NIOS vs IGCSE for Homeschooled Students in India' }],
  'online-tuition-bengaluru': [{ to: '/kannada-online-tuition', label: 'Online Kannada classes for kids' }, { to: '/state-board-online-tuition', label: 'Karnataka State Board online tuition' }, { to: '/blog-kannada-reading-tips.html', label: '5 Simple Ways to Help Your Child Read Kannada Confidently at Home' }],
};

function RelatedLinks({ label, items, currentSlug }) {
  const others = items.filter((p) => p.slug !== currentSlug);
  if (!others.length) return null;
  return (
    <div className="related-links">
      <h2>{label}</h2>
      <ul>
        {others.map((p) => (
          <li key={p.slug}>
            <Link to={`/${p.slug}`}>{p.h1}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// A parent on a country page almost certainly has that country's number.
const PAGE_PHONE_CODE = {
  'online-tuition-usa': '+1',
  'online-hindi-classes-usa': '+1',
  'online-kannada-classes-uae': '+971',
  'online-hindi-classes-uae': '+971',
  'online-kannada-classes-usa': '+1',
  'online-tuition-uae': '+971',
  'online-tuition-uk': '+44',
  'online-kannada-classes-uk': '+44',
  'online-hindi-classes-uk': '+44',
  'online-hindi-classes-singapore': '+65',
  'online-kannada-classes-singapore': '+65',
  'online-tuition-singapore': '+65',
};

export default function TuitionLandingPage({ data }) {
  const { slug, metaTitle, metaDescription, eyebrow, h1, lead, paragraphs, highlights, showBoardBadges, snapshot, compare, sections, highlightsHeading, quotes } = data;

  useDocumentHead({ title: metaTitle, description: metaDescription });
  // Board + class pages carry their own links (board page, class page, the
  // class above and below, fees) in their data.
  const relatedBlogPosts = RELATED_BLOG_POSTS[slug] || data.related;
  // In-body links to the board + class pages: a board page lists its ten
  // classes, a class page lists the boards for that class.
  const boardClassLinks =
    data.category === 'board' ? BOARD_CLASS_PAGES.filter((p) => p.board === data.board)
    : data.category === 'class' ? BOARD_CLASS_PAGES.filter((p) => p.grade === data.grade)
    : [];
  const boardClassHeading = data.category === 'board' ? `${data.board} tuition by class` : `Class ${data.grade} tuition by board`;
  // City pages keep their questions in cityPageFaqs.js; the board and subject
  // pages use tuitionPageFaqs.js. Bengaluru has questions in both, so join them.
  const faqs = [...(CITY_PAGE_FAQS[slug] || []), ...(TUITION_PAGE_FAQS[slug] || []), ...(BOARD_CLASS_FAQS[slug] || [])];
  const local = CITY_PAGE_DETAILS[slug];

  return (
    <main id="top">
      <div className="wrap">
        <div className="page-head">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{h1}</h1>
          <p className="lead">{lead}</p>
          {showBoardBadges && (
            <div className="board-badges">
              <span className="board-badge b-cbse">CBSE</span>
              <span className="board-badge b-icse">ICSE</span>
              <span className="board-badge b-state">State Board</span>
            </div>
          )}
        </div>

        <div className="page-body prose">
          {paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}

          {/* Optional quick-facts list (format, topics by class, boards, billing). */}
          {snapshot && (
            <>
              <h2>{snapshot.heading}</h2>
              <dl className="local-facts">
                {snapshot.facts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {/* Optional comparison table (country pages). */}
          {compare && (
            <>
              <h2>{compare.heading}</h2>
              <div className="table-scroll">
                <table className="board-table">
                  <thead>
                    <tr>{compare.columns.map((c) => <th key={c || 'feature'} scope="col">{c}</th>)}</tr>
                  </thead>
                  <tbody>
                    {compare.rows.map(([label, ...cells]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        {cells.map((cell, i) => <td key={compare.columns[i + 1]}>{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* Optional extra sections (e.g. class timings by time zone). */}
          {sections?.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          ))}

          <h2>{highlightsHeading || 'Why parents choose Viha Kids for this'}</h2>
          <ul>
            {highlights.map((h) => <li key={h.slice(0, 24)}>{h}</li>)}
          </ul>

          {boardClassLinks.length > 0 && (
            <>
              <h2>{boardClassHeading}</h2>
              <ul>
                {boardClassLinks.map((p) => (
                  <li key={p.slug}><Link to={`/${p.slug}`}>{p.navLabel} online tuition</Link></li>
                ))}
              </ul>
            </>
          )}

          {/* City pages: the board, the Class 10 exam name and the language
              subjects that actually differ from one city to the next. */}
          {local && (
            <>
              <h2>{local.heading}</h2>
              {local.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              <dl className="local-facts">
                {local.facts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          {/* Optional parent reviews, quoted as written on Google. */}
          {quotes && (
            <>
              <h2>{quotes.heading}</h2>
              {quotes.items.map((r) => (
                <blockquote className="parent-quote" key={r.quote.slice(0, 24)}>
                  <p>“{r.quote}”</p>
                  <p className="parent-quote-name">{r.name}, Google review</p>
                </blockquote>
              ))}
            </>
          )}

          {faqs?.length > 0 && (
            <>
              <h2>Questions parents ask</h2>
              {faqs.map(({ q, a }) => (
                <div key={q.slice(0, 32)}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
              <script
                type="application/ld+json"
                // Built from our own static data; escape "<" so text can never close the tag.
                dangerouslySetInnerHTML={{ __html: JSON.stringify(buildTuitionFaqJsonLd(faqs)).replace(/</g, '\\u003c') }}
              />
            </>
          )}

          {relatedBlogPosts?.length > 0 && (
            <>
              <h2>Further reading</h2>
              <ul>
                {relatedBlogPosts.map((p) => (
                  <li key={p.to}><Link to={p.to}>{p.label}</Link></li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="page-form-wrap">
        <RegisterFormWizard defaultPhoneCode={PAGE_PHONE_CODE[slug]} />
      </div>

      <div className="wrap">
        <div className="related-links-grid">
          <RelatedLinks label={CATEGORY_LABEL.board} items={BOARD_PAGES} currentSlug={slug} />
          <RelatedLinks label={CATEGORY_LABEL.class} items={CLASS_PAGES} currentSlug={slug} />
          <RelatedLinks label="CBSE tuition by class" items={BOARD_CLASS_PAGES.filter((p) => p.board === 'CBSE')} currentSlug={slug} />
          <RelatedLinks label="ICSE tuition by class" items={BOARD_CLASS_PAGES.filter((p) => p.board === 'ICSE')} currentSlug={slug} />
          <RelatedLinks label={CATEGORY_LABEL.subject} items={SUBJECT_PAGES} currentSlug={slug} />
          <RelatedLinks label={CATEGORY_LABEL.country} items={COUNTRY_PAGES} currentSlug={slug} />
          <RelatedLinks label={CATEGORY_LABEL.city} items={CITY_PAGES} currentSlug={slug} />
          <RelatedLinks label={CATEGORY_LABEL.homeschool} items={HOMESCHOOL_PAGES} currentSlug={slug} />
        </div>
      </div>
    </main>
  );
}
