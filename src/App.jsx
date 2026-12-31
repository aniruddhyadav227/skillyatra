import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  Clock3,
  Code2,
  GraduationCap,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react'
import './App.css'

const courses = [
  {
    title: 'Web Development',
    category: 'Development',
    lessons: 18,
    level: 'Beginner',
    duration: '6 weeks',
    accent: '#5b5ce2',
  },
  {
    title: 'UI/UX Design',
    category: 'Design',
    lessons: 14,
    level: 'Beginner',
    duration: '4 weeks',
    accent: '#f07b52',
  },
  {
    title: 'Data Analytics',
    category: 'Data',
    lessons: 20,
    level: 'Intermediate',
    duration: '8 weeks',
    accent: '#25a67a',
  },
]

const internships = [
  { role: 'Frontend Developer', company: 'Nova Labs', location: 'Remote', type: 'Virtual', duration: '8 weeks' },
  { role: 'Digital Marketing Intern', company: 'Growbridge', location: 'Remote', type: 'Virtual', duration: '6 weeks' },
]

function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedInternship, setSelectedInternship] = useState(null)
  const [applied, setApplied] = useState(false)

  const visibleCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesFilter = activeFilter === 'All' || course.category === activeFilter
      const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase())
      return matchesFilter && matchesSearch
    })
  }, [activeFilter, search])

  const applyForInternship = () => {
    setApplied(true)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="SkillYatra home">
          <span className="brand-mark"><GraduationCap size={22} strokeWidth={2.4} /></span>
          <span>SkillYatra</span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a href="#courses" onClick={() => setMenuOpen(false)}>Courses</a>
          <a href="#internships" onClick={() => setMenuOpen(false)}>Internships</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>

        <div className="nav-actions">
          <button className="text-button">Log in</button>
          <button className="primary-button small">Get started <ArrowRight size={16} /></button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={15} /> Learn. Build. Get certified.</div>
            <h1>Build real skills.<br /><span>Shape your future.</span></h1>
            <p>Master practical skills through free courses and earn experience with verified virtual internships.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#courses">Explore courses <ArrowRight size={18} /></a>
              <a className="secondary-button" href="#internships">Browse internships</a>
            </div>
            <div className="trust-row">
              <div className="avatar-stack" aria-hidden="true">
                <span>AK</span><span>RM</span><span>SP</span>
              </div>
              <div>
                <div className="rating"><Star size={14} fill="currentColor" /> 4.9 learner rating</div>
                <small>Trusted by 12,000+ learners</small>
              </div>
            </div>
          </div>

          <div className="hero-art" aria-label="Learning progress preview">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="learning-card">
              <div className="card-top">
                <div>
                  <span className="muted-label">MY LEARNING</span>
                  <h3>Frontend Basics</h3>
                </div>
                <div className="progress-ring">68%</div>
              </div>
              <div className="lesson-row active">
                <span className="lesson-check"><Check size={14} /></span>
                <div><strong>HTML & CSS</strong><small>Completed</small></div>
              </div>
              <div className="lesson-row">
                <span className="lesson-number">02</span>
                <div><strong>JavaScript Logic</strong><small>8 of 12 lessons</small></div>
              </div>
              <div className="lesson-row">
                <span className="lesson-number">03</span>
                <div><strong>React Fundamentals</strong><small>Up next</small></div>
              </div>
            </div>
            <div className="certificate-float">
              <div className="certificate-icon"><Award size={24} /></div>
              <div><strong>Certificate earned!</strong><small>Frontend Basics</small></div>
            </div>
          </div>
        </section>

        <section className="stats-strip" aria-label="Platform statistics">
          <div><strong>120+</strong><span>Free courses</span></div>
          <div><strong>45+</strong><span>Internship partners</span></div>
          <div><strong>12K+</strong><span>Active learners</span></div>
          <div><strong>98%</strong><span>Certificate valid</span></div>
        </section>

        <section className="courses-section" id="courses">
          <div className="section-heading">
            <div>
              <span className="section-kicker">EXPLORE COURSES</span>
              <h2>Popular learning paths</h2>
            </div>
            <a href="#courses" className="view-all">View all courses <ArrowRight size={16} /></a>
          </div>

          <div className="course-toolbar">
            <div className="filters" role="group" aria-label="Course categories">
              {['All', 'Development', 'Design', 'Data'].map((filter) => (
                <button
                  key={filter}
                  className={activeFilter === filter ? 'filter active' : 'filter'}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <label className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search courses"
                aria-label="Search courses"
              />
            </label>
          </div>

          <div className="course-grid">
            {visibleCourses.map((course) => (
              <article className="course-card" key={course.title}>
                <div className="course-cover" style={{ '--course-accent': course.accent }}>
                  <div className="cover-pattern"></div>
                  <Code2 size={38} />
                  <span>{course.category}</span>
                </div>
                <div className="course-body">
                  <div className="course-meta">
                    <span><Clock3 size={14} /> {course.duration}</span>
                    <span>{course.level}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.lessons} practical lessons · Free certificate</p>
                  <button className="course-link">Start learning <ArrowRight size={16} /></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="internships-section" id="internships">
          <div className="internship-copy">
            <span className="section-kicker">VIRTUAL INTERNSHIPS</span>
            <h2>Turn knowledge into real experience</h2>
            <p>Work on guided projects, submit your work, and earn a verified experience certificate.</p>
            <div className="feature-list">
              <div><span><BriefcaseBusiness size={18} /></span><p><strong>Real projects</strong><small>Complete work used in practical scenarios</small></p></div>
              <div><span><Users size={18} /></span><p><strong>Expert feedback</strong><small>Get review and direction from mentors</small></p></div>
              <div><span><ShieldCheck size={18} /></span><p><strong>Verified certificate</strong><small>Shareable proof of your experience</small></p></div>
            </div>
          </div>

          <div className="internship-list">
            {internships.map((internship) => (
              <article className="internship-card" key={internship.role}>
                <div className="company-logo">{internship.company.charAt(0)}</div>
                <div className="internship-info">
                  <h3>{internship.role}</h3>
                  <p>{internship.company} · {internship.location}</p>
                  <div><span>{internship.type}</span><span>{internship.duration}</span></div>
                </div>
                <button onClick={() => { setSelectedInternship(internship); setApplied(false) }} aria-label={`View ${internship.role}`}>
                  <ArrowRight size={19} />
                </button>
              </article>
            ))}
            <a className="all-opportunities" href="#internships">View all opportunities <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <span className="section-kicker">HOW IT WORKS</span>
          <h2>From learner to skilled professional</h2>
          <div className="steps">
            <div><span className="step-number">01</span><div className="step-icon"><GraduationCap /></div><h3>Choose a course</h3><p>Find a free learning path that matches your goal.</p></div>
            <div><span className="step-number">02</span><div className="step-icon"><Code2 /></div><h3>Complete projects</h3><p>Build practical skills with hands-on assignments.</p></div>
            <div><span className="step-number">03</span><div className="step-icon"><Award /></div><h3>Earn & grow</h3><p>Get certified and apply for virtual internships.</p></div>
          </div>
        </section>

        <section className="cta-section" id="about">
          <div>
            <span>START YOUR JOURNEY</span>
            <h2>Ready to learn something valuable?</h2>
          </div>
          <a className="cta-button" href="#courses">Start learning for free <ArrowRight size={18} /></a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top"><span className="brand-mark"><GraduationCap size={20} /></span><span>SkillYatra</span></a>
        <p>Learn freely. Grow confidently.</p>
        <span>© 2026 SkillYatra</span>
      </footer>

      {selectedInternship && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedInternship(null)
        }}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" onClick={() => setSelectedInternship(null)} aria-label="Close"><X size={20} /></button>
            <div className="company-logo modal-logo">{selectedInternship.company.charAt(0)}</div>
            <span className="section-kicker">VIRTUAL INTERNSHIP</span>
            <h2 id="modal-title">{selectedInternship.role}</h2>
            <p>{selectedInternship.company} · {selectedInternship.location} · {selectedInternship.duration}</p>
            {applied ? (
              <div className="success-message"><span><Check size={20} /></span><div><strong>Application submitted</strong><small>You can track its status in your dashboard.</small></div></div>
            ) : (
              <>
                <div className="modal-details"><span>Project-based</span><span>Mentor support</span><span>Certificate</span></div>
                <button className="primary-button modal-action" onClick={applyForInternship}>Apply for free <ArrowRight size={18} /></button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
