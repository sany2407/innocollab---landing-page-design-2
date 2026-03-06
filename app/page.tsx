import Image from 'next/image';
import {
  Rocket,
  Menu,
  Zap,
  AppWindow,
  Smartphone,
  Settings,
  Cloud,
  Search,
  Palette,
  Code,
  Star,
  Mail,
  Phone,
  MapPin,
  Globe,
  Share2,
  Network
} from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Rocket className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Innocollab</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#services">Services</a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#process">Process</a>
              <a className="text-sm font-medium hover:text-primary transition-colors" href="#testimonials">Testimonials</a>
              <a className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25" href="#contact">
                Start Your Project
              </a>
            </nav>
            <button className="md:hidden text-slate-900 dark:text-white">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-40 bg-white dark:bg-background-dark">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0d59f2 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest w-fit">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Next-Gen Engineering
                </div>
                <h1 className="text-6xl lg:text-8xl font-black leading-[1.1] tracking-tighter text-slate-900 dark:text-white">
                  <span className="text-primary block mb-2">Innocollab.</span>
                  Partner in Tech Excellence.
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed font-medium border-l-4 border-primary/20 pl-6">
                  We engineer high-speed, secure, and scalable software solutions that propel your business into the future of technical excellence.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-5">
                <button className="px-10 py-5 bg-primary text-white font-black rounded-xl hover:bg-primary/90 transition-all text-lg shadow-2xl shadow-primary/40 hover:-translate-y-1">
                  Start Your Project
                </button>
                <button className="px-10 py-5 border-2 border-slate-200 dark:border-slate-800 font-black rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-lg hover:-translate-y-1">
                  View Our Work
                </button>
              </div>
              <div className="flex items-center gap-6 mt-4">
                <div className="flex -space-x-3">
                  <Image width={48} height={48} className="w-12 h-12 rounded-full border-4 border-white dark:border-background-dark object-cover" alt="User portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAc8ThTmQtFrWVK9x9iLCWD7fa-fwYv4zH-63mVnQZrvxxVm83F8Hd4Ol1dBZehP7BQd9XZgCXd8xtXSax_wgC8lbIdT9eZ6qowKlIJTHbRkw1na6JWKxrgAEMk2WyOLjIhTmmprR7nCdc8C2g_xOXOTl2wNKlxTuUve7yjOonX9-4iehhkSbYU_ClOMVP8tGfdG_CX6jZ3EUcV5O3Ng2sC1XtblIjvhNYzTYW22LShO7-XTfzPbJBhUf9lA5TZ_-ZLz8WiiVpXBvc" />
                  <Image width={48} height={48} className="w-12 h-12 rounded-full border-4 border-white dark:border-background-dark object-cover" alt="User portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh3Hzj-Ya78NmYpvmOLtDF4zXDlQPU2L_aSXUOw3bNeZQfRb7VHY0xYiJ5jNE9PBzk0yJvPAX41HIpS6jxANxfxU_YzCCGZ0SHj35yEDlRANKwZlupg6HxRzrBRAmZM5-dq7Nwp4Jr_-Gt0hIVjcucfnK2PLAnbd0povL6OTRkLyZacpsVFbYkuBOi7YFko6OOgjzXzUYailrShBOMPzoJaNg-91v8riKXuw_Py-ddg87_kvWYr7hAtUc0C-zDwgPGIqJ38TxtbDk" />
                  <div className="w-12 h-12 rounded-full border-4 border-white dark:border-background-dark bg-primary flex items-center justify-center text-white text-xs font-bold z-10 relative">+50</div>
                </div>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wide">Trusted by 500+ companies</p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-primary/20 rounded-full blur-[120px] opacity-60"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(13,89,242,0.3)] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 transform rotate-2 hover:rotate-0 transition-all duration-700">
                <Image width={800} height={600} alt="Technical Dashboard" className="w-full h-auto rounded-2xl shadow-inner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvYLumoPC1304yv7HghGgiZ_eK5zlPCGEbWeMV9g1flVhAOd0eR_gFmvuWLuMW_f16XY1x9-cD4S5WtCIbqJ_1G6f-AB2-I_hER_xwwuauQe_5kVfp-Z0WOdoz0N760PkoE1UR4_TcTQev1nWDr9lWsZmdkUj8-WjLw-nQCveb4QMzYOTVikemkQV7vpJoCHQcU-qrjAlQHAbPQg9NbVIOh1LUFIhxi6QiBU2DZ2bsRib0KvJDEL3iBq_hCJf9JGblVEwPPdTmHFE" />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 animate-bounce">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-500">
                    <Zap className="font-bold w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase">Performance</p>
                    <p className="text-xl font-black text-slate-900 dark:text-white">99.9% Uptime</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white dark:bg-background-dark/50" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Our Expertise</h2>
            <h3 className="text-4xl font-black text-slate-900 dark:text-white mb-6">World-Class Engineering Services</h3>
            <p className="text-slate-600 dark:text-slate-400 text-lg">We leverage the latest technologies to build software that scales with your ambition.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <div className="p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-background-light/30 dark:bg-slate-900/50 hover:border-primary/50 transition-all group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <AppWindow className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3">Web Apps</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Responsive, high-performance web applications built with modern frameworks like React and Next.js.</p>
            </div>
            {/* Service 2 */}
            <div className="p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-background-light/30 dark:bg-slate-900/50 hover:border-primary/50 transition-all group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <Smartphone className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3">Mobile Apps</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Native and cross-platform mobile experiences that provide seamless performance across all devices.</p>
            </div>
            {/* Service 3 */}
            <div className="p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-background-light/30 dark:bg-slate-900/50 hover:border-primary/50 transition-all group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <Settings className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3">Enterprise Software</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Complex, secure systems designed to streamline corporate workflows and manage big data effortlessly.</p>
            </div>
            {/* Service 4 */}
            <div className="p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-background-light/30 dark:bg-slate-900/50 hover:border-primary/50 transition-all group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <Cloud className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-3">Cloud Infrastructure</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Scalable cloud solutions and DevOps automation to ensure 99.9% uptime and optimal performance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24" id="process">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Workflow</h2>
              <h3 className="text-4xl font-black text-slate-900 dark:text-white">Our Process</h3>
              <p className="text-slate-600 dark:text-slate-400 text-lg mt-4">From concept to completion, we follow a proven process to deliver exceptional results.</p>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-px bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="bg-background-light dark:bg-background-dark p-10 flex flex-col gap-6">
              <div className="text-primary font-black text-5xl opacity-20">01</div>
              <div>
                <Search className="text-primary w-10 h-10 mb-4" />
                <h4 className="text-xl font-bold mb-2">Discovery</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Deep dive into your requirements, target audience, and business goals.</p>
              </div>
            </div>
            <div className="bg-background-light dark:bg-background-dark p-10 flex flex-col gap-6">
              <div className="text-primary font-black text-5xl opacity-20">02</div>
              <div>
                <Palette className="text-primary w-10 h-10 mb-4" />
                <h4 className="text-xl font-bold mb-2">Design</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Crafting intuitive user interfaces and robust technical architecture.</p>
              </div>
            </div>
            <div className="bg-background-light dark:bg-background-dark p-10 flex flex-col gap-6">
              <div className="text-primary font-black text-5xl opacity-20">03</div>
              <div>
                <Code className="text-primary w-10 h-10 mb-4" />
                <h4 className="text-xl font-bold mb-2">Development</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Agile engineering sprints with continuous integration and testing.</p>
              </div>
            </div>
            <div className="bg-background-light dark:bg-background-dark p-10 flex flex-col gap-6">
              <div className="text-primary font-black text-5xl opacity-20">04</div>
              <div>
                <Rocket className="text-primary w-10 h-10 mb-4" />
                <h4 className="text-xl font-bold mb-2">Deployment</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Rigorous QA followed by a smooth production launch and support.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary/5" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white">Trusted by Industry Leaders</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex gap-1 text-yellow-500 mb-4">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-600 dark:text-slate-400 italic mb-6">&quot;Innocollab transformed our legacy system into a high-speed cloud platform in record time. Their technical expertise is unmatched.&quot;</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                  <Image width={48} height={48} className="w-full h-full object-cover" alt="Portrait of a smiling male executive" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAc8ThTmQtFrWVK9x9iLCWD7fa-fwYv4zH-63mVnQZrvxxVm83F8Hd4Ol1dBZehP7BQd9XZgCXd8xtXSax_wgC8lbIdT9eZ6qowKlIJTHbRkw1na6JWKxrgAEMk2WyOLjIhTmmprR7nCdc8C2g_xOXOTl2wNKlxTuUve7yjOonX9-4iehhkSbYU_ClOMVP8tGfdG_CX6jZ3EUcV5O3Ng2sC1XtblIjvhNYzTYW22LShO7-XTfzPbJBhUf9lA5TZ_-ZLz8WiiVpXBvc" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">Sarah Jenkins</p>
                  <p className="text-xs text-slate-500">CTO, TechFlow Systems</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex gap-1 text-yellow-500 mb-4">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-600 dark:text-slate-400 italic mb-6">&quot;The development process was transparent and efficient. We launched our mobile app 2 months ahead of schedule.&quot;</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                  <Image width={48} height={48} className="w-full h-full object-cover" alt="Portrait of a professional female project manager" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh3Hzj-Ya78NmYpvmOLtDF4zXDlQPU2L_aSXUOw3bNeZQfRb7VHY0xYiJ5jNE9PBzk0yJvPAX41HIpS6jxANxfxU_YzCCGZ0SHj35yEDlRANKwZlupg6HxRzrBRAmZM5-dq7Nwp4Jr_-Gt0hIVjcucfnK2PLAnbd0povL6OTRkLyZacpsVFbYkuBOi7YFko6OOgjzXzUYailrShBOMPzoJaNg-91v8riKXuw_Py-ddg87_kvWYr7hAtUc0C-zDwgPGIqJ38TxtbDk" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">Michael Chen</p>
                  <p className="text-xs text-slate-500">Product Manager, Innovate HQ</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex gap-1 text-yellow-500 mb-4">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-600 dark:text-slate-400 italic mb-6">&quot;Their focus on security and scalability gave us the confidence to expand our operations globally without technical debt.&quot;</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                  <Image width={48} height={48} className="w-full h-full object-cover" alt="Portrait of a male CEO in a suit" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA204gav6FYwgwDwQp7hp4l-g54VJP9df1Lzo5sU-D2i8O5IBiRZVL5tfZPElpBWKdtqHDCsRKqiJbtljbo2C_eh1wU4_8YG6ObwGcFnIbgF8ilSk5tYw5JrA3PDgg6AqVcdJCvrtcCZs7Xr1v9SDflwm4rPjE5VTCqurjEkIglG-mo6-aFbaGVKijN7dfmeWQKws6IISRhHSmGAQN1Ftt2lNaaS-HWdFwJAsfTa_ce4RfqfYEGH6TqgPlvGB5vsy2ChY3CG8GK0vE" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">Jessica Rodriguez</p>
                  <p className="text-xs text-slate-500">Founder, ScaleBox</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer className="pt-24 pb-12 bg-background-light dark:bg-background-dark" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <div>
              <h3 className="text-4xl font-black text-slate-900 dark:text-white mb-6">Ready to build something amazing?</h3>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">Contact us today for a free technical consultation and project roadmap.</p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-medium">hello@innocollab.io</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="font-medium">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="font-medium">Silicon Valley, CA</span>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
              <form action="#" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold">Full Name</label>
                    <input className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary p-3" placeholder="John Doe" type="text" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold">Email Address</label>
                    <input className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary p-3" placeholder="john@company.com" type="email" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold">Project Details</label>
                  <textarea className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary p-3" placeholder="Tell us about your project..." rows={4}></textarea>
                </div>
                <button className="w-full py-4 bg-primary text-white font-black rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                  Send Message
                </button>
              </form>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Rocket className="text-white w-4 h-4" />
              </div>
              <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white uppercase">Innocollab</span>
            </div>
            <p className="text-slate-500 text-sm">© 2024 Innocollab Software Services. All rights reserved.</p>
            <div className="flex gap-6">
              <a className="text-slate-400 hover:text-primary transition-colors" href="#"><Globe className="w-5 h-5" /></a>
              <a className="text-slate-400 hover:text-primary transition-colors" href="#"><Share2 className="w-5 h-5" /></a>
              <a className="text-slate-400 hover:text-primary transition-colors" href="#"><Network className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
