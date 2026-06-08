import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, PerspectiveCamera, Text } from '@react-three/drei'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  ArrowDown,
  ArrowRight,
  Atom,
  Boxes,
  BrainCircuit,
  Braces,
  Code2,
  Database,
  ExternalLink,
  GitBranch,
  Layers3,
  Mail,
  Menu,
  Network,
  Paintbrush,
  Rocket,
  Send,
  ServerCog,
  Sparkles,
  Terminal,
  Wrench,
  X,
} from 'lucide-react'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import './styles/global.css'

gsap.registerPlugin(ScrollTrigger)

const navItems = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact']
const typingRoles = ['React Developer', 'MERN Stack Engineer', 'Frontend Enthusiast', 'Problem Solver']

const aboutCards = [
  {
    icon: Code2,
    title: 'Clean Product Engineering',
    text: 'I enjoy turning rough ideas into responsive, maintainable interfaces that feel quick, clear, and intentional.',
  },
  {
    icon: BrainCircuit,
    title: 'Problem Solving Mindset',
    text: 'I break complex product flows into focused systems, then keep iterating until the user experience feels obvious.',
  },
  {
    icon: Sparkles,
    title: 'Always Learning',
    text: 'I stay close to modern frontend patterns, backend fundamentals, animation, and practical deployment workflows.',
  },
]

const skills = [
  { title: 'Frontend', icon: Layers3, items: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind'] },
  { title: 'Backend', icon: ServerCog, items: ['Node.js', 'Express', 'MongoDB', 'Firebase'] },
  { title: 'Tools', icon: Wrench, items: ['Git', 'Docker', 'Figma', 'Postman'] },
]

const timeline = [
  {
    role: 'Frontend Developer',
    company: 'Company XYZ',
    period: '2024 - Present',
    text: 'Building polished React interfaces, reusable UI systems, and animated product experiences.',
  },
  {
    role: 'MERN Intern',
    company: 'Company ABC',
    period: '2023 - 2024',
    text: 'Shipped dashboard features, REST API integrations, authentication flows, and MongoDB-backed modules.',
  },
]

const projects = [
  {
    title: 'AI SaaS Platform',
    description: 'A premium SaaS command center with AI workflows, billing-ready UI patterns, and analytics views.',
    stack: ['React', 'Node', 'MongoDB'],
    accent: 'cyan',
  },
  {
    title: 'Ecommerce Dashboard',
    description: 'A fast admin interface for products, revenue, inventory, and customer support operations.',
    stack: ['Next.js', 'Charts', 'Firebase'],
    accent: 'violet',
  },
  {
    title: '3D Portfolio Website',
    description: 'A cinematic personal site combining React Three Fiber scenes with smooth scroll storytelling.',
    stack: ['R3F', 'GSAP', 'Framer'],
    accent: 'blue',
  },
  {
    title: 'Chat Application',
    description: 'Realtime messaging with rooms, typing states, clean auth, and mobile-first conversation UI.',
    stack: ['Socket.io', 'Express', 'React'],
    accent: 'teal',
  },
]

const contactLinks = [
  { label: 'Email', value: 'uday.dev@example.com', icon: Mail, href: 'mailto:uday.dev@example.com' },
  { label: 'Github', value: 'github.com/uday-dev', icon: GitBranch, href: 'https://github.com/' },
  { label: 'LinkedIn', value: 'linkedin.com/in/uday-dev', icon: Network, href: 'https://linkedin.com/' },
]

const techGlyphs = [Atom, Boxes, Rocket, Database, Paintbrush, Terminal]

function LoadingScreen() {
  return (
    <motion.div className="loading-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.55 }}>
      <div className="loader-card">
        <Terminal size={28} />
        <p>Loading developer environment...</p>
        <div className="loader-track">
          <motion.span initial={{ width: '8%' }} animate={{ width: '100%' }} transition={{ duration: 1.45, ease: 'easeInOut' }} />
        </div>
      </div>
    </motion.div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observers = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean)
      .map((section) => {
        const observer = new IntersectionObserver(
          ([entry]) => entry.isIntersecting && setActive(section.id),
          { rootMargin: '-38% 0px -55% 0px' },
        )
        observer.observe(section)
        return observer
      })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [])

  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Uday portfolio home">
        <span><Braces size={19} /></span>
        Uday.dev
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => {
          const id = item.toLowerCase()
          return <a className={active === id ? 'active' : undefined} href={`#${id}`} key={id}>{item}</a>
        })}
      </nav>
      <button className="icon-button mobile-trigger" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {navItems.map((item) => <a href={`#${item.toLowerCase()}`} key={item} onClick={() => setOpen(false)}>{item}</a>)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Particles() {
  const ref = useRef()
  const positions = useMemo(() => {
    const points = new Float32Array(390 * 3)
    for (let i = 0; i < points.length; i += 3) {
      const seed = i + 1
      const x = Math.sin(seed * 12.9898) * 43758.5453
      const y = Math.sin(seed * 78.233) * 12345.6789
      const z = Math.sin(seed * 39.425) * 24680.1357
      points[i] = ((x - Math.floor(x)) - 0.5) * 9
      points[i + 1] = ((y - Math.floor(y)) - 0.5) * 5
      points[i + 2] = ((z - Math.floor(z)) - 0.5) * 7
    }
    return points
  }, [])

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.025
    ref.current.rotation.x += delta * 0.01
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#67e8f9" transparent opacity={0.45} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function WorkspaceObjects() {
  const codeLines = ['const app = build()', '<Canvas />', 'npm run ship', 'api.status: 200']
  const symbols = ['React', 'Node', 'DB', 'UI']

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.28}>
        <group position={[0, 0.35, 0]}>
          <mesh>
            <boxGeometry args={[2.45, 1.42, 0.1]} />
            <meshStandardMaterial color="#111827" metalness={0.45} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.057]}>
            <boxGeometry args={[2.18, 1.16, 0.025]} />
            <meshStandardMaterial color="#07111f" emissive="#0ea5e9" emissiveIntensity={0.35} />
          </mesh>
          {codeLines.map((line, index) => (
            <Text color={index % 2 ? '#c4b5fd' : '#67e8f9'} fontSize={0.07} key={line} maxWidth={1.7} position={[-0.78, 0.36 - index * 0.19, 0.084]}>
              {line}
            </Text>
          ))}
          <mesh position={[0, -0.88, 0]}>
            <boxGeometry args={[0.16, 0.56, 0.1]} />
            <meshStandardMaterial color="#1f2937" metalness={0.6} roughness={0.28} />
          </mesh>
          <mesh position={[0, -1.18, 0]}>
            <boxGeometry args={[0.86, 0.12, 0.42]} />
            <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.25} />
          </mesh>
        </group>
      </Float>
      <Float speed={1.25} rotationIntensity={0.1} floatIntensity={0.18}>
        <group position={[0.9, -1.06, 0.42]} rotation={[0.2, -0.42, 0]}>
          <mesh>
            <boxGeometry args={[1.38, 0.08, 0.86]} />
            <meshStandardMaterial color="#263244" metalness={0.75} roughness={0.23} />
          </mesh>
          <mesh position={[0, 0.42, -0.38]} rotation={[-1.1, 0, 0]}>
            <boxGeometry args={[1.28, 0.72, 0.055]} />
            <meshStandardMaterial color="#0f172a" emissive="#7c3aed" emissiveIntensity={0.25} />
          </mesh>
          <mesh position={[0, 0.055, 0.05]}>
            <boxGeometry args={[1.05, 0.018, 0.48]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.45} />
          </mesh>
        </group>
      </Float>
      {symbols.map((symbol, index) => (
        <Float key={symbol} speed={1 + index * 0.12} floatIntensity={0.5} rotationIntensity={0.35}>
          <Text color={index % 2 ? '#a78bfa' : '#67e8f9'} fontSize={0.16} outlineColor="#020617" outlineWidth={0.006} position={[-1.9 + index * 1.2, 1.28 + Math.sin(index) * 0.28, -0.2 - index * 0.18]}>
            {symbol}
          </Text>
        </Float>
      ))}
    </group>
  )
}

function SceneRig() {
  const rig = useRef()

  useFrame(({ mouse }, delta) => {
    rig.current.rotation.y += (mouse.x * 0.16 - rig.current.rotation.y) * delta * 2
    rig.current.rotation.x += (-mouse.y * 0.08 - rig.current.rotation.x) * delta * 2
  })

  return (
    <group ref={rig}>
      <WorkspaceObjects />
      <Particles />
    </group>
  )
}

function HeroScene() {
  return (
    <Canvas dpr={[1, 1.75]} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <PerspectiveCamera makeDefault position={[0, 0.15, 5.1]} fov={42} />
      <ambientLight intensity={0.6} />
      <pointLight position={[2.5, 2.5, 2.5]} intensity={5} color="#38bdf8" />
      <pointLight position={[-3, 1.5, -1]} intensity={3.5} color="#a78bfa" />
      <spotLight position={[0, 4, 3]} angle={0.38} penumbra={0.8} intensity={3} color="#ffffff" />
      <Suspense fallback={null}>
        <SceneRig />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  )
}

function ButtonLink({ href, children, variant = 'primary', icon: Icon = ArrowRight }) {
  return (
    <a className={`button-link ${variant}`} href={href}>
      {children}
      <Icon size={18} />
    </a>
  )
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section className="section-shell" id={id}>
      <div className="section-heading" data-reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}

function ProjectArt({ accent }) {
  return (
    <div className={`project-art ${accent}`}>
      <div className="window-bar"><span /><span /><span /></div>
      <div className="art-grid"><span /><span /><span /><span /></div>
      <div className="art-code"><i /><i /><i /></div>
    </div>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1750)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % typingRoles.length)
    }, 2200)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    if (isLoading) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 82%' },
          },
        )
      })
    })

    return () => ctx.revert()
  }, [isLoading])

  return (
    <>
      <AnimatePresence mode="wait">{isLoading && <LoadingScreen key="loader" />}</AnimatePresence>
      <motion.div className="site-shell" initial={{ opacity: 0 }} animate={{ opacity: isLoading ? 0 : 1 }} transition={{ duration: 0.7 }}>
        <Navbar />
        <main>
          <section className="hero-section" id="home">
            <div className="hero-grid">
              <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.85 }}>
                <p className="eyebrow">Developer Workspace / Coding Universe</p>
                <h1>Hi, I'm Uday<span>Full Stack Developer</span></h1>
                <div className="typing-line" aria-live="polite"><span>{typingRoles[roleIndex]}</span></div>
                <p className="hero-description">I build scalable, modern and visually engaging web experiences.</p>
                <div className="hero-actions">
                  <ButtonLink href="#projects" icon={Rocket}>View Projects</ButtonLink>
                  <ButtonLink href="#contact" icon={Mail} variant="secondary">Contact Me</ButtonLink>
                </div>
              </motion.div>

              <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 2 }}>
                <div className="scene-frame">
                  <Suspense fallback={<div className="scene-loading">Initializing scene...</div>}>
                    <HeroScene />
                  </Suspense>
                </div>
                <div className="floating-panel panel-a"><span>build</span><strong>97%</strong></div>
                <div className="floating-panel panel-b"><span>api</span><strong>200 OK</strong></div>
              </motion.div>
            </div>
            <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><ArrowDown size={18} /></a>
          </section>

          <Section id="about" eyebrow="About Uday" title="A developer who thinks in systems, pixels, and outcomes.">
            <div className="about-layout" data-reveal>
              <div className="about-console glass-panel">
                <div className="console-dots"><span /><span /><span /></div>
                <p className="console-line"><span>uday.profile</span> = {'{'}</p>
                <p>focus: "full-stack products",</p>
                <p>craft: "clean interfaces + reliable systems",</p>
                <p>mindset: "ship, learn, refine"</p>
                <p>{'}'}</p>
              </div>
              <div className="about-cards">
                {aboutCards.map((card) => {
                  const Icon = card.icon
                  return (
                    <motion.article className="info-card glass-panel" key={card.title} whileHover={{ y: -8, scale: 1.01 }}>
                      <div className="card-icon"><Icon size={22} /></div>
                      <h3>{card.title}</h3>
                      <p>{card.text}</p>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </Section>

          <Section id="skills" eyebrow="Technical Stack" title="Modern tools for polished, scalable products.">
            <div className="skills-wrap" data-reveal>
              <div className="skill-glyphs" aria-hidden="true">
                {techGlyphs.map((Icon, index) => (
                  <motion.span key={index} animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }} transition={{ duration: 3.2 + index * 0.25, repeat: Infinity, ease: 'easeInOut' }}>
                    <Icon size={18} />
                  </motion.span>
                ))}
              </div>
              <div className="skills-grid">
                {skills.map((group) => {
                  const Icon = group.icon
                  return (
                    <motion.article className="skill-card glass-panel" key={group.title} whileHover={{ y: -8 }}>
                      <div className="skill-card-head"><div className="card-icon"><Icon size={22} /></div><h3>{group.title}</h3></div>
                      <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </Section>

          <Section id="experience" eyebrow="Experience" title="Momentum through product work, internships, and focused practice.">
            <div className="timeline" data-reveal>
              {timeline.map((item) => (
                <article className="timeline-item" key={`${item.role}-${item.company}`}>
                  <div className="timeline-marker" />
                  <div className="timeline-card glass-panel">
                    <span>{item.period}</span>
                    <h3>{item.role}</h3>
                    <strong>{item.company}</strong>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <Section id="projects" eyebrow="Selected Work" title="Premium builds with practical engineering underneath.">
            <div className="projects-grid" data-reveal>
              {projects.map((project) => (
                <motion.article className="project-card glass-panel" key={project.title} whileHover={{ y: -9 }}>
                  <ProjectArt accent={project.accent} />
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                    <div className="project-actions">
                      <a href="https://github.com/" target="_blank" rel="noreferrer"><GitBranch size={17} /> Github</a>
                      <a href="https://example.com/" target="_blank" rel="noreferrer"><ExternalLink size={17} /> Live Demo</a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </Section>

          <Section id="contact" eyebrow="Contact" title="Open a channel and start the next build.">
            <div className="contact-grid" data-reveal>
              <div className="terminal-card glass-panel">
                <div className="console-dots"><span /><span /><span /></div>
                <p className="terminal-command">&gt; connect --developer</p>
                {contactLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <a href={link.href} key={link.label} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                      <Icon size={18} />
                      <span>{link.label}</span>
                      <strong>{link.value}</strong>
                    </a>
                  )
                })}
              </div>
              <form className="contact-form glass-panel">
                <label>Name<input type="text" placeholder="Your name" /></label>
                <label>Email<input type="email" placeholder="you@example.com" /></label>
                <label>Message<textarea rows="5" placeholder="Tell me about the project..." /></label>
                <button type="button">Send Message<Send size={18} /></button>
              </form>
            </div>
          </Section>
        </main>
      </motion.div>
    </>
  )
}

export default App
