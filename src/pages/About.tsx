import { motion } from 'motion/react';
import { Users, Globe, BookOpen, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="pb-20">
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            Our Mission
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            Insight was founded with a simple goal: to make high-level research accessible to everyone. We believe that knowledge should not be locked behind paywalls or complex jargon.
          </motion.p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter">Bridging the Gap</h2>
            <p className="text-muted-foreground text-lg">
              Every day, thousands of research papers are published. Most of them never reach the public eye. Our team of expert science communicators works directly with researchers to translate their findings into engaging, understandable articles.
            </p>
            <p className="text-muted-foreground text-lg">
              We cover everything from the smallest subatomic particles to the largest urban infrastructures, always with a focus on how these discoveries impact our daily lives and our collective future.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary/5 p-8 rounded-2xl text-center space-y-2">
              <Users className="h-8 w-8 mx-auto text-primary" />
              <h3 className="text-2xl font-bold">50k+</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Readers</p>
            </div>
            <div className="bg-primary/5 p-8 rounded-2xl text-center space-y-2">
              <Globe className="h-8 w-8 mx-auto text-primary" />
              <h3 className="text-2xl font-bold">120+</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Countries</p>
            </div>
            <div className="bg-primary/5 p-8 rounded-2xl text-center space-y-2">
              <BookOpen className="h-8 w-8 mx-auto text-primary" />
              <h3 className="text-2xl font-bold">500+</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Articles</p>
            </div>
            <div className="bg-primary/5 p-8 rounded-2xl text-center space-y-2">
              <Award className="h-8 w-8 mx-auto text-primary" />
              <h3 className="text-2xl font-bold">12</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Awards</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
