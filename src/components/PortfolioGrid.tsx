'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Globe, ShoppingBag, GraduationCap, Gem, Heart, Brain, Rocket, Croissant, Leaf, Zap, FileText, Bot, Image, Mail, Receipt } from 'lucide-react';

interface Project {
  name: string;
  description: string;
  url: string;
  category: string;
  icon: any;
  color: string;
  gradient: string;
  status: 'live' | 'beta' | 'pitch' | 'saas';
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    name: 'Dream Hub',
    description: 'Centralized AI command center with multimodal tools, knowledge base, blueprint generator, and project management dashboard.',
    url: 'https://dream-hub-kappa.vercel.app',
    category: 'AI Platform',
    icon: Rocket,
    color: '#ffd700',
    gradient: 'from-yellow-900/30 to-amber-900/20',
    status: 'live',
    featured: true,
  },
  {
    name: 'DreamNova Consult',
    description: 'AI consulting agency offering diagnostic, audit, proof of concept, and custom AI solutions for businesses.',
    url: 'https://dreamnova-consult.vercel.app',
    category: 'AI Agency',
    icon: Brain,
    color: '#06b6d4',
    gradient: 'from-cyan-900/30 to-teal-900/20',
    status: 'live',
  },
  {
    name: 'DreamNova Formation IA',
    description: 'AI training platform with comprehensive courses on modern AI tools, prompting, and business automation.',
    url: 'https://dreamnova-formation-ia.vercel.app',
    category: 'Education',
    icon: GraduationCap,
    color: '#10b981',
    gradient: 'from-emerald-900/30 to-green-900/20',
    status: 'live',
  },
  {
    name: 'Le Moulin Dor\u00e9',
    description: 'Website for premium kosher bakery & patisserie chain with multiple locations across Israel. French-style pastries and catering.',
    url: 'https://moulindore.co.il',
    category: 'Food & Bakery',
    icon: Croissant,
    color: '#f59e0b',
    gradient: 'from-amber-900/30 to-yellow-900/20',
    status: 'live',
  },
  {
    name: 'Barukh Sagit Bijoux',
    description: 'Luxury artisan jewelry e-commerce with elegant gallery, multilingual support (Hebrew, French, English), and secure checkout.',
    url: 'https://barukh-sagit-jewelry.vercel.app',
    category: 'E-Commerce',
    icon: Gem,
    color: '#ec4899',
    gradient: 'from-pink-900/30 to-rose-900/20',
    status: 'live',
  },
  {
    name: 'Keren Rabbi Yisrael',
    description: 'Donation platform with multi-currency support (ILS, EUR, USD), recurring payments, and automatic tax receipts.',
    url: 'https://haesh-sheli-new.vercel.app',
    category: 'Non-Profit',
    icon: Heart,
    color: '#ef4444',
    gradient: 'from-red-900/30 to-rose-900/20',
    status: 'live',
  },
  {
    name: 'Livres Breslev',
    description: 'Online bookstore for Breslev literature with curated collections, RTL Hebrew interface, and WhatsApp ordering.',
    url: 'https://ultime-esther-ifra-breslev.vercel.app',
    category: 'E-Commerce',
    icon: ShoppingBag,
    color: '#8b5cf6',
    gradient: 'from-violet-900/30 to-indigo-900/20',
    status: 'live',
  },
];

const MICRO_SAAS: Project[] = [
  {
    name: 'LeaseGuard AI',
    description: 'AI-powered lease analysis and contract review tool.',
    url: 'https://01-leaseguard-ai.vercel.app',
    category: 'Legal-Tech',
    icon: FileText,
    color: '#6366f1',
    gradient: 'from-indigo-900/30 to-violet-900/20',
    status: 'saas',
  },
  {
    name: 'ContentForge',
    description: 'AI content generation platform for marketing teams.',
    url: 'https://04-contentforge.vercel.app',
    category: 'Marketing',
    icon: Zap,
    color: '#f97316',
    gradient: 'from-orange-900/30 to-red-900/20',
    status: 'saas',
  },
  {
    name: 'InvoiceWiz',
    description: 'Smart invoicing and accounting automation with AI.',
    url: 'https://05-invoicewiz.vercel.app',
    category: 'FinTech',
    icon: Receipt,
    color: '#22c55e',
    gradient: 'from-green-900/30 to-emerald-900/20',
    status: 'saas',
  },
  {
    name: 'Chatbot Builder',
    description: 'No-code AI chatbot creation platform for businesses.',
    url: 'https://07-chatbot-builder.vercel.app',
    category: 'AI Tools',
    icon: Bot,
    color: '#3b82f6',
    gradient: 'from-blue-900/30 to-indigo-900/20',
    status: 'saas',
  },
  {
    name: 'EmailCraft AI',
    description: 'AI-powered email marketing and copywriting assistant.',
    url: 'https://08-emailcraft-ai.vercel.app',
    category: 'Marketing',
    icon: Mail,
    color: '#ec4899',
    gradient: 'from-pink-900/30 to-fuchsia-900/20',
    status: 'saas',
  },
  {
    name: 'BG Remove AI',
    description: 'Instant AI background removal for product and portrait photos.',
    url: 'https://03-bgremove-ai.vercel.app',
    category: 'Design',
    icon: Image,
    color: '#a855f7',
    gradient: 'from-purple-900/30 to-violet-900/20',
    status: 'saas',
  },
];

const PITCHES: Project[] = [
  {
    name: 'Ha-Mazon',
    description: 'AI-driven food-tech concept combining nutrition intelligence with local sourcing.',
    url: 'https://ha-mazon-pitch.vercel.app',
    category: 'Food-Tech',
    icon: Leaf,
    color: '#84cc16',
    gradient: 'from-lime-900/30 to-green-900/20',
    status: 'pitch',
  },
  {
    name: 'TerraMind',
    description: 'Environmental AI platform leveraging satellite data for ecological insights.',
    url: 'https://terramind-pitch.vercel.app',
    category: 'GreenTech',
    icon: Globe,
    color: '#14b8a6',
    gradient: 'from-teal-900/30 to-emerald-900/20',
    status: 'pitch',
  },
];

const SERVICES = [
  { name: 'Diagnostic IA', price: '500 - 1 500\u20ac', desc: 'Evaluation of your AI readiness and opportunities' },
  { name: 'Audit Technique', price: '2K - 5K\u20ac', desc: 'In-depth technical audit of your systems and architecture' },
  { name: 'Proof of Concept', price: '3K - 8K\u20ac', desc: 'Rapid prototype to validate your AI use case' },
  { name: 'Dev Custom', price: '5K - 25K\u20ac', desc: 'Full custom AI solution development and deployment' },
  { name: 'Retainer', price: '3K - 10K\u20ac/mo', desc: 'Ongoing AI partnership with dedicated support' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

function ProjectCard({ project, large }: { project: Project; large?: boolean }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div className={`relative ${large ? 'h-80' : 'h-64'} rounded-2xl overflow-hidden border border-white/[0.06] bg-gradient-to-br ${project.gradient} transition-all duration-500 hover:border-white/[0.15] hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)]`}>
        <div
          className="absolute top-0 right-0 w-40 h-40 opacity-15 group-hover:opacity-30 transition-opacity duration-500 blur-3xl"
          style={{ background: project.color }}
        />

        <div className="relative h-full flex flex-col justify-between p-6">
          <div className="flex items-start justify-between">
            <div
              className={`${large ? 'w-14 h-14' : 'w-12 h-12'} rounded-xl flex items-center justify-center backdrop-blur-md border`}
              style={{
                backgroundColor: project.color + '15',
                borderColor: project.color + '30',
              }}
            >
              <project.icon className={`${large ? 'w-7 h-7' : 'w-6 h-6'}`} style={{ color: project.color }} />
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider ${
                project.status === 'live' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                project.status === 'saas' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              }`}>
                {project.status === 'saas' ? 'SaaS' : project.status}
              </span>
              <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
            </div>
          </div>

          <div>
            <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500 mb-2 block">
              {project.category}
            </span>
            <h3 className={`${large ? 'text-2xl' : 'text-xl'} font-serif text-white mb-2 group-hover:text-nano-gold transition-colors`}>
              {project.name}
            </h3>
            <p className={`text-sm text-gray-400 leading-relaxed ${large ? '' : 'line-clamp-2'}`}>
              {project.description}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}

export function PortfolioGrid() {
  const featured = PROJECTS.find(p => p.featured);
  const regular = PROJECTS.filter(p => !p.featured);

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Featured + Live Projects */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-1 h-8 bg-gradient-to-b from-nano-gold to-transparent rounded-full" />
          <div>
            <h2 className="text-3xl font-serif text-white">Deployed Projects</h2>
            <p className="text-sm text-gray-500 mt-1">{PROJECTS.length} live solutions</p>
          </div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          {/* Featured card - full width */}
          {featured && (
            <motion.div variants={item}>
              <ProjectCard project={featured} large />
            </motion.div>
          )}

          {/* Regular cards - grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regular.map((project) => (
              <motion.div key={project.name} variants={item}>
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Micro-SaaS */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-transparent rounded-full" />
          <div>
            <h2 className="text-3xl font-serif text-white">Micro-SaaS Products</h2>
            <p className="text-sm text-gray-500 mt-1">{MICRO_SAAS.length} AI-powered tools</p>
          </div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {MICRO_SAAS.map((project) => (
            <motion.div key={project.name} variants={item}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className={`relative h-40 rounded-2xl overflow-hidden border border-white/[0.06] bg-gradient-to-br ${project.gradient} transition-all duration-500 hover:border-white/[0.15]`}>
                  <div
                    className="absolute top-0 right-0 w-24 h-24 opacity-15 group-hover:opacity-30 transition-opacity duration-500 blur-2xl"
                    style={{ background: project.color }}
                  />
                  <div className="relative h-full flex flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center border"
                        style={{ backgroundColor: project.color + '15', borderColor: project.color + '30' }}
                      >
                        <project.icon className="w-4 h-4" style={{ color: project.color }} />
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-medium uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        SaaS
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-white group-hover:text-nano-gold transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">{project.description}</p>
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Concept Pitches */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-transparent rounded-full" />
          <div>
            <h2 className="text-3xl font-serif text-white">Concept Pitches</h2>
            <p className="text-sm text-gray-500 mt-1">Innovative projects in development</p>
          </div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {PITCHES.map((project) => (
            <motion.div key={project.name} variants={item}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* DreamNova Consult Services */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-transparent rounded-full" />
          <div>
            <h2 className="text-3xl font-serif text-white">AI Consulting Services</h2>
            <p className="text-sm text-gray-500 mt-1">
              Powered by{' '}
              <a href="https://dreamnova-consult.vercel.app" target="_blank" rel="noopener noreferrer" className="text-nano-gold hover:underline">
                DreamNova Consult
              </a>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            >
              <div className="h-full bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:border-nano-gold/20 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-white font-medium">{service.name}</h3>
                  <span className="text-nano-gold text-sm font-mono whitespace-nowrap">{service.price}</span>
                </div>
                <p className="text-sm text-gray-400">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://dreamnova-consult.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-nano-gold to-amber-600 text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-nano-gold/20 transition-all"
          >
            <Brain className="w-5 h-5" />
            View Full Offer
          </a>
          <a
            href="https://dreamnova-formation-ia.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white/5 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-nano-gold/30 transition-all"
          >
            <GraduationCap className="w-5 h-5" />
            AI Training Programs
          </a>
        </div>
      </section>
    </div>
  );
}
