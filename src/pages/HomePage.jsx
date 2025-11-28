const HomePage = () => (
  <section>
    <div className="page-heading">
      <p className="muted">Welcome</p>
      <h1>Full-Stack Portfolio & Blog</h1>
      <p>
        Showcasing professional projects and long-form writing, powered by a secure Node.js API and a modern
        React single-page experience.
      </p>
    </div>
    <div className="two-column">
      <div className="stat-card">
        <h3>Production Ready</h3>
        <p className="muted">Node.js, Express, MongoDB Atlas</p>
      </div>
      <div className="stat-card">
        <h3>Auth + CRUD</h3>
        <p className="muted">JWT security with admin dashboard controls</p>
      </div>
    </div>
  </section>
);

export default HomePage;
