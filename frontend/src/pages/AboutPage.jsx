const teamMembers = [
  { name: 'Ava Richardson', role: 'CEO & Founder' },
  { name: 'Liam Chen', role: 'Head of Strategy' },
  { name: 'Noah Patel', role: 'Director of Delivery' }
];

function AboutPage() {
  return (
    <section>
      <h1>About Us</h1>
      <div className="grid two-col">
        <article className="card">
          <h2>Our Mission</h2>
          <p>
            To help organizations unlock their highest potential by aligning people, process, and
            technology around clear business outcomes.
          </p>
        </article>
        <article className="card">
          <h2>Our Story</h2>
          <p>
            Founded in 2014, PrimeEdge began as a boutique advisory firm and evolved into a trusted
            partner for transformative initiatives worldwide.
          </p>
        </article>
      </div>

      <h2>Leadership Team</h2>
      <div className="grid three-col">
        {teamMembers.map((member) => (
          <article className="card" key={member.name}>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AboutPage;
