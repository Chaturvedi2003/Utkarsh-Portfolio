'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { GradientButton } from '@/components/ui/gradient-button'
import { ShootingStars } from '@/components/ui/shooting-stars'
import { Menu, X, ChevronDown, ExternalLink, Mail, Phone, MapPin, Code, Palette, Database, Globe, User, Briefcase, Send, Download, Github, Linkedin, Cpu, Eye, Shield, Rocket, Box, Search, BookOpen, FileText, Newspaper } from 'lucide-react'
import { GlowingEffect } from '@/components/ui/glowing-effect'
import { AnimatedCarousel } from '@/components/ui/logo-carousel'
import { BackgroundGradientAnimation } from '@/components/ui/background-gradient-animation'
import MegaMenu from '@/components/ui/mega-menu'
import type { MegaMenuItem } from '@/components/ui/mega-menu'

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, 50])
  const y2 = useTransform(scrollY, [0, 300], [0, -50])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' }
  ]

  const megaMenuItems: MegaMenuItem[] = [
    {
      id: 1,
      label: "About",
      subMenus: [
        {
          title: "Personal",
          items: [
            {
              label: "My Story",
              description: "Learn about my journey",
              icon: User,
            },
            {
              label: "Education",
              description: "Academic background",
              icon: BookOpen,
            },
            {
              label: "Experience",
              description: "Professional journey",
              icon: Briefcase,
            },
          ],
        },
        {
          title: "Skills",
          items: [
            {
              label: "Frontend",
              description: "React, Next.js, TypeScript",
              icon: Code,
            },
            {
              label: "Backend",
              description: "Node.js, APIs, Databases",
              icon: Database,
            },
            {
              label: "Design",
              description: "UI/UX, Figma, Prototyping",
              icon: Palette,
            },
          ],
        },
      ],
    },
    {
      id: 2,
      label: "Work",
      subMenus: [
        {
          title: "Projects",
          items: [
            {
              label: "School Web App",
              description: "Full-stack educational platform",
              icon: BookOpen,
            },
            {
              label: "LNCT Website",
              description: "College official website",
              icon: Globe,
            },
            {
              label: "Portfolio",
              description: "Personal showcase site",
              icon: User,
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Web Development",
              description: "Full-stack solutions",
              icon: Code,
            },
            {
              label: "UI/UX Design",
              description: "User-centered design",
              icon: Palette,
            },
          ],
        },
      ],
    },
    {
      id: 3,
      label: "Resources",
      subMenus: [
        {
          title: "Documents",
          items: [
            {
              label: "Resume",
              description: "Download my latest resume",
              icon: FileText,
            },
            {
              label: "Portfolio",
              description: "View my work samples",
              icon: Briefcase,
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "GitHub",
              description: "Check out my repositories",
              icon: Github,
            },
            {
              label: "LinkedIn",
              description: "Professional network",
              icon: Linkedin,
            },
            {
              label: "Email",
              description: "Get in touch directly",
              icon: Mail,
            },
          ],
        },
      ],
    },
    { id: 4, label: "Contact", link: "#contact" },
  ];

  const skills = {
    'Front-End': ['HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'WordPress'],
    'UI/UX Design': ['Figma', 'Prototyping'],
    'Back-End': ['Node.js', 'Express.js', 'API Integration'],
    'Database': ['MySQL', 'SQL Queries'],
    'Tools & Platforms': ['Git', 'GitHub', 'VS Code', 'Postman'],
    'Hosting': ['Vercel']
  }

  const projects = [
    {
      title: 'PGS Web App – School Website',
      company: 'Pratibha Global School, Indore',
      duration: 'Nov 2023 – Nov 2024',
      description: 'Built an interactive school web app, handled front-end, backend API integration, and SQL data.',
      tags: ['React.js', 'Node.js', 'MySQL', 'API Integration'],
      link: 'https://pratibha-global-school.vercel.app/'
    },
    {
      title: 'LNCT Indore Official Website',
      company: 'Lakshmi Narain College of Technology',
      duration: 'Internship Project',
      description: 'Redesign and development of LNCTIndore.com using Next.js. Created UI layouts in Figma, dynamic SEO-optimized pages, integrated real-time APIs and SQL queries.',
      tags: ['Next.js', 'Figma', 'SEO', 'SQL'],
      link: 'https://www.lnctindore.com/'
    },
    {
      title: 'Full-Stack Portfolio',
      company: 'Personal Project',
      duration: '2024',
      description: 'Modern portfolio website showcasing projects and skills with responsive design, smooth animations, and contact functionality.',
      tags: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
      link: '#'
    }
  ]

  const services = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'UI/UX Design',
      description: 'Designing intuitive and attractive user interfaces using Figma, with interactive prototypes and seamless user experiences.'
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Web Design & Development',
      description: 'Building responsive and modern websites using HTML, CSS, React.js, Next.js, and backend integration with Node.js and MySQL.'
    }
  ]

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id))
      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const handleMegaMenuClick = (item: string) => {
    // Handle navigation based on the clicked item
    const sectionMap: { [key: string]: string } = {
      'contact': 'contact',
      'my-story': 'about',
      'education': 'about',
      'experience': 'about',
      'frontend': 'skills',
      'backend': 'skills',
      'design': 'skills',
      'school-web-app': 'projects',
      'lnct-website': 'projects',
      'portfolio': 'projects',
      'web-development': 'services',
      'ui/ux-design': 'services',
    }

    const targetSection = sectionMap[item] || item
    scrollToSection(targetSection)
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Shooting Stars Background */}
      <div className="fixed inset-0 z-0">
        {/* Static stars background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15)_0%,rgba(0,0,0,0)_80%)]" />
        <div className="stars absolute inset-0" />
        
        {/* Multiple shooting star layers */}
        <ShootingStars
          starColor="#9E00FF"
          trailColor="#2EB9DF"
          minSpeed={15}
          maxSpeed={35}
          minDelay={1000}
          maxDelay={3000}
        />
        <ShootingStars
          starColor="#FF0099"
          trailColor="#FFB800"
          minSpeed={10}
          maxSpeed={25}
          minDelay={2000}
          maxDelay={4000}
        />
        <ShootingStars
          starColor="#00FF9E"
          trailColor="#00B8FF"
          minSpeed={20}
          maxSpeed={40}
          minDelay={1500}
          maxDelay={3500}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center"
              >
                <span className="text-lg font-medium text-white">Utkarsh Chaturvedi</span>
              </motion.div>

              {/* Desktop Navigation with Mega Menu */}
              <div className="hidden md:flex items-center">
                <MegaMenu 
                  items={megaMenuItems} 
                  onItemClick={handleMegaMenuClick}
                  className="mr-8"
                />
              </div>

              <GradientButton
                onClick={() => {
                  // Create a link element and trigger download
                  const link = document.createElement('a');
                  link.href = '/Utkarsh_Chaturvedi_Resume.pdf';
                  link.download = 'Utkarsh_Chaturvedi_Resume.pdf';
                  link.target = '_blank';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="hidden md:block"
              >
                Download Resume
              </GradientButton>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden bg-black/90 backdrop-blur-md"
            >
              <div className="px-4 py-2 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left py-2 text-white/80 hover:text-purple-400 transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </nav>

        {/* Home Section */}
        <section id="home" className="min-h-screen flex items-center justify-center relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl leading-[1.1] font-light text-white tracking-tight mb-4"
            >
              Building Efficient, Scalable &
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent tracking-tight">
                User-Centric Web Solutions
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl max-w-3xl leading-relaxed font-light text-gray-300 mx-auto mb-12"
            >
              Computer Science Engineering Graduate (Class of 2025) from LNCT, Indore. Passionate about full-stack development with expertise in UI/UX design, frontend frameworks, and backend API integration.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            >
              <GradientButton
                onClick={() => scrollToSection('projects')}
                className="min-w-[160px]"
              >
                Explore My Work
              </GradientButton>
              <GradientButton
                variant="variant"
                onClick={() => scrollToSection('contact')}
                className="min-w-[160px]"
              >
                Hire Me
              </GradientButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
              <ChevronDown className="w-6 h-6 text-white/60 animate-bounce" />
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                About Me
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="min-h-[14rem]"
              >
                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                      <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                          About Me
                        </h3>
                        <h2 className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                          Computer Science Engineering graduate passionate about building efficient and user-centric web solutions.
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="min-h-[14rem]"
              >
                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                      <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                          Education
                        </h3>
                        <h2 className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                          BTech in Computer Science Engineering from LNCT, Indore. Graduation Year: 2025.
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="min-h-[14rem]"
              >
                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                      <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                        <Code className="h-4 w-4" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                          Experience
                        </h3>
                        <h2 className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                          Worked on UI/UX design, frontend development, and backend API integration during internships.
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="min-h-[14rem]"
              >
                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                      <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                        <Globe className="h-4 w-4" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                          Vision
                        </h3>
                        <h2 className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                          Excited to bring adaptability and problem-solving mindset to deliver real value through innovative solutions.
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="min-h-[14rem]"
              >
                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                      <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                        <Palette className="h-4 w-4" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                          Creativity
                        </h3>
                        <h2 className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                          Passionate about creating beautiful, intuitive interfaces that provide exceptional user experiences.
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
                className="min-h-[14rem]"
              >
                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                      <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                        <Database className="h-4 w-4" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                          Full Stack
                        </h3>
                        <h2 className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                          Experienced in both frontend and backend development, with expertise in modern web technologies.
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Skills & Technologies
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(skills).map(([category, skillList], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white/5 backdrop-blur-md border-white/10 h-full">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-white flex items-center">
                        {category === 'Front-End' && <Code className="w-6 h-6 text-purple-400 mr-2" />}
                        {category === 'UI/UX Design' && <Palette className="w-6 h-6 text-pink-400 mr-2" />}
                        {category === 'Back-End' && <Database className="w-6 h-6 text-green-400 mr-2" />}
                        {category === 'Database' && <Database className="w-6 h-6 text-blue-400 mr-2" />}
                        {category === 'Tools & Platforms' && <Globe className="w-6 h-6 text-orange-400 mr-2" />}
                        {category === 'Hosting' && <Globe className="w-6 h-6 text-red-400 mr-2" />}
                        {category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {skillList.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border-purple-400/30 hover:border-purple-400/60 transition-colors"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Featured Projects
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white/5 backdrop-blur-md border-white/10 h-full hover:bg-white/10 transition-all duration-300 group">
                    <CardHeader>
                      <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl h-32 mb-4 flex items-center justify-center">
                        <div className="text-3xl text-white/70">
                          {index === 0 && '🏫'}
                          {index === 1 && '🎓'}
                          {index === 2 && '💼'}
                        </div>
                      </div>
                      <CardTitle className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-pink-400 font-medium">
                        {project.company}
                      </CardDescription>
                      <p className="text-gray-400 text-sm">{project.duration}</p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map(tag => (
                          <span key={tag} className="bg-white/10 px-2 py-1 rounded text-xs text-gray-300">{tag}</span>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black transition-all duration-300"
                        onClick={() => {
                          if (project.link && project.link !== '#') {
                            window.open(project.link, '_blank', 'noopener,noreferrer');
                          }
                        }}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Project
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Showcase Section with Background Gradient Animation */}
        <section id="technologies" className="relative">
          <BackgroundGradientAnimation
            gradientBackgroundStart="rgb(20, 20, 40)"
            gradientBackgroundEnd="rgb(40, 20, 60)"
            firstColor="138, 43, 226"
            secondColor="30, 144, 255"
            thirdColor="255, 20, 147"
            fourthColor="50, 205, 50"
            fifthColor="255, 165, 0"
            pointerColor="138, 43, 226"
            size="80%"
            blendingValue="hard-light"
            containerClassName="h-auto py-20"
            interactive={true}
          >
            <div className="relative z-50 max-w-7xl mx-auto">
              <AnimatedCarousel
                title="Technologies I Work With"
                logos={[
                  // Working logos only - no empty spots
                  '/logos/react-new.png',           // React atomic logo
                  '/logos/javascript-new.png',      // JavaScript shield logo (yellow)  
                  '/logos/html5-new.png',          // HTML5 shield logo
                  '/logos/css3-new.png',           // CSS3 shield logo
                  '/logos/sql-server.png',         // SQL Server logo
                  '/logos/github.png',             // GitHub logo
                  '/logos/wordpress.png',          // WordPress logo
                  '/logos/web.png',                // Web/Globe icon
                  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/chat-gpt%20%281%29-CjDVQ1bKwnmpJ9xbCaRLH25V5gidDn.png', // ChatGPT/OpenAI logo
                  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/database-bAbU0P1vvChbI3d9Mzsn6JAg3rETaP.png', // Database with SQL badge
                  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/java-script%20%281%29-QK5FTXqZoMMD7hXcurMDyjrRw2dVsR.png', // JavaScript shield logo (black)
                  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/letter-u-watqDVp9MseKU5xFW9nL8GlTKJxh5i.png'  // Personal U logo (Utkarsh Chaturvedi)
                ]}
                autoPlay={true}
                autoPlayInterval={2500}
                itemsPerViewMobile={3}
                itemsPerViewDesktop={4}
                logoContainerWidth="w-32"
                logoContainerHeight="h-24"
                logoImageWidth="w-auto"
                logoImageHeight="h-16"
                padding="py-20"
                titleClassName="text-white bg-gradient-to-r from-white/90 to-white/60 bg-clip-text text-transparent drop-shadow-2xl"
                logoClassName="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20"
              />
            </div>
          </BackgroundGradientAnimation>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Services
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-white/5 backdrop-blur-md border-white/10 h-full hover:bg-white/10 transition-all duration-300 group">
                    <CardHeader>
                      <div className="flex items-center mb-4">
                        <div className="p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg mr-4 group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300">
                          <div className="text-purple-400 group-hover:text-white transition-colors">
                            {service.icon}
                          </div>
                        </div>
                        <CardTitle className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                          {service.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300 leading-relaxed">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Get In Touch
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Ready to bring your ideas to life? Let's discuss your next project.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white/5 backdrop-blur-md border-white/10">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-white mb-6">
                      Contact Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center">
                      <Phone className="w-6 h-6 text-purple-400 mr-4" />
                      <div>
                        <p className="text-white font-medium">Phone</p>
                        <p className="text-gray-300">6261808181</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="w-6 h-6 text-pink-400 mr-4" />
                      <div>
                        <p className="text-white font-medium">Email</p>
                        <p className="text-gray-300">chaturvediutkarsh2003@gmail.com</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-6 h-6 text-green-400 mr-4" />
                      <div>
                        <p className="text-white font-medium">Location</p>
                        <p className="text-gray-300">Indore, India</p>
                      </div>
                    </div>
                    
                    <div className="pt-6">
                      <GradientButton 
                        onClick={() => {
                          // Create a link element and trigger download
                          const link = document.createElement('a');
                          link.href = '/Utkarsh_Chaturvedi_Resume.pdf';
                          link.download = 'Utkarsh_Chaturvedi_Resume.pdf';
                          link.target = '_blank';
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}
                        className="w-full"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download Resume
                      </GradientButton>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white/5 backdrop-blur-md border-white/10">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-white mb-6">
                      Send a Message
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Input
                            placeholder="Your Name"
                            className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-400"
                          />
                        </div>
                        <div>
                          <Input
                            type="email"
                            placeholder="Your Email"
                            className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-400"
                          />
                        </div>
                      </div>
                      <div>
                        <Input
                          placeholder="Subject"
                          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-400"
                          />
                      </div>
                      <div>
                        <Textarea
                          placeholder="Your Message"
                          rows={5}
                          className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-400 resize-none"
                        />
                      </div>
                      <GradientButton type="submit" className="w-full">
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </GradientButton>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 border-t border-white/10 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="min-h-[14rem]"
              >
                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                      <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                          Utkarsh Chaturvedi
                        </h3>
                        <h2 className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                          Full Stack Developer passionate about creating efficient, scalable & user-centric web solutions.
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
                className="min-h-[14rem]"
              >
                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                      <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                          Contact Info
                        </h3>
                        <div className="space-y-2">
                          <p className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                            chaturvediutkarsh2003@gmail.com
                          </p>
                          <p className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                            +91 6261808181
                          </p>
                          <p className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                            Indore, India
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="min-h-[14rem]"
              >
                <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                      <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
                        <Github className="h-4 w-4" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                          Connect
                        </h3>
                        <div className="flex gap-4">
                          <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                            <Github className="w-5 h-5" />
                          </button>
                          <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                            <Linkedin className="w-5 h-5" />
                          </button>
                          <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                            <Mail className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 text-center">
              <p className="text-gray-400">
                © 2025 Utkarsh Chaturvedi. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        .stars {
          background-image: 
            radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 50px 160px, #ddd, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 90px 40px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 130px 80px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 160px 120px, #ddd, rgba(0,0,0,0));
          background-repeat: repeat;
          background-size: 200px 200px;
          animation: twinkle 5s ease-in-out infinite;
          opacity: 0.5;
        }
        @keyframes twinkle {
          0% { opacity: 0.5; }
          50% { opacity: 0.8; }
          100% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}
