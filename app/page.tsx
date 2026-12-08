import { skills, services, projects, experience, testimonials } from "@/components/sections";

export default function Home() {
  return (
    <>
      <header><div className="wrap"><nav>
        <a className="logo" href="#">Jobel<span>Henry</span></a>
        <div className="links">
          <a href="#about">About</a><a href="#services">Services</a><a href="#projects">Projects</a>
          <a href="#experience">Experience</a><a href="#testimonials">Reviews</a><a href="#contact">Contact</a>
        </div>
      </nav></div></header>

      <main>
        <section className="hero"><div className="wrap">
          <span className="badge">Available for new projects worldwide</span>
          <h1>I build <span className="grad">SaaS MVPs, web apps & websites</span> for startups and businesses.</h1>
          <p className="sub">I am Jobel Henry, a full stack developer with 7+ years of experience in React, Next.js, Node.js and WordPress. I help founders launch products fast — and businesses turn visitors into customers.</p>
          <div className="btns">
            <a className="btn" href="#contact">Start a project</a>
            <a className="btn ghost" href="#projects">See my work</a>
          </div>
          <div className="stats">
            <div className="stat"><b>7+</b><span>Years experience</span></div>
            <div className="stat"><b>50+</b><span>Projects delivered</span></div>
            <div className="stat"><b>4</b><span>Countries served</span></div>
          </div>
        </div></section>

        <section id="about"><div className="wrap">
          <h2>About me</h2>
          <p className="sub">Full stack developer and IT officer based in Dhaka, Bangladesh. Co-founder of Moonu Tech Solution and IT Officer at HET Design &amp; Construction. I have delivered web applications, e-commerce platforms and corporate websites for clients in Bangladesh, Canada, the Netherlands, France and the USA — and led development teams along the way.</p>
          <div className="tags">{skills.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
        </div></section>

        <section id="services"><div className="wrap">
          <h2>Services</h2>
          <p className="sub">From idea to launch — design, development, payments and deployment handled end to end.</p>
          <div className="grid">{services.map((s) => (
            <div className="card" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}</div>
        </div></section>

        <section id="projects"><div className="wrap">
          <h2>Selected projects</h2>
          <p className="sub">Real products, live on the internet.</p>
          <div className="grid">{projects.map((p) => (
            <div className="card proj" key={p.name}>
              <h3>{p.name}</h3><p>{p.text}</p>
              <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              <p style={{ marginTop: 14 }}><a href={p.url} target="_blank" rel="noreferrer">Visit site →</a></p>
            </div>
          ))}</div>
        </div></section>

        <section id="experience"><div className="wrap">
          <h2>Experience</h2>
          <div className="exp">{experience.map((j) => (
            <div className="job" key={j.role + j.company}>
              <h3>{j.role} — {j.company}</h3>
              <div className="meta">{j.period} · {j.place}</div>
              <p>{j.text}</p>
            </div>
          ))}</div>
          <p className="sub">Education: BSc in Computer Science &amp; Engineering, Daffodil International University (2018–2023).</p>
        </div></section>

        <section id="testimonials"><div className="wrap">
          <h2>What clients say</h2>
          <div className="grid">{testimonials.map((r) => (
            <div className="card" key={r.name}><p>“{r.text}”</p><h3 style={{ marginTop: 14 }}>{r.name}</h3><div className="meta">{r.role}</div></div>
          ))}</div>
        </div></section>

        <section id="contact"><div className="wrap">
          <h2>Let&apos;s build something</h2>
          <p className="sub">Have a startup idea or a business that needs a website? Message me — I reply fast.</p>
          <div className="btns">
            <a className="btn" href="mailto:jhobelsaha@gmail.com">jhobelsaha@gmail.com</a>
            <a className="btn ghost" href="https://www.fiverr.com/henryjobel" target="_blank" rel="noreferrer">Fiverr</a>
            <a className="btn ghost" href="https://www.facebook.com/jobelhenryy/" target="_blank" rel="noreferrer">Facebook</a>
            <a className="btn ghost" href="https://www.moonutechsolution.com" target="_blank" rel="noreferrer">Moonu Tech Solution</a>
            <a className="btn ghost" href="https://www.linkedin.com/in/henryjoy" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn ghost" href="https://github.com/henryjobel" target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href="https://cal.com/henryjobel/30min" target="_blank" rel="noreferrer">Book a call</a>
          </div>
        </div></section>
      </main>

      <footer><div className="wrap">© {new Date().getFullYear()} Jobel Henry · Dhaka, Bangladesh · jobelhenry.com</div></footer>
    </>
  );
}
