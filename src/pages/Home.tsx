import { posts } from '../data/posts';
import PostCard from '../components/PostCard';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';

export default function Home() {
  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src={featuredPost.imageUrl} 
            alt={featuredPost.title}
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl space-y-6"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
              Featured Research
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">
              {featuredPost.title}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 line-clamp-2">
              {featuredPost.excerpt}
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Button size="lg" asChild>
                <a href={`/post/${featuredPost.id}`}>Read Full Article</a>
              </Button>
              <div className="text-sm">
                <p className="font-semibold">{featuredPost.author}</p>
                <p className="text-slate-400">{featuredPost.date} • {featuredPost.readTime}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Latest Research Grid */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tighter">Latest Research</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">All</Button>
            <Button variant="ghost" size="sm">Physics</Button>
            <Button variant="ghost" size="sm">Biology</Button>
            <Button variant="ghost" size="sm">Urban</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <PostCard post={post} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tighter mb-4">Stay Informed</h2>
          <p className="text-muted-foreground mb-8">
            Join our community of researchers and enthusiasts. Get weekly digests of the most impactful scientific discoveries.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex h-12 w-full rounded-md border border-input bg-background px-4 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
            <Button size="lg" className="px-8">Subscribe</Button>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            By subscribing, you agree to our Privacy Policy and Terms of Service.
          </p>
        </div>
      </section>
    </div>
  );
}
