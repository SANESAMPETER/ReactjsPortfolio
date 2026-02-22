const services = [
  {
    title: 'Strategic Consulting',
    description: 'Market planning, growth strategy, and organizational alignment.'
  },
  {
    title: 'Digital Transformation',
    description: 'Modernization of systems, workflows, and customer experiences.'
  },
  {
    title: 'Operations Optimization',
    description: 'Process redesign and KPI-driven efficiency improvements.'
  },
  {
    title: 'Managed Services',
    description: 'Ongoing support for operations, analytics, and delivery teams.'
  }
];

function ServicesPage() {
  return (
    <section>
      <h1>Services & Offerings</h1>
      <p>
        We deliver tailored, end-to-end solutions designed to solve immediate challenges and build
        long-term resilience.
      </p>
      <div className="grid two-col">
        {services.map((service) => (
          <article className="card" key={service.title}>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ServicesPage;
