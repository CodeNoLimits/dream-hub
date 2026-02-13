'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Menu, BookOpen, FileText, Home } from 'lucide-react';
import { DOC_REGISTRY } from '@/lib/doc-registry';

export function Navbar() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: '/', label: 'Hub', icon: Home },
    { href: '/knowledge', label: 'Knowledge', icon: BookOpen },
  ];

  const filtered = searchQuery.trim()
    ? DOC_REGISTRY.filter(d =>
        d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.type.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-nano-gold to-amber-600 flex items-center justify-center text-black font-bold text-sm group-hover:scale-110 transition-transform">
              D
            </div>
            <span className="font-serif text-lg text-white tracking-wide hidden sm:block">
              Dream <span className="text-nano-gold">Hub</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm transition-all flex items-center gap-2 ${
                  pathname === link.href
                    ? 'text-nano-gold bg-nano-gold/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => setSearchOpen(true)}
              className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span className="text-gray-600">Search...</span>
              <kbd className="hidden lg:block text-[10px] text-gray-600 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded ml-2">⌘K</kbd>
            </button>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-gray-400 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs">
            <div className="px-3 py-1.5 rounded-full border border-nano-gold/20 bg-nano-gold/5 text-nano-gold flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Online
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-white/5 bg-black/95 overflow-hidden"
            >
              <div className="p-4 space-y-2">
                {links.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-sm flex items-center gap-3 ${
                      pathname === link.href ? 'text-nano-gold bg-nano-gold/10' : 'text-gray-400'
                    }`}
                  >
                    <link.icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                ))}
                <button
                  onClick={() => { setSearchOpen(true); setMobileOpen(false); }}
                  className="w-full px-4 py-3 rounded-lg text-sm text-gray-400 flex items-center gap-3"
                >
                  <Search className="w-4 h-4" />
                  Search Documents
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-start justify-center pt-[15vh]"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="w-full max-w-xl bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5">
                <Search className="w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search documents, projects, topics..."
                  className="flex-1 bg-transparent text-white text-sm focus:outline-none placeholder:text-gray-600"
                />
                <button onClick={() => setSearchOpen(false)} className="text-gray-500 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[50vh] overflow-y-auto">
                {searchQuery.trim() === '' ? (
                  <div className="p-5">
                    <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Quick Links</p>
                    {DOC_REGISTRY.slice(0, 5).map(doc => (
                      <Link
                        key={doc.slug}
                        href={`/doc/${doc.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors group"
                      >
                        <FileText className="w-4 h-4 text-gray-600 group-hover:text-nano-gold" />
                        <div>
                          <p className="text-sm text-gray-300 group-hover:text-white">{doc.title}</p>
                          <p className="text-xs text-gray-600">{doc.type}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : filtered.length > 0 ? (
                  <div className="p-3">
                    {filtered.map(doc => (
                      <Link
                        key={doc.slug}
                        href={`/doc/${doc.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 transition-colors group"
                      >
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: doc.accentColor }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white truncate">{doc.title}</p>
                          <p className="text-xs text-gray-500 truncate">{doc.description}</p>
                        </div>
                        <span
                          className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded"
                          style={{ color: doc.accentColor, backgroundColor: doc.accentColor + '15' }}
                        >
                          {doc.type}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-600 text-sm">
                    No results for &ldquo;{searchQuery}&rdquo;
                  </div>
                )}
              </div>

              <div className="px-5 py-3 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-600">
                <span>{DOC_REGISTRY.length} documents indexed</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
