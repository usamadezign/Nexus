import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'The Ultimate Guide to SEO in 2024: Strategies That Actually Work',
    excerpt: 'Discover the latest SEO tactics that are driving results in 2024, from AI-powered content optimization to Core Web Vitals mastery.',
    category: 'SEO',
    author: 'Alexandra Chen',
    date: 'Mar 15, 2024',
    readTime: '12 min read',
    featured: true,
    number: '01',
  },
  {
    id: 2,
    title: 'How We Generated $2M in Revenue with a Single Email Campaign',
    excerpt: 'A deep dive into the strategy, copywriting, and automation that powered our most successful client campaign ever.',
    category: 'Email Marketing',
    author: 'Emily Watson',
    date: 'Mar 12, 2024',
    readTime: '8 min read',
    featured: false,
    number: '02',
  },
  {
    id: 3,
    title: 'PPC vs SEO: Where Should You Invest Your Marketing Budget?',
    excerpt: 'Breaking down the pros and cons of paid vs organic strategies, plus a framework for budget allocation.',
    category: 'Strategy',
    author: 'Marcus Thompson',
    date: 'Mar 10, 2024',
    readTime: '10 min read',
    featured: false,
    number: '03',
  },
  {
    id: 4,
    title: 'Social Media Trends That Will Dominate 2024',
    excerpt: 'From AI-generated content to immersive experiences, here\'s what you need to know to stay ahead.',
    category: 'Social Media',
    author: 'Olivia Park',
    date: 'Mar 8, 2024',
    readTime: '7 min read',
    featured: false,
    number: '04',
  },
];

function FeaturedPost({ post }: { post: typeof blogPosts[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative lg:col-span-2 overflow-hidden"
    >
      {/* Card */}
      <div className="relative bg-gradient-to-br from-black-900 to-black-950 border border-white/5 hover:border-gold-500/30 h-full min-h-[420px] flex flex-col justify-end transition-all duration-700">
        {/* Gold top border on hover */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Number watermark */}
        <div className="absolute top-6 right-6 text-[120px] font-display font-bold text-white/3 group-hover:text-gold-500/10 transition-colors duration-700 leading-none">
          {post.number}
        </div>

        {/* Content */}
        <div className="relative p-10">
          {/* Category badge */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-gold-500 rotate-45" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">{post.category}</span>
            <div className="w-8 h-px bg-gold-500/30" />
            <span className="px-3 py-1 bg-gold-500/10 border border-gold-500/30 text-gold-500 text-xs tracking-widest uppercase">
              Featured
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 group-hover:text-gold-500 transition-colors duration-500">
            {post.title}
          </h3>
          <p className="text-white/50 mb-8 max-w-xl leading-relaxed">{post.excerpt}</p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 text-white/40 text-sm mb-8">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gold-500/60" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold-500/60" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold-500/60" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Read more */}
          <a
            href="#"
            className="inline-flex items-center gap-3 text-gold-500 text-xs tracking-widest uppercase group/link"
          >
            <span>Read Article</span>
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Corner accent */}
        <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.article>
  );
}

function BlogCard({ post, index }: { post: typeof blogPosts[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative bg-gradient-to-br from-black-900 to-black-950 border border-white/5 hover:border-gold-500/30 overflow-hidden h-full transition-all duration-700">
        {/* Gold top border on hover */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Number watermark */}
        <div className="absolute top-4 right-4 text-6xl font-display font-bold text-white/3 group-hover:text-gold-500/10 transition-colors duration-700">
          {post.number}
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Category badge */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-gold-500 rotate-45" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">{post.category}</span>
          </div>

          <h3 className="text-lg font-display font-bold text-white mb-4 group-hover:text-gold-500 transition-colors duration-500 line-clamp-2">
            {post.title}
          </h3>
          <p className="text-white/50 text-sm mb-6 line-clamp-2 leading-relaxed">{post.excerpt}</p>

          {/* Meta */}
          <div className="flex items-center justify-between text-white/30 text-xs pt-6 border-t border-white/5">
            <span>{post.author}</span>
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Corner accent */}
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.article>
  );
}

export default function BlogSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const featuredPost = blogPosts.find((p) => p.featured);
  const regularPosts = blogPosts.filter((p) => !p.featured);

  return (
    <section id="blog" className="relative py-32 overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-500/3 rounded-full blur-[150px]" />

      {/* Decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">Our Blog</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
            Insights & <span className="text-gold-gradient">Resources</span>
          </h2>
          <p className="mt-6 text-white/50 text-lg">
            Stay ahead of the curve with our latest marketing insights, industry trends,
            and expert strategies.
          </p>
        </motion.div>

        {/* Blog grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Featured post */}
          {featuredPost && <FeaturedPost post={featuredPost} />}

          {/* Regular posts */}
          {regularPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.a
            href="#"
            className="btn-primary text-xs inline-flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">View All Articles</span>
            <ArrowRight className="relative z-10 w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
