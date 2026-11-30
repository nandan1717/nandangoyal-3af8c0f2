import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Code, Briefcase, ExternalLink, ArrowRight, Clapperboard } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import isybEcosystem from "@/assets/isyb-ecosystem.png";
import isybEvents from "@/assets/isyb-events.png";
import isybPortfolio from "@/assets/isyb-portfolio.png";
import networkingPilotLogo from "@/assets/networking-pilot-logo.png";

const Projects = () => {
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
        "name": "Projects",
        "item": "https://nandangoyal.me/projects"
      }
    ]
  };

  const projects = [
    {
      title: "AI Reel Automation",
      org: "AI Content Systems, built and run with AI agents",
      highlights: [
        "End-to-end pipeline: trend scan, script, AI voiceover, footage, burned-in subtitles, edit, publish",
        "@will.it.code leads the network: 310 followers, the highest following and fastest growth of all the channels",
        "Faceless channels across tech, space science, fashion, and a client business in Bathinda",
        "Every channel runs its own locked format, tuned daily from performance data",
        "Publishes daily to Instagram and YouTube with no manual editing"
      ],
      icon: Clapperboard,
      status: "2025 – Present · Live · Daily",
      techStack: ["AI Agents", "FFmpeg", "Remotion", "Speechify", "ElevenLabs", "Pexels", "Jamendo", "Python"],
      links: [
        { url: "https://www.instagram.com/will.it.code/", label: "@will.it.code" },
        { url: "https://www.instagram.com/itsexperimentals_/", label: "@itsexperimentals_" },
        { url: "https://www.youtube.com/channel/UCwoz4U3N65EqaUl9us6JVpw", label: "Its Experimentals on YouTube" },
        { url: "https://www.instagram.com/style_outfits66/", label: "@style_outfits66" },
        { url: "https://www.instagram.com/mngargtradingco/", label: "@mngargtradingco" },
        { url: "https://www.instagram.com/the.space.company_/", label: "@the.space.company_" }
      ],
    },
    {
      title: "ISupportYou",
      org: "Project Management Internship, I Support Your Business",
      highlights: [
        "Built a full multi-page website for a global support program's 7-pillar ecosystem",
        "Integrated Proximy API client-side for live, searchable, sortable events — no backend",
        "Delivered homepage, ecosystem page, interactive portfolio, and live events page",
        "Interactive portfolio with category filtering, text search, and per-project image carousels",
        "Responsive across mobile, tablet, and desktop — shipped on time and on scope"
      ],
      icon: Briefcase,
      status: "Feb 2025 – Mar 2026",
      techStack: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "Proximy API"],
      link: "https://www.isupportyouprogram.com",
      caseStudyLink: "/isupportyou",
      screenshots: [isybEcosystem, isybEvents, isybPortfolio],
    },
    {
      title: "Networking Pilot",
      org: "Founder & Product Manager",
      highlights: [
        "AI alignment score per event based on resume analysis",
        "Personalized elevator pitch per event with tone toggle (Pro / Casual / Bold)",
        "Client-side PII scrubbing before any data reaches the Gemini API",
        "Row Level Security on every Supabase table by design",
        "Dual platform — web (Next.js) & mobile (Expo) from a single Turborepo",
        "Automated nudge & re-engagement email pipelines via Resend"
      ],
      logo: networkingPilotLogo,
      status: "2025 · Live · Shipped",
      techStack: ["Next.js", "Expo", "Supabase", "Gemini AI", "Turborepo", "Resend", "TypeScript"],
      link: "https://networkingpilot.ca",
      caseStudyLink: "/networking-pilot",
    },
    {
      title: "Vibe Coding",
      org: "Freelance",
      highlights: [
        "Delivered 3 web projects on schedule by breaking tasks into sprints",
        "Improved delivery speed by 70% with AI-assisted prototyping",
        "Maintained quality through iterative client feedback",
        "Implemented detailed prioritization and workflow management"
      ],
      icon: Code,
      status: "Mar 2023 – Present (Hybrid)",
      techStack: ["React", "TypeScript", "Supabase", "shadcn/ui", "Tailwind CSS", "Python", "Flask"],
      links: [
        { url: "https://nandangoyal.me", label: "Portfolio Website" },
        { url: "https://yucreatorsclub.ca", label: "YU Creators Club" },
        { url: "https://www.isupportyouprogram.com", label: "I Support Your Business" },
        { url: "https://www.mngarg.com", label: "MN Garg Trading Co." }
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-foreground selection:bg-accent selection:text-foreground">
      <SEO 
        title="Projects & Portfolio | Nandan Goyal | ISYB, YU Creators Club"
        description="Explore projects by Nandan Goyal: PM Intern at I Support Your Business, freelance web development, and leadership at YU Creators Club. Built with React, TypeScript, and Agile methodology."
        canonical="https://nandangoyal.me/projects"
        structuredData={[breadcrumbSchema]}
      />
      
      {/* Ambient Background Orbs */}
      <div className="fixed top-[30%] right-[-10%] w-[50vw] h-[50vw] bg-accent/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-30" />
      <div className="fixed bottom-[-10%] left-[-20%] w-[40vw] h-[40vw] bg-blue-900/30 rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-40" />

      <Navigation />
      
      <main className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-center mb-24"
            >
              <h1 className="text-5xl md:text-7xl font-black mb-6 text-white tracking-tight drop-shadow-2xl">
                What I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-300">Building</span>.
              </h1>
              <p className="text-xl md:text-2xl text-foreground/70 font-medium max-w-3xl mx-auto leading-relaxed">
                I'm not the type who only shows finished things. Here's some of what I've been playing with, testing, or starting.
              </p>
            </motion.div>

            <div className="space-y-24">
              {projects.map((project, index) => {
                const Icon = project.icon;
                return (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                  >
                    {/* Glowing background layer */}
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-3xl blur-xl" />
                    
                    {/* Cinematic Glass Panel */}
                    <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                      
                      {/* Top Header Section */}
                      <div className="p-8 md:p-12 border-b border-white/10 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        
                        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="flex items-start gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-xl group-hover:border-accent/50 transition-colors duration-500 overflow-hidden">
                              {project.logo
                                ? <img src={project.logo} alt={project.title} className="w-12 h-12 object-contain" />
                                : <Icon className="w-8 h-8 text-accent" />
                              }
                            </div>
                            <div>
                              <h2 className="text-3xl font-black text-white tracking-tight mb-2 group-hover:text-accent transition-colors duration-500">
                                {project.title}
                              </h2>
                              <p className="text-xl text-foreground/80 font-medium">
                                {project.org}
                              </p>
                              <div className="mt-4 inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-accent tracking-widest uppercase">
                                {project.status}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="p-8 md:p-12 grid lg:grid-cols-12 gap-12">
                        
                        {/* Left: Details */}
                        <div className="lg:col-span-5 space-y-8">
                          <div>
                            <h3 className="text-sm font-bold text-foreground/50 uppercase tracking-widest mb-6">Key Achievements</h3>
                            <ul className="space-y-4">
                              {project.highlights.map((highlight, idx) => (
                                <li key={idx} className="flex items-start gap-3 group/item">
                                  <span className="text-accent mt-1 opacity-50 group-hover/item:opacity-100 transition-opacity">&bull;</span>
                                  <span className="text-white/80 leading-relaxed font-medium group-hover/item:text-white transition-colors">{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="text-sm font-bold text-foreground/50 uppercase tracking-widest mb-4">Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                              {project.techStack.map((tech, techIdx) => (
                                <Badge 
                                  key={techIdx} 
                                  variant="secondary"
                                  className="bg-white/5 text-white/80 border-white/10 hover:bg-accent hover:text-white hover:border-accent transition-all px-3 py-1.5"
                                >
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {(project.link || project.links || project.caseStudyLink) && (
                            <div className="pt-4">
                              <h3 className="text-sm font-bold text-foreground/50 uppercase tracking-widest mb-4">Live Links</h3>
                              <div className="flex flex-wrap gap-3">
                                {project.link && (
                                  <Button 
                                    asChild 
                                    className="h-12 px-6 rounded-full bg-accent hover:bg-accent/90 text-white shadow-[0_0_20px_rgba(255,122,0,0.3)] hover:shadow-[0_0_40px_rgba(255,122,0,0.5)] transition-all font-semibold"
                                  >
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="gap-2">
                                      Visit Project
                                      <ExternalLink className="w-4 h-4" />
                                    </a>
                                  </Button>
                                )}
                                {project.caseStudyLink && (
                                  <Button
                                    asChild
                                    variant="outline"
                                    className="h-12 px-6 rounded-full border-white/20 bg-white/5 hover:bg-white/10 text-white transition-all font-semibold backdrop-blur-md"
                                  >
                                    <Link to={project.caseStudyLink} className="gap-2">
                                      Read Case Study
                                      <ArrowRight className="w-4 h-4" />
                                    </Link>
                                  </Button>
                                )}
                                {project.links?.map((link, linkIdx) => (
                                  <Button 
                                    key={linkIdx}
                                    asChild 
                                    variant="outline"
                                    className="h-12 px-6 rounded-full border-white/20 bg-white/5 hover:bg-white/10 text-white transition-all font-semibold backdrop-blur-md"
                                  >
                                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="gap-2">
                                      {link.label}
                                      <ExternalLink className="w-4 h-4" />
                                    </a>
                                  </Button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Right: Screenshots */}
                        {project.screenshots && project.screenshots.length > 0 && (
                          <div className="lg:col-span-7">
                            <h3 className="text-sm font-bold text-foreground/50 uppercase tracking-widest mb-6">Gallery</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {project.screenshots.map((screenshot, idx) => (
                                <div 
                                  key={idx} 
                                  className={`rounded-2xl overflow-hidden border border-white/10 group/img relative ${idx === 0 ? 'sm:col-span-2' : ''}`}
                                >
                                  <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 mix-blend-screen z-10" />
                                  <img 
                                    src={screenshot} 
                                    alt={`${project.title} screenshot ${idx + 1}`}
                                    loading="lazy"
                                    className="w-full h-full min-h-[200px] object-cover object-top group-hover/img:scale-105 transition-transform duration-700"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-24 text-center"
            >
              <p className="text-xl text-foreground/50 font-medium italic">
                Everything here is a work in progress. And I'm okay with that.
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

export default Projects;
