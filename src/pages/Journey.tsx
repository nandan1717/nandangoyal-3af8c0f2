import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Banknote, Briefcase, GraduationCap, Users, Heart, TrendingUp, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const Journey = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://nandangoyal.me"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Journey",
        "item": "https://nandangoyal.me/journey"
      }
    ]
  };

  const milestones = [
    {
      date: "Feb 2027 - Present",
      title: "Area Manager - Amazon, Hamilton, ON",
      description: "Leading frontline operations at YHM1 (Sortable), Amazon's Hamilton site: safety, quality, and productivity on the floor, with a team of associates. Joined through Amazon's University Operations (AUTA) early career program.",
      icon: Briefcase,
    },
    {
      date: "Dec 2025 - Dec 2026",
      title: "Customer Service Manager - Walmart Canada",
      description: "Led front-end operations and a team of 25+ associates. Store leadership put my name forward for Walmart's leadership program in 2026.",
      icon: TrendingUp,
    },
    {
      date: "Apr 2023 - Dec 2025",
      title: "Cashier - Walmart Canada",
      description: "Started on the front lines, promoted to Customer Service Manager in under 3 years.",
      icon: Banknote,
    },
    {
      date: "Feb 2025 - Mar 2026",
      title: "Project Management Intern - I Support Your Business",
      description: "Client platform coordination through 10+ Agile sprints; Jira rollout across 5 departments; mentored an intern end to end.",
      icon: Briefcase,
    },
    {
      date: "Oct 2024 - Present",
      title: "Vice President & Co-founder - YU Creators Club",
      description: "Co-founded the club; lead a team of 8 and a community of 150+ students building products, learning AI tools, and shipping real work.",
      icon: Users,
    },
    {
      date: "2025 - Present",
      title: "Founder & Product Manager - Networking Pilot",
      description: "Built an AI-powered networking platform from a personal pain point. Shipped live product with 25+ users and 150+ matched events.",
      icon: Rocket,
    },
    {
      date: "Sep 2024 - Mar 2026",
      title: "Peer Mentor - Yorkville University",
      description: "Mentored first-year students in academics, campus life, and career planning.",
      icon: Heart,
    },
    {
      date: "Apr 2023 - Mar 2026",
      title: "BBA in Project Management - Yorkville University",
      description: "Bachelor of Business Administration (BBA), Project Management. Graduated March 2026. Certifications: Agile Project Management (Google, 2024), Project Management Foundations (LinkedIn Learning, 2024), and Digital Transformation (University of Waterloo, Oct - Dec 2025, completed).",
      icon: GraduationCap,
    },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-foreground selection:bg-accent selection:text-foreground">
      <SEO
        title="My Journey | Nandan Goyal | From Cashier to Area Manager"
        description="Timeline of Nandan Goyal's journey: From cashier at Walmart in 2023 to Customer Service Manager, VP of YU Creators Club, Project Management Intern at I Support Your Business, and Area Manager at Amazon in Hamilton."
        canonical="https://nandangoyal.me/journey"
        structuredData={[breadcrumbSchema]}
      />

      {/* Ambient Background Orbs */}
      <div className="fixed top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-accent/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-40" />
      <div className="fixed bottom-[10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-900/20 rounded-full blur-[150px] pointer-events-none opacity-30" />

      <Navigation />

      <main className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-center mb-24"
            >
              <h1 className="text-5xl md:text-7xl font-black mb-6 text-white tracking-tight drop-shadow-2xl">
                My <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">Path</span> So Far.
              </h1>
              <p className="text-xl md:text-2xl text-foreground/70 font-medium max-w-2xl mx-auto leading-relaxed">
                Still young. Still figuring it out. But every step is part of the story.
              </p>
            </motion.div>

            {/* Cinematic Timeline */}
            <div className="relative">
              {/* Glowing vertical line */}
              <div className="absolute left-8 md:left-12 top-0 bottom-0 w-1 bg-gradient-to-b from-accent/0 via-accent/30 to-accent/0" />

              <div className="space-y-16">
                {milestones.map((milestone, index) => {
                  const Icon = milestone.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className="relative flex gap-6 md:gap-10 group"
                    >
                      {/* Icon */}
                      <div className="relative z-10 flex-shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-full bg-background border-4 border-white/10 flex items-center justify-center group-hover:border-accent group-hover:scale-110 transition-all duration-500 shadow-2xl">
                        <div className="absolute inset-0 bg-accent/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                        <Icon className="w-8 h-8 md:w-10 md:h-10 text-white/50 group-hover:text-accent transition-colors duration-500" />
                      </div>

                      {/* Content Panel */}
                      <div className="flex-1 pt-2 md:pt-4">
                        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 md:p-8 hover:bg-white/10 transition-colors duration-500 hover:shadow-[0_0_40px_rgba(255,122,0,0.1)] relative overflow-hidden group/card">
                          <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-transparent group-hover/card:from-accent/5 transition-all duration-500" />

                          <div className="relative z-10">
                            <div className="inline-block px-3 py-1 mb-4 rounded-full bg-accent/10 border border-accent/20 text-xs font-bold text-accent tracking-widest uppercase">
                              {milestone.date}
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight group-hover/card:text-accent transition-colors">
                              {milestone.title}
                            </h3>
                            <p className="text-lg text-foreground/80 leading-relaxed font-medium">
                              {milestone.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Closing */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-center mt-24"
            >
              <h2 className="text-3xl md:text-4xl font-black mb-6 text-white tracking-tight">
                The Journey <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">Continues</span>.
              </h2>
              <p className="text-xl md:text-2xl text-foreground/70 font-medium max-w-2xl mx-auto leading-relaxed">
                The story continues in Hamilton: leading operations at Amazon by day, building products and AI systems by night. Still writing it.
              </p>
            </motion.div>

          </div>
        </div>
      </main>

      <div className="relative z-20">
        <Footer />
      </div>
    </div>
  );
};

export default Journey;
