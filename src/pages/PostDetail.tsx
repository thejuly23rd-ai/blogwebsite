import { useParams, Link } from 'react-router-dom';
import { posts } from '../data/posts';
import { motion } from 'motion/react';
import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';

export default function PostDetail() {
  const { id } = useParams();
  const post = posts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <Button asChild className="mt-4">
          <Link to="/">Return Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <article className="pb-20">
      {/* Header */}
      <header className="bg-muted/30 py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link to="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Research
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <Badge className="px-3 py-1">{post.category}</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pt-4">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{post.author}</p>
                  <p>Lead Researcher</p>
                </div>
              </div>
              <Separator orientation="vertical" className="hidden md:block h-8" />
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="container mx-auto px-4 max-w-5xl -mt-10 md:-mt-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="rounded-xl overflow-hidden shadow-2xl aspect-[21/9]"
        >
          <img 
            src={post.imageUrl} 
            alt={post.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 max-w-3xl mt-12 md:mt-20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-2">
            {post.tags.map(tag => (
              <Badge key={tag} variant="outline">#{tag}</Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon"><Share2 className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon"><Bookmark className="h-4 w-4" /></Button>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="prose prose-slate lg:prose-xl max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <Separator className="my-12" />

        {/* Author Bio */}
        <div className="bg-muted/50 rounded-xl p-8 flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
          <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <User className="h-10 w-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold">About {post.author}</h3>
            <p className="text-muted-foreground">
              {post.author} is a senior research fellow specializing in {post.category.toLowerCase()}. With over 15 years of experience in the field, they have published numerous papers on the intersection of technology and society.
            </p>
            <div className="flex justify-center md:justify-start gap-4 pt-2">
              <Link to="/" className="text-sm font-medium text-primary hover:underline">View all posts</Link>
              <Link to="/" className="text-sm font-medium text-primary hover:underline">Follow on Twitter</Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
