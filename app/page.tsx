export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-zinc-700">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold tracking-tighter">GHOST.DESIGN</div>
        <div className="space-x-8 text-sm font-medium text-zinc-400 hidden md:block">
          <a href="#work" className="hover:text-white transition">Work</a>
          <a href="#process" className="hover:text-white transition">How it Works</a>
          <a href="#contact" className="px-5 py-2 border border-zinc-700 rounded-full hover:bg-white hover:text-black transition">Get Started</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="px-8 py-20 md:py-32 max-w-5xl mx-auto text-center">
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-tight">
          Premium design, <br className="hidden md:block" />
          <span className="text-zinc-500">on demand.</span>
        </h1>
        <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
          Scale your brand with a monthly subscription. High-end design, rapid turnaround, and no hidden fees.
        </p>
        <div className="flex gap-4 justify-center">
          <a href="#contact" className="bg-white text-black px-8 py-4 font-bold rounded-full hover:bg-zinc-200 transition">View Plans</a>
        </div>
      </header>

      {/* Gallery Section */}
      <section id="work" className="px-8 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Selected Work</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "https://images.unsplash.com/photo-1626785774573-4b799315347d?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1634973357973-123c71383796?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1629904920275-555620165780?auto=format&fit=crop&q=80&w=800"
          ].map((src, i) => (
            <div key={i} className="aspect-[4/3] bg-zinc-900 rounded-2xl overflow-hidden group">
              <img src={src} alt="Project" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="bg-zinc-900 py-24 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {[
            { title: "Request", desc: "Add as many requests as you want to your queue. We tackle them one by one." },
            { title: "Design", desc: "Receive high-quality design files back in 48 hours on average." },
            { title: "Refine", desc: "We iterate until you are 100% happy with the outcome." }
          ].map((item, i) => (
            <div key={i}>
              <div className="text-zinc-600 font-bold mb-4 text-xl">0{i + 1}</div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-20 px-8 text-center">
        <h2 className="text-4xl font-bold mb-8">Ready to start?</h2>
        <p className="text-zinc-400 mb-8">Send us a request to get your brand moving.</p>
        <div className="inline-block bg-zinc-900 p-8 rounded-2xl border border-zinc-800">
          <p className="text-lg mb-4">hello@ghostdesigns.com</p>
          <p className="text-sm text-zinc-500">© 2024 Ghost Designs. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}