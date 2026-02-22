const testimonials = [
  {
    quote:
      'PrimeEdge helped us cut operational overhead by 28% in under six months. Their team felt like an extension of our own.',
    name: 'Sophia Bennett',
    company: 'COO, Northstar Health'
  },
  {
    quote:
      'Their strategic roadmap gave us the confidence to scale into two new markets while improving customer retention.',
    name: 'Daniel Gomez',
    company: 'VP Growth, Horizon Retail'
  },
  {
    quote:
      'A practical, execution-focused partner. We saw immediate traction and long-term capability uplift.',
    name: 'Maya Wilson',
    company: 'CEO, Atlas Financial'
  }
];

function TestimonialsPage() {
  return (
    <section>
      <h1>Client Testimonials</h1>
      <div className="grid one-col">
        {testimonials.map((testimonial) => (
          <blockquote className="card testimonial" key={testimonial.name}>
            <p>“{testimonial.quote}”</p>
            <footer>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.company}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export default TestimonialsPage;
