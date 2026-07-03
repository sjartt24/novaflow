import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AnimatedNumber } from "@/components/animated-number";
import { Chatbot } from "@/components/chatbot";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowRight, CheckCircle2, Zap, Clock, TrendingUp, 
  Shield, Moon, Sun, Menu, X, ChevronRight, PlayCircle
} from "lucide-react";
import { useTheme } from "next-themes";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } }
} satisfies import("framer-motion").Variants;

const STAGGER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
} satisfies import("framer-motion").Variants;

export default function Landing() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState<"idle" | "loading" | "success">("idle");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus("loading");
    setTimeout(() => {
      setContactStatus("success");
      toast({
        title: "Message received",
        description: "We'll get back to you within 24 hours.",
      });
      setTimeout(() => setContactStatus("idle"), 3000);
    }, 1000);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus("loading");
    setTimeout(() => {
      setNewsletterStatus("success");
      toast({
        title: "Subscribed!",
        description: "Welcome to the NovaFlow newsletter.",
      });
      setTimeout(() => setNewsletterStatus("idle"), 3000);
    }, 1000);
  };

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="NovaFlow Logo" className="w-8 h-8 rounded-md" />
            <span className="font-bold text-xl tracking-tight">NovaFlow</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo("features")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</button>
            <button onClick={() => scrollTo("stats")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Impact</button>
            <button onClick={() => scrollTo("pricing")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</button>
            <button onClick={() => scrollTo("faq")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">FAQ</button>
            
            <div className="flex items-center gap-4 ml-4">
              <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="rounded-full">
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span className="sr-only">Toggle theme</span>
              </Button>
              <Button onClick={() => scrollTo("contact")} className="rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground">
                Get Started
              </Button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 inset-x-0 bg-background border-b border-border p-6 flex flex-col gap-4 shadow-xl">
            <button onClick={() => scrollTo("features")} className="text-left text-lg font-medium py-2">Features</button>
            <button onClick={() => scrollTo("stats")} className="text-left text-lg font-medium py-2">Impact</button>
            <button onClick={() => scrollTo("pricing")} className="text-left text-lg font-medium py-2">Pricing</button>
            <button onClick={() => scrollTo("faq")} className="text-left text-lg font-medium py-2">FAQ</button>
            <Button onClick={() => scrollTo("contact")} className="w-full mt-4">Get Started</Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90 z-10" />
          <img src="/hero.png" alt="Abstract Data Flow" className="w-full h-full object-cover opacity-30 dark:opacity-40" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial="hidden" animate="visible" variants={STAGGER}>
              <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
                <Zap className="w-4 h-4" />
                <span>NovaFlow 2.0 is now live</span>
              </motion.div>
              
              <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-6">
                Automate your business, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">without a tech team.</span>
              </motion.h1>
              
              <motion.p variants={FADE_UP} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Set up intelligent AI agents in minutes to handle customer support, invoicing, scheduling, and lead follow-up. It's like hiring a tireless employee who never drops the ball.
              </motion.p>
              
              <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 rounded-full text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground group" onClick={() => scrollTo("pricing")}>
                  Start 14-Day Free Trial
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-full text-base font-semibold group">
                  <PlayCircle className="mr-2 w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                  Watch Demo
                </Button>
              </motion.div>
              
              <motion.p variants={FADE_UP} className="mt-6 text-sm text-muted-foreground font-mono">
                No credit card required • Cancel anytime
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 bg-muted/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-foreground mb-2">
                <AnimatedNumber value={25} suffix="k+" />
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Active Businesses</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-foreground mb-2">
                <AnimatedNumber value={12} suffix="M+" />
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Tasks Automated</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-foreground mb-2">
                <AnimatedNumber value={40} suffix="h" />
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Saved Weekly</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-foreground mb-2">
                <AnimatedNumber value={99} suffix="%" />
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Uptime SLA</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Everything you need to run on autopilot.</h2>
            <p className="text-lg text-muted-foreground">NovaFlow replaces your fragmented software stack with a single, intelligent automation layer.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "24/7 Customer Support",
                description: "AI agents instantly reply to common inquiries, resolve tickets, and route complex issues to your team."
              },
              {
                icon: Zap,
                title: "Instant Invoicing",
                description: "Automatically generate, send, and follow up on invoices based on project completion or time logged."
              },
              {
                icon: TrendingUp,
                title: "Lead Nurturing",
                description: "Never let a lead go cold. NovaFlow automatically schedules meetings and sends personalized follow-ups."
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "Bank-grade encryption keeps your business and customer data completely secure and private."
              },
              {
                icon: CheckCircle2,
                title: "No-Code Workflows",
                description: "Build complex automation rules using a visual drag-and-drop interface. Zero technical skills required."
              },
              {
                icon: Menu,
                title: "1000+ Integrations",
                description: "Connects seamlessly with Gmail, Slack, Stripe, Shopify, and everywhere else you do business."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="p-8 rounded-3xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-card border-y border-border/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Trusted by modern businesses</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "NovaFlow completely eliminated our data entry backlog. What used to take two days now happens instantly in the background. It's magic.",
                author: "Sarah Jenkins",
                role: "Founder, Bloom Studio"
              },
              {
                quote: "We were looking to hire a full-time admin assistant. Instead, we set up NovaFlow in about 45 minutes. The ROI is absolutely unbelievable.",
                author: "Marcus Chen",
                role: "CEO, Nexa Logistics"
              },
              {
                quote: "The lead follow-up automation alone paid for the entire year's subscription in the first week. The platform is incredibly intuitive.",
                author: "Elena Rodriguez",
                role: "Managing Partner, Elevate Law"
              }
            ].map((testimonial, i) => (
              <div key={i} className="p-8 rounded-3xl bg-background border border-border/50 relative">
                <svg className="absolute top-6 left-6 w-8 h-8 text-primary/20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-lg mb-8 relative z-10 mt-6 leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <div className="font-bold">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Simple, transparent pricing</h2>
            <p className="text-lg text-muted-foreground">Start for free, then choose a plan that scales with your business.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="p-8 rounded-3xl bg-card border border-border flex flex-col">
              <h3 className="text-xl font-bold mb-2">Starter</h3>
              <p className="text-muted-foreground text-sm mb-6">For solo founders and freelancers.</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold">$49</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {["5 AI Agents", "1,000 tasks per month", "Standard integrations", "Email support"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-full h-12">Start Free Trial</Button>
            </div>

            {/* Pro */}
            <div className="p-8 rounded-3xl bg-primary text-primary-foreground shadow-xl shadow-primary/20 flex flex-col relative scale-100 md:scale-105 z-10 border border-primary-foreground/20">
              <div className="absolute top-0 right-6 transform -translate-y-1/2">
                <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Pro</h3>
              <p className="text-primary-foreground/80 text-sm mb-6">For growing teams and agencies.</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold">$149</span>
                <span className="text-primary-foreground/80">/mo</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {["Unlimited AI Agents", "10,000 tasks per month", "Premium integrations", "Priority support", "Custom workflows"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-foreground" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full rounded-full h-12 bg-background text-foreground hover:bg-background/90">Start Free Trial</Button>
            </div>

            {/* Scale */}
            <div className="p-8 rounded-3xl bg-card border border-border flex flex-col">
              <h3 className="text-xl font-bold mb-2">Scale</h3>
              <p className="text-muted-foreground text-sm mb-6">For high-volume operations.</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold">$399</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {["Everything in Pro", "Unlimited tasks", "Dedicated success manager", "Custom API access", "SLA guarantee"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full rounded-full h-12">Contact Sales</Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-muted/30 border-y border-border/50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Frequently asked questions</h2>
          </div>
          <div className="space-y-6">
            {[
              { q: "Do I need coding skills to use NovaFlow?", a: "Not at all. NovaFlow is designed specifically for non-technical users. If you can use a smartphone, you can build powerful automation workflows with our visual interface." },
              { q: "How secure is my business data?", a: "We use AES-256 encryption at rest and TLS 1.3 in transit. We never train our public AI models on your private business data, and we are fully SOC2 Type II compliant." },
              { q: "What happens if an AI agent makes a mistake?", a: "You have complete control over agent autonomy. You can set agents to run fully automated, or require human approval before taking certain actions (like sending an invoice or a refund)." },
              { q: "Can I cancel my subscription anytime?", a: "Yes. There are no long-term contracts. You can upgrade, downgrade, or cancel your subscription at any time right from your dashboard." }
            ].map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl bg-card border border-border/50">
                <h3 className="text-lg font-bold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & CTA Section */}
      <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-primary text-primary-foreground rounded-[2.5rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            
            <div className="grid md:grid-cols-2 gap-16 relative z-10">
              <div>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Ready to work smarter?</h2>
                <p className="text-primary-foreground/80 text-lg mb-8 max-w-md">
                  Join thousands of small businesses that have automated their operations with NovaFlow. Schedule a custom demo or drop us a line.
                </p>
                
                <div className="space-y-6 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold">Average Setup Time</h4>
                      <p className="text-sm text-primary-foreground/80">15 minutes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold">Average ROI</h4>
                      <p className="text-sm text-primary-foreground/80">315% in Year 1</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-background rounded-3xl p-8 text-foreground shadow-xl">
                <h3 className="text-2xl font-bold mb-6">Get in touch</h3>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="fname" className="text-sm font-medium">First Name</label>
                      <Input id="fname" required className="bg-muted/50 h-12" placeholder="Jane" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lname" className="text-sm font-medium">Last Name</label>
                      <Input id="lname" required className="bg-muted/50 h-12" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Work Email</label>
                    <Input id="email" type="email" required className="bg-muted/50 h-12" placeholder="jane@company.com" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <Textarea id="message" required className="bg-muted/50 min-h-[120px] resize-none" placeholder="How can we help?" />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-12 rounded-xl text-base mt-2" 
                    disabled={contactStatus !== "idle"}
                  >
                    {contactStatus === "loading" ? "Sending..." : contactStatus === "success" ? "Message Sent!" : "Send Message"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <img src="/logo.png" alt="NovaFlow Logo" className="w-8 h-8 rounded-md grayscale opacity-80" />
                <span className="font-bold text-xl tracking-tight">NovaFlow</span>
              </div>
              <p className="text-muted-foreground mb-8 max-w-sm">
                Intelligent automation software for modern small businesses. Stop doing busywork, start doing your life's work.
              </p>
              
              <div className="max-w-md">
                <h4 className="font-bold mb-3 text-sm">Subscribe to our newsletter</h4>
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <Input type="email" required placeholder="Enter your email" className="h-10" />
                  <Button type="submit" className="h-10 shrink-0" disabled={newsletterStatus !== "idle"}>
                    {newsletterStatus === "loading" ? "..." : newsletterStatus === "success" ? "Done" : "Subscribe"}
                  </Button>
                </form>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-3">
                <li><button onClick={() => scrollTo("features")} className="text-muted-foreground hover:text-foreground text-sm">Features</button></li>
                <li><button onClick={() => scrollTo("pricing")} className="text-muted-foreground hover:text-foreground text-sm">Pricing</button></li>
                <li><button className="text-muted-foreground hover:text-foreground text-sm">Integrations</button></li>
                <li><button className="text-muted-foreground hover:text-foreground text-sm">Changelog</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-3">
                <li><button className="text-muted-foreground hover:text-foreground text-sm">About Us</button></li>
                <li><button className="text-muted-foreground hover:text-foreground text-sm">Careers</button></li>
                <li><button className="text-muted-foreground hover:text-foreground text-sm">Blog</button></li>
                <li><button onClick={() => scrollTo("contact")} className="text-muted-foreground hover:text-foreground text-sm">Contact</button></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border/50 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} NovaFlow AI Inc. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <button className="hover:text-foreground">Privacy Policy</button>
              <button className="hover:text-foreground">Terms of Service</button>
              <button className="hover:text-foreground">Cookie Policy</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot Widget */}
      <Chatbot />
    </div>
  );
}
