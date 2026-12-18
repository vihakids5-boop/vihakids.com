import { Link } from 'react-router-dom';
import { useDocumentHead } from '../lib/useDocumentHead';

const WHATSAPP_BASE = 'https://wa.me/919972577828?text=';

const POSTS = [
  {
    slug: '/blog-cbse-vs-icse-which-is-better.html',
    cat: 'Boards',
    title: 'CBSE vs ICSE: Which Is Better for My Child?',
    excerpt: 'Syllabus, English, Math and Science, exams, entrance tests and changing schools compared side by side, with a simple way to decide.',
    date: '18 Dec 2026',
    read: '8 min read',
  },
  {
    slug: '/blog-nios-vs-igcse-homeschool-india.html',
    cat: 'Homeschooling',
    title: 'NIOS vs IGCSE for Homeschooled Students in India: A Parent’s Guide',
    excerpt: 'NIOS or IGCSE for a child who learns at home? Recognition, exams, flexibility and cost compared side by side, with the one catch private IGCSE candidates should know.',
    date: '2 Dec 2026',
    read: '8 min read',
  },
  {
    slug: '/blog-questions-after-school.html',
    cat: 'Parent Guide',
    title: 'Stop Asking “How Was School?” 7 Questions That Get Children Talking',
    excerpt: 'Seven small, specific questions that get more than “fine”, why each one works, and what the answers quietly tell you.',
    date: '11 Nov 2026',
    read: '5 min read',
  },
  {
    slug: '/blog-learning-gap-signs.html',
    cat: 'Parent Guide',
    title: '7 Signs Your Child Is Quietly Falling Behind — and What to Do',
    excerpt: 'Seven everyday signs of a learning gap, a 10-minute check you can do at home, and what actually helps in the weeks before the exams.',
    date: '10 Nov 2026',
    read: '6 min read',
  },
  {
    slug: '/blog-english-grammar-basics.html',
    cat: 'English',
    title: 'English Grammar Basics for Kids: Parts of Speech & Present Tense',
    excerpt: 'A free, easy reference for two grammar topics every child struggles with early on — with simple examples and the mistakes to watch for.',
    date: '12 Sep 2026',
    read: '7 min read',
  },
  {
    slug: '/blog-exam-stress-confidence.html',
    cat: 'Confidence & Wellbeing',
    title: 'How to Help Your Child Build Real Confidence, Not Just Chase Marks',
    excerpt: 'Why chasing marks alone tends to backfire, and the everyday habits that build genuine confidence — so grades follow naturally instead.',
    date: '12 Sep 2026',
    read: '6 min read',
  },
  {
    slug: '/blog-science-learning-tips.html',
    cat: 'Science',
    title: 'How to Help Your Child Understand Science — Not Just Memorise It',
    excerpt: 'Why Science homework often turns into rote memorising, and five practical ways to build real understanding at home instead.',
    date: '20 Aug 2026',
    read: '5 min read',
  },
  {
    slug: '/blog-kannada-reading-tips.html',
    cat: 'Kannada',
    title: '5 Simple Ways to Help Your Child Read Kannada Confidently at Home',
    excerpt: 'Small, everyday habits that build real reading confidence — no extra classes required, just 10 minutes a day done right.',
    date: '19 Aug 2026',
    read: '5 min read',
  },
  {
    slug: '/blog-cbse-icse-state-board-kannada-hindi.html',
    cat: 'Boards & Syllabus',
    title: 'CBSE, ICSE and State Board: Meaning in Kannada, Explained for Parents',
    excerpt: "What CBSE, ICSE and State Board stand for, their meaning in Kannada, and how each board handles Kannada and Hindi.",
    date: '19 Aug 2026',
    read: '7 min read',
  },
  {
    slug: '/blog-choosing-online-math-tutor.html',
    cat: 'Math',
    title: 'How to Choose the Right Online Math Tutor for Your Child',
    excerpt: 'Not all tutoring is the same. A short checklist to help you spot a tutor who will actually move the needle.',
    date: '19 Aug 2026',
    read: '5 min read',
  },
];

export default function BlogIndexPage() {
  useDocumentHead({
    title: 'Viha Kids Blog | Guides for Parents, Classes 1–10',
    description: 'Tips and guides for parents on helping children with English, Hindi, Math, Science and Kannada: reading confidence, board differences and choosing a tutor.',
  });

  return (
    <main id="top">
      <div className="wrap">
        <div className="page-head">
          <span className="eyebrow">Viha Kids Blog</span>
          <h1>Tips for English, Hindi, Math, Science &amp; Kannada learning</h1>
          <p className="lead">Practical guides for parents across India — helping your child build reading confidence, understand board differences, and get the most out of tuition support.</p>
        </div>

        <div className="blog-grid">
          {POSTS.map((post) => (
            <Link key={post.slug} className="blog-card" to={post.slug}>
              <span className="cat">{post.cat}</span>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <span className="meta"><span>{post.date}</span> · <span>{post.read}</span> · <span className="read-more">Read more &rarr;</span></span>
            </Link>
          ))}
        </div>

        <div className="cta-band">
          <h2>Want help choosing the right starting point?</h2>
          <p>Message us with your child's grade, school, and the subject you'd like help with, and we'll suggest what fits best.</p>
          <a
            className="btn btn-primary"
            href={`${WHATSAPP_BASE}${encodeURIComponent("Hi, I'd like to know more about English, Hindi, Math, Science and Kannada tuitions")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message on WhatsApp (opens in a new tab)"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
