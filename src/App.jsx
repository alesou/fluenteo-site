import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Mail, Phone, Github, Globe, Building2, GraduationCap, Layers, ReceiptText } from "lucide-react";

export default function App() {
  const CONTACT_EMAIL = "fluenteoapp@gmail.com"; // Your actual email
  const [sent, setSent] = useState(false);

  const features = [
    { icon: <Building2 className="w-6 h-6" aria-hidden="true" />, appName: "Flynt Insights", title: "School Management System", text: "Streamline enrollments, attendance, scheduling, and finance—built by educators for educators.", tag: "Management" },
    { icon: <Layers className="w-6 h-6" aria-hidden="true" />, appName: "Fluenteo", title: "E-learning App", text: "Deliver interactive lessons, audio prompts, and self-grading tasks across devices.", tag: "E-learning" },
    { icon: <ReceiptText className="w-6 h-6" aria-hidden="true" />, appName: "Teblo.app", title: "Simple Invoicing", text: "Fast invoicing for freelancers and trainers, with taxes and exports simplified.", tag: "Billing" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = encodeURIComponent(data.get("name") || "");
    const email = encodeURIComponent(data.get("email") || "");
    const message = encodeURIComponent(data.get("message") || "");
    const subject = encodeURIComponent(`Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <style>{`
        .font-poppins { font-family: 'Poppins', system-ui, -apple-system, Segoe UI, Roboto, 'Helvetica Neue', Arial, 'Noto Sans', 'Apple Color Emoji','Segoe UI Emoji','Segoe UI Symbol','Noto Color Emoji', sans-serif; }
        .accent-text { color: var(--accent); }
        .accent-ring { --tw-ring-color: var(--accent); }
        .accent-gradient { background-image: linear-gradient(135deg, var(--accent), #00c2a7); }
      `}</style>

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200/60">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex flex-col leading-none" aria-label="Fluenteo home">
            <span className="font-poppins font-extrabold text-xl tracking-tight">Fluenteo</span>
            <span className="font-poppins text-[10px] text-slate-500 -mt-1">Software</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a className="hover:text-slate-900/80" href="#solutions">Solutions</a>
            <a className="hover:text-slate-900/80" href="#about">About</a>
            <a className="hover:text-slate-900/80" href="#work">Work</a>
            <a className="hover:text-slate-900/80" href="#contact">Contact</a>
          </nav>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white accent-gradient shadow hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 accent-ring">
            Let's talk <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-10" style={{background:"radial-gradient(800px 400px at 20% 10%, #00ad92 0%, transparent 60%), radial-gradient(600px 300px at 80% 10%, #00c2a7 0%, transparent 60%)"}}/>
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <p className="inline-flex items-center gap-2 text-xs font-medium rounded-full bg-slate-100 px-3 py-1">
              <CheckCircle className="w-4 h-4 accent-text" /> 8+ years in learning tech
            </p>
            <h1 className="mt-4 font-poppins text-4xl md:text-6xl font-extrabold leading-tight">
              Software designed for <span className="accent-text">learning</span> that actually gets used
            </h1>
            <p className="mt-4 max-w-2xl text-base md:text-lg text-slate-600">
              We're a team of teachers and developers building tools schools and training teams love: management, e-learning, and invoicing—simple, reliable, and fast.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#solutions" className="rounded-full px-5 py-3 text-sm font-semibold text-white accent-gradient shadow hover:opacity-90">Explore solutions</a>
              <a href="#contact" className="rounded-full px-5 py-3 text-sm font-semibold border border-slate-300 hover:bg-slate-50">Get in touch</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WORDMARK BAR */}
      <section aria-label="Fluenteo wordmark" className="py-4 border-y border-slate-100">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center gap-4">
            <div className="flex flex-col leading-none">
              <span className="font-poppins font-extrabold tracking-tight text-2xl md:text-3xl accent-text">Fluenteo</span>
              <span className="font-poppins text-xs text-slate-500 -mt-1">Software</span>
            </div>
            <span className="text-slate-400 text-base md:text-lg">/ design & development for education</span>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <motion.h2 initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}} className="font-poppins text-3xl md:text-4xl font-extrabold">What we build</motion.h2>
          <p className="mt-2 text-slate-600 max-w-2xl">Three focused products that cover everyday needs in schools and training organizations.</p>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.article key={f.title} initial={{opacity:0, y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4, delay:i*0.05}} className="rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow bg-white">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-slate-100 accent-text" aria-hidden>{f.icon}</div>
                  <span className="text-xs rounded-full px-2 py-1 bg-slate-100">{f.tag}</span>
                </div>
                <p className="mt-4 text-sm font-medium accent-text">{f.appName}</p>
                <h3 className="mt-1 font-semibold text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.text}</p>
                <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-medium accent-text hover:underline">
                  Request a demo <ArrowRight className="w-4 h-4" />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 md:py-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10">
          <motion.div initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
            <h2 className="font-poppins text-3xl md:text-4xl font-extrabold">Built by teachers & developers</h2>
            <p className="mt-3 text-slate-700">We combine classroom experience with solid engineering. That means fewer clicks, faster workflows, and features that match real teaching.</p>
            <ul className="mt-6 space-y-3 text-slate-700">
              <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 accent-text mt-0.5"/> 8+ years delivering learning technology in schools and training centers.</li>
              <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 accent-text mt-0.5"/> Accessible, responsive, and privacy-minded from day one.</li>
              <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 accent-text mt-0.5"/> Scalable architecture, clean UI, and smooth onboarding.</li>
            </ul>
          </motion.div>

          <motion.div initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.6}} className="rounded-2xl border border-slate-200 p-6 bg-white">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-slate-50">
                <GraduationCap className="w-6 h-6 mb-2 accent-text" />
                <p className="font-semibold">Pedagogy-first</p>
                <p className="text-slate-600">Designed from real classroom workflows.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50">
                <Globe className="w-6 h-6 mb-2 accent-text" />
                <p className="font-semibold">Fully responsive</p>
                <p className="text-slate-600">Great on phone, tablet, and desktop.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50">
                <Github className="w-6 h-6 mb-2 accent-text" />
                <p className="font-semibold">Modern stack</p>
                <p className="text-slate-600">API-driven, secure, and maintainable.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50">
                <CheckCircle className="w-6 h-6 mb-2 accent-text" />
                <p className="font-semibold">Proven delivery</p>
                <p className="text-slate-600">Shipped and supported in production.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-poppins text-3xl md:text-4xl font-extrabold">Recent work</h2>
          <p className="mt-2 text-slate-600">A glimpse at what we've shipped.</p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { title: "Flynt Insights", desc: "All-in-one management for enrollments and timetables.", tag: "Web app", image: "/work-school-os.png" },
              { title: "Fluenteo", desc: "Light e-learning with interactive tasks.", tag: "Mobile-first", image: "/work-fluenteo-learn.png" },
              { title: "Teblo Invocing", desc: "Issue invoices in seconds.", tag: "Finance", image: "/work-teblo-invoicing.png" },
            ].map((c, idx) => (
              <motion.figure key={c.title} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4, delay:idx*0.05}} className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                <img src={c.image} alt={`${c.title} screenshot`} className="h-40 w-full object-cover" />
                <figcaption className="p-5">
                  <span className="text-xs rounded-full px-2 py-1 bg-slate-100">{c.tag}</span>
                  <h3 className="mt-2 font-semibold">{c.title}</h3>
                  <p className="text-sm text-slate-600">{c.desc}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 md:py-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <h2 className="font-poppins text-3xl md:text-4xl font-extrabold">Let's build something great</h2>
            <p className="mt-2 text-slate-700">Tell us briefly about your team and what you want to improve. We'll reply in 1–2 business days.</p>
            <div className="mt-6 space-y-2 text-sm">
              <p className="flex items-center gap-2"><Mail className="w-4 h-4 accent-text" /> <a className="hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            </div>
          </div>

          <div className="md:col-span-3">
            <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="text-sm font-medium">Name</label>
                  <input id="name" name="name" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 accent-ring"/>
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <input id="email" name="email" type="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 accent-ring"/>
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea id="message" name="message" rows={5} required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 accent-ring"/>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <button type="submit" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white accent-gradient shadow hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 accent-ring">
                  Send message <ArrowRight className="w-4 h-4" />
                </button>
                {sent && <span className="text-sm text-green-700">Thanks! Your email client should open now.</span>}
              </div>
              <p className="mt-3 text-xs text-slate-500">By submitting, you agree to our basic processing of your data to respond to your inquiry.</p>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-slate-200 text-sm">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-start md:items-center">
            <span className="font-poppins font-extrabold">Fluenteo</span>
            <span className="font-poppins text-[10px] text-slate-500 -mt-1">Software</span>
            <span className="text-slate-500">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-4 text-slate-600">
            <a href="#about" className="hover:underline">About</a>
            <a href="#work" className="hover:underline">Work</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 mt-6 text-center">
          <p className="text-xs text-slate-500">Fluenteo Software is a registered trademark of Souren Holdings, Ltd.</p>
        </div>
      </footer>
    </div>
  );
}
