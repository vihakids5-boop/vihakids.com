import { Link } from 'react-router-dom';

// Shown near the top of every free worksheet page, for the parent who
// searched for a worksheet because their child is stuck on the topic.
// The bottom-of-page CTA is easy to miss once the sheet has been printed.
// `source` is recorded with the registration (utm_source), so demo
// bookings that start on a worksheet can be counted in the admin page.
export default function WorksheetParentCallout({ subject, topic, tuitionTo, source }) {
  const slug = String(source || subject || 'page').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <aside className="ws-parent-callout no-print" aria-label="For parents">
      <div className="ws-parent-text">
        <p className="ws-parent-title">Parents: is your child finding {topic} hard?</p>
        <p>
          A worksheet shows where the gap is. A patient tutor closes it. Try one free 30-minute
          1-on-1 {subject} class on your child&rsquo;s own school textbook. No payment, no commitment.
        </p>
      </div>
      <div className="ws-parent-actions">
        <Link className="btn btn-primary" to={`/register?utm_source=worksheet-${slug}`}>Book a free demo class</Link>
        {tuitionTo && <Link className="ws-parent-link" to={tuitionTo}>How {subject} tuition works</Link>}
      </div>
    </aside>
  );
}
