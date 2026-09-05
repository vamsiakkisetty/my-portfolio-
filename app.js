/* Portfolio interface built with React, HTML, CSS, and JavaScript only. */
const { useEffect, useState } = React;
const h = React.createElement;

const projects = [
  { image: 'assets/login.png', title: 'Secure sign in', text: 'Role-based access for students, faculty, and HOD administrators.' },
  { image: 'assets/student-dashboard.png', title: 'Student dashboard', text: 'A clear overview of subject progress, attendance, and absences.' },
  { image: 'assets/faculty-dashboard.png', title: 'Faculty workspace', text: 'Daily schedule and attendance status for faculty members.' },
  { image: 'assets/hod-dashboard.png', title: 'HOD dashboard', text: 'Department-level overview for classes, faculty, and student attendance.' },
  { image: 'assets/management.png', title: 'Management tools', text: 'Timetable, faculty, class teacher, and attendance controls in one place.' },
];

function App() {
  const [selected, setSelected] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const move = (event) => {
      document.documentElement.style.setProperty('--mouse-x', `${event.clientX / window.innerWidth}`);
      document.documentElement.style.setProperty('--mouse-y', `${event.clientY / window.innerHeight}`);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navigate = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); closeMenu(); };

  return h('main', { className: 'site-shell' },
    h('div', { className: 'ambient ambient-one' }), h('div', { className: 'ambient ambient-two' }),
    h('nav', { className: 'nav glass' },
      h('button', { className: 'brand', onClick: () => navigate('home'), 'aria-label': 'Go to home' }, 'AKKISETTY VAMSI'),
      h('button', { className: 'menu-toggle', onClick: () => setMenuOpen(!menuOpen), 'aria-label': 'Open menu' }, menuOpen ? '×' : '☰'),
      h('div', { className: `nav-links ${menuOpen ? 'open' : ''}` },
        ['Home', 'About', 'Project', 'Contact'].map(label => h('button', { key: label, onClick: () => navigate(label.toLowerCase()) }, label))
      )
    ),
    h('section', { id: 'home', className: 'hero section' },
      h('div', { className: 'hero-copy reveal' },
        h('p', { className: 'eyebrow' }, '✦ AVAILABLE FOR OPPORTUNITIES'),
        h('h1', null, 'Building useful', h('span', null, ' digital'), h('br'), 'experiences.'),
        h('p', { className: 'intro' }, 'Hi, I’m Akkisetty Vamsi — an aspiring Python Full Stack Developer based in Tirupati.'),
        h('div', { className: 'hero-actions' }, h('button', { className: 'primary', onClick: () => navigate('project') }, 'Explore my work', h('span', null, '↗')), h('button', { className: 'text-button', onClick: () => navigate('contact') }, 'Let’s connect →')),
        h('div', { className: 'skills-row' }, ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Django', 'SQL'].map(skill => h('span', { key: skill }, skill)) )
      ),
      h('div', { className: 'hero-art reveal' },
        h('div', { className: 'orbital-ring ring-one' }), h('div', { className: 'orbital-ring ring-two' }),
        h('div', { className: 'profile-card' },
          h('div', { className: 'photo-wrap' }, h('img', { src: 'assets/vamsi.jpg', alt: 'Akkisetty Vamsi' })),
          h('div', { className: 'card-caption' }, h('span', null, 'PYTHON'), h('strong', null, 'FULL STACK'), h('span', null, 'DEVELOPER'))
        ),
        h('div', { className: 'float-tag tag-top' }, '✦ React UI'), h('div', { className: 'float-tag tag-bottom' }, '● Tirupati, IN')
      )
    ),
    h('section', { id: 'about', className: 'section about' },
      h('div', { className: 'section-label' }, '01 / ABOUT ME'),
      h('div', { className: 'about-grid' },
        h('h2', null, 'Curious mind.', h('br'), h('em', null, 'Practical builder.')),
        h('div', null, h('p', null, 'I am a B.Tech Computer Science and Engineering student with a strong interest in web development. I enjoy turning ideas into responsive, useful applications.'), h('p', null, 'My current focus is building full-stack web applications with Python and Django, while continually improving my frontend skills.'))
      ),
      h('div', { className: 'info-cards' },
        h('article', { className: 'glass info-card' }, h('small', null, 'EDUCATION'), h('h3', null, 'B.Tech / CSE'), h('p', null, 'Sir Venkateswara Perumal College of Engineering and Technology'), h('span', null, 'Expected 2029')),
        h('article', { className: 'glass info-card' }, h('small', null, 'TOOLKIT'), h('h3', null, 'Full-stack foundations'), h('p', null, 'HTML5 · CSS3 · JavaScript ES6 · Python · Django · SQL · Bootstrap · Sass'))
      )
    ),
    h('section', { id: 'project', className: 'section project-section' },
      h('div', { className: 'section-label' }, '02 / FEATURED PROJECT'),
      h('div', { className: 'project-heading' }, h('h2', null, 'Smart Attendance', h('em', null, ' System.')), h('p', null, 'A role-based attendance management platform for students, faculty, and department administrators.')),
      h('div', { className: 'project-stage' },
        h('div', { className: 'screen-frame' }, h('img', { src: projects[selected].image, alt: projects[selected].title })),
        h('aside', { className: 'project-panel glass' }, h('span', { className: 'project-number' }, `0${selected + 1} / 0${projects.length}`), h('h3', null, projects[selected].title), h('p', null, projects[selected].text), h('div', { className: 'arrows' }, h('button', { onClick: () => setSelected((selected + projects.length - 1) % projects.length), 'aria-label': 'Previous image' }, '←'), h('button', { onClick: () => setSelected((selected + 1) % projects.length), 'aria-label': 'Next image' }, '→')))
      ),
      h('div', { className: 'tech-line' }, ['HTML5', 'CSS3', 'JavaScript (ES6)', 'Python', 'Django', 'SQL', 'Bootstrap'].map(item => h('span', { key: item }, item)))
    ),
    h('section', { id: 'contact', className: 'section contact' },
      h('div', { className: 'contact-card glass' }, h('p', { className: 'eyebrow' }, '03 / GET IN TOUCH'), h('h2', null, 'Have an idea?', h('br'), h('em', null, 'Let’s build it.')), h('a', { className: 'email', href: 'mailto:vamsiakkisetty516@gmail.com' }, 'vamsiakkisetty516@gmail.com ↗'), h('div', { className: 'contact-bottom' }, h('span', null, 'TIRUPATI, INDIA'), h('a', { href: 'https://www.linkedin.com/in/vamsi-akkisetty-08bb02382/', target: '_blank', rel: 'noreferrer' }, 'LinkedIn ↗')))
    ),
    h('footer', null, '© 2026 AKKISETTY VAMSI · DESIGNED & BUILT WITH REACT')
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));
