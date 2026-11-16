import { mountMinesweeper } from '../ui/apps/minesweeper';
import { mountPaint } from '../ui/apps/paint';

export interface DesktopIcon {
  id: string;
  title: string;
  icon: string;
  component: string;
}

export const desktopIcons: DesktopIcon[] = [
  {
    id: 'about',
    title: 'About Me',
    icon: '/assets/icons/about.webp',
    component: 'about-window'
  },
  {
    id: 'resume',
    title: 'My Resume',
    icon: '/assets/icons/resume.webp',
    component: 'resume-window'
  },
  {
    id: 'publications',
    title: 'Publications',
    icon: '/assets/icons/publications.svg',
    component: 'publications-window'
  },
  {
    id: 'contact',
    title: 'Contact Me',
    icon: '/assets/icons/contact.webp',
    component: 'contact-window'
  },
  {
    id: 'paint',
    title: 'Paint',
    icon: '/assets/icons/paint.svg',
    component: 'paint-window'
  },
  {
    id: 'minesweeper',
    title: 'Minesweeper',
    icon: '/assets/icons/minesweeper.svg',
    component: 'minesweeper-window'
  },
  {
    id: 'fun',
    title: 'Fun Surprise!',
    icon: '/assets/icons/fun.svg',
    component: 'fun-window'
  }
];

const dogPhotos = [
  '/assets/dogs/dog-1.jpeg',
  '/assets/dogs/dog-2.jpeg',
  '/assets/dogs/dog-3.jpeg',
  '/assets/dogs/dog-4.jpeg',
  '/assets/dogs/dog-5.jpeg',
  '/assets/dogs/dog-6.jpeg',
  '/assets/dogs/dog-7.jpeg'
];

const dogGallery = dogPhotos
  .map(
    (src, i) => `
        <div class="dog-tile" data-src="${src}" tabindex="0">
          <div class="dog-thumb"><img src="${src}" loading="lazy" alt="Dog photo ${i + 1}" /></div>
          <span>DSC_000${i + 1}.JPG</span>
        </div>`
  )
  .join('');

const publications = [
  {
    title: 'Optimization of a micro-scale air-liquid-interface model of human proximal airway epithelium for moderate throughput drug screening for SARS-CoV-2',
    venue: 'Respiratory Research',
    year: '2025',
    type: 'Journal article',
    url: 'https://link.springer.com/article/10.1186/s12931-025-03095-y'
  },
  {
    title: 'High Throughput Screening with a Primary Human Mucociliary Airway Model Identifies a Small Molecule with Anti-SARS-CoV-2 Activity',
    venue: 'bioRxiv',
    year: '2024',
    type: 'Preprint',
    url: 'https://www.biorxiv.org/content/10.1101/2024.05.09.593388v1'
  },
  {
    title: 'Antiviral drug screen identifies DNA-damage response inhibitor as potent blocker of SARS-CoV-2 replication',
    venue: 'Cell Reports',
    year: '2021',
    type: 'Journal article',
    url: 'https://www.cell.com/cell-reports/fulltext/S2211-1247(21)00254-0'
  },
  {
    title: 'Commercial immunoglobulin products contain cross-reactive but not neutralizing antibodies against SARS-CoV-2',
    venue: 'Journal of Allergy and Clinical Immunology',
    year: '2021',
    type: 'Journal article',
    url: 'https://www.jacionline.org/article/S0091-6749(20)31765-6/fulltext'
  },
  {
    title: 'An activation-based high throughput screen identifies caspase-10 inhibitors',
    venue: 'bioRxiv',
    year: '2024',
    type: 'Preprint',
    url: 'https://www.biorxiv.org/content/10.1101/2024.12.15.625925v1'
  }
];

const publicationShortcuts = publications
  .map(
    (publication, i) => `
        <a class="publication-shortcut" href="${publication.url}" target="_blank" rel="noopener" aria-label="Open ${publication.title}">
          <span class="publication-doc-icon" aria-hidden="true"></span>
          <span class="publication-copy">
            <span class="publication-title">${publication.title}</span>
            <span class="publication-meta">${publication.venue} &middot; ${publication.year} &middot; ${publication.type}</span>
            <span class="publication-file">Publication_${String(i + 1).padStart(2, '0')}.url</span>
          </span>
        </a>`
  )
  .join('');

export interface AppData {
  title: string;
  icon?: string;
  content: string;
  mount?: (root: HTMLElement) => void | (() => void);
}

export const apps: Record<string, AppData> = {
  'about-window': {
    title: 'About Me',
    icon: '/assets/icons/about.webp',
    content: `
      <div class="window-content-inner">
        <div class="about-hero">
          <img src="/assets/user/me.jpg" alt="Brandon Han" class="about-photo" />
          <div>
            <h2>Hi, I'm Brandon Han.</h2>
            <p><strong>Software Engineer</strong> &mdash; Specializing in AI/ML, Automated Systems, and Backend Development.</p>
            <p>Based in Los Angeles, CA. M.S. in Computer Science from USC (May 2026), B.S. from UCLA.</p>
          </div>
        </div>
        <hr/>
        <p>
          I enjoy turning complex workflows into useful tools, from AI support triage to automated research systems.
          At Data Annotation, I develop reproducible AI agent evaluations across coding and scientific tasks, build evaluation datasets and scoring criteria, and analyze execution traces to understand agent failures. My work also spans backend development, LLM evaluation, and accessible web tools.
        </p>
        <p style="font-size: 12px; color: #555;">
          Tip: double-click <strong>My Resume</strong> for the full story, or open
          <strong>Contact Me</strong> to get in touch. The <strong>Fun</strong> folder has
          dog photos &mdash; required viewing.
        </p>
      </div>
    `
  },

  'resume-window': {
    title: 'Resume - Brandon Han',
    icon: '/assets/icons/resume.webp',
    content: `
      <div class="window-content-inner resume">
        <div class="resume-header">
          <h2>Brandon Han</h2>
          <p class="resume-tagline">Software Engineer | Specializing in AI/ML, Automated Systems, and Backend Development</p>
          <p class="resume-contact">
            <a href="https://www.thehanbrand.dev" target="_blank" rel="noopener">thehanbrand.dev</a>
            &nbsp;&middot;&nbsp; <a href="mailto:brandonh4n@gmail.com">brandonh4n@gmail.com</a>
            &nbsp;&middot;&nbsp; <a href="https://www.linkedin.com/in/brandon-han-63b061239/" target="_blank" rel="noopener">LinkedIn</a>
            &nbsp;&middot;&nbsp; <a href="https://github.com/hanbrand" target="_blank" rel="noopener">GitHub</a>
            &nbsp;&middot;&nbsp; <a href="https://scholar.google.com/citations?user=fo3SOAYAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar</a>
          </p>
        </div>

        <div class="resume-section">
          <h3>Technical Skills</h3>
          <ul class="skills">
            <li><strong>Programming Languages:</strong> Python, Java, C++, C, JavaScript, TypeScript, SQL, Go</li>
            <li><strong>Backend / Databases:</strong> FastAPI, Flask, Node.js, PostgreSQL, MySQL, MongoDB, REST APIs</li>
            <li><strong>Agentic:</strong> Codex, Claude Code, Gemini, Cursor, OpenCode, Hermes Agent, OpenClaw, OpenAI APIs</li>
            <li><strong>Cloud &amp; DevOps:</strong> AWS (S3, ECS, ECR, EC2, Textract), Docker, Git, CI/CD, React</li>
          </ul>
        </div>

        <div class="resume-section">
          <h3>Experience</h3>
          <div class="job">
            <h4>Data Annotation <span class="loc">Remote</span></h4>
            <p class="meta">AI Engineer and Evaluator &middot; August 2026 &ndash; Present</p>
            <ul>
              <li>Developed reproducible AI agent evaluations across coding and scientific tasks to assess multi-step reasoning, tool use, and accuracy throughout complex workflows</li>
              <li>Built evaluation datasets, automated tests, and scoring criteria to measure agent performance and reproduce failures in generated code, calculations, and planning</li>
              <li>Performed root cause analysis of agent failures using execution traces and agent trajectories to isolate reasoning errors</li>
            </ul>
          </div>
          <div class="job">
            <h4>Wasabi Cloud Technologies <span class="loc">Boston, MA</span></h4>
            <p class="meta">AI Engineering Intern &middot; June 2025 &ndash; September 2025</p>
            <ul>
              <li>Engineered an automated support-triage tool via FastAPI, leveraging RAG architecture and OpenAI APIs to retrieve relevant case information and generate structured diagnostic reports, reducing weekly triage meeting times by 33%</li>
              <li>Processed support tickets and internal documents using Pandas to construct labeled datasets for downstream LLM fine-tuning</li>
            </ul>
          </div>
          <div class="job">
            <h4>California NanoSystems Institute <span class="loc">Los Angeles, CA</span></h4>
            <p class="meta">Lead Automation Engineer &middot; January 2019 &ndash; December 2023</p>
            <ul>
              <li>Integrated robotic handling using computer vision and low-latency C++ hardware interfaces to support automated experiment workflows for over 200+ research customers via modular workflows and pipelines that involve automated liquid handling, microscopes, and temperature-sensitive storage</li>
              <li>Deployed PyTorch and TensorFlow inference on GPU-backed Docker containers that analyzed approximately 1,500 images at full resolution per run in 20 minutes</li>
              <li>Developed and customized Python-backed software workflows using segmentation, object detection, and classical CV to support customer-specific cell-screening and pharmacology workflows</li>
              <li>Secured $1.2M in infrastructure funding through grant proposals and contributed to 5 peer-reviewed publications involving ML, imaging, and pharmacology computations</li>
            </ul>
          </div>
        </div>

        <div class="resume-section">
          <h3>Projects</h3>
          <div class="job">
            <h4>Bias Induced News Generation with LLMs <span class="loc">Los Angeles, CA</span></h4>
            <p class="meta">Software Engineer &middot; May 2026</p>
            <ul>
              <li>Built a reproducible evaluation pipeline deployed on AWS EC2 with PyTorch, and Hugging Face to measure how politically skewed fine-tuning data affected news generated by multiple LLMs (Mistral, GPT-4o, Deepseek, Qwen)</li>
              <li>Developed data preprocessing and finetuning pipelines, and trained a custom RoBERTa classifier to evaluate generated texts and score analytical errors</li>
            </ul>
          </div>
          <div class="job">
            <h4>Accessibility-Focused AI Chrome Extension <span class="loc">Los Angeles, CA</span></h4>
            <p class="meta">Project Manager / Engineer &middot; February 2026</p>
            <ul>
              <li>Built and deployed a React and JavaScript Chrome Extension in 24 hours that extracted webpage content, generated summaries, and answered page-grounded questions through Node.js REST APIs connected to GPT-4o model.</li>
              <li>Implemented read-aloud functionality with the Web Speech API and keyboard shortcuts/hot-keys through the Chrome Commands API to support an accessible browsing experience</li>
            </ul>
          </div>
        </div>

        <div class="resume-section">
          <h3>Education</h3>
          <div class="job">
            <h4>University of Southern California <span class="loc">Los Angeles, CA</span></h4>
            <p class="meta">Master of Science, Computer Science &middot; January 2024 &ndash; May 2026</p>
          </div>
          <div class="job">
            <h4>University of California, Los Angeles <span class="loc">Los Angeles, CA</span></h4>
            <p class="meta">Bachelor of Science, Biochemistry &middot; September 2017 &ndash; December 2019</p>
          </div>
        </div>

        <div class="resume-actions">
          <a href="/assets/resume/Brandon-Han-Resume-2026.pdf" target="_blank" rel="noopener" class="xp-button">Open PDF</a>
          <a href="/assets/resume/Brandon-Han-Resume-2026.pdf" download="Brandon-Han-Resume-2026.pdf" class="xp-button">Download PDF</a>
        </div>
      </div>
    `
  },

  'projects-window': {
    title: 'My Projects',
    icon: '/assets/icons/projects.webp',
    content: `
      <div class="window-content-inner">
        <div class="projects-grid">
          <div class="project-card">
            <div class="project-icon">&#128218;</div>
            <h4>Bias-Induced News Gen</h4>
            <p>Reproducible evaluation pipeline measuring how politically skewed fine-tuning data affects news generated by multiple LLMs.</p>
            <p class="tech">PyTorch &middot; Hugging Face &middot; AWS EC2</p>
          </div>
          <div class="project-card">
            <div class="project-icon">&#128187;</div>
            <h4>Accessibility-Focused AI Chrome Extension</h4>
            <p>Page summaries, page-grounded questions, read-aloud support, and keyboard shortcuts for accessible browsing.</p>
            <p class="tech">React &middot; Node.js &middot; Web Speech API</p>
          </div>
          <div class="project-card">
            <div class="project-icon">&#128421;</div>
            <h4>Windows XP Portfolio</h4>
            <p>This very site. Vanilla TS + Vite recreating the XP shell, windowing, and start menu.</p>
            <p class="tech">TypeScript &middot; Vite</p>
          </div>
        </div>
      </div>
    `
  },

  'publications-window': {
    title: 'Publications',
    icon: '/assets/icons/publications.svg',
    content: `
      <div class="window-content-inner publications">
        <div class="explorer-menu">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Favorites</span>
          <span>Tools</span>
          <span>Help</span>
        </div>
        <div class="explorer-toolbar">
          <button type="button" class="explorer-nav" aria-label="Back">Back</button>
          <button type="button" class="explorer-nav" aria-label="Forward">Forward</button>
          <span class="explorer-separator"></span>
          <span class="explorer-tool">Search</span>
          <span class="explorer-tool">Folders</span>
          <span class="explorer-tool">Views</span>
        </div>
        <div class="explorer-address">
          <span>Address</span>
          <span class="explorer-address-field">C:\\Documents and Settings\\Brandon\\My Documents\\Publications</span>
        </div>
        <div class="publications-explorer">
          <div class="publication-sidebar">
            <div class="publication-panel">
              <h3>Publication Tasks</h3>
              <p>5 research links</p>
            </div>
            <div class="publication-panel">
              <h3>Details</h3>
              <p>Brandon Han</p>
              <p>Research publications</p>
            </div>
          </div>
          <div class="publication-list" aria-label="Publication links">
            ${publicationShortcuts}
          </div>
        </div>
        <div class="publication-status">5 objects</div>
      </div>
    `
  },

  'contact-window': {
    title: 'Contact Me',
    icon: '/assets/icons/contact.webp',
    content: `
      <div class="window-content-inner">
        <h2>Get in Touch</h2>
        <p>Best reached by email. Always happy to talk AI/ML, automated systems, or backend development roles.</p>
        <ul class="contact-list">
          <li><strong>Email:</strong> <a href="mailto:brandonh4n@gmail.com">brandonh4n@gmail.com</a></li>
          <li><strong>Website:</strong> <a href="https://www.thehanbrand.dev" target="_blank" rel="noopener">thehanbrand.dev</a></li>
          <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/brandon-han-63b061239/" target="_blank" rel="noopener">linkedin.com/in/brandon-han-63b061239/</a></li>
          <li><strong>GitHub:</strong> <a href="https://github.com/hanbrand" target="_blank" rel="noopener">github.com/hanbrand</a></li>
          <li><strong>Google Scholar:</strong> <a href="https://scholar.google.com/citations?user=fo3SOAYAAAAJ&amp;hl=en" target="_blank" rel="noopener">Research profile</a></li>
        </ul>
        <hr/>
        <form class="contact-form" data-contact-form>
          <input type="text" name="name" placeholder="Your Name" autocomplete="name" />
          <input type="email" name="email" placeholder="Your Email" autocomplete="email" required />
          <textarea rows="4" name="message" placeholder="Message" required></textarea>
          <input type="text" name="company" class="contact-honeypot" tabindex="-1" autocomplete="off" />
          <button type="submit" class="xp-button" data-contact-submit>Send Message</button>
          <p class="contact-status" data-contact-status role="status" aria-live="polite"></p>
        </form>
      </div>
    `
  },

  'paint-window': {
    title: 'Paint',
    icon: '/assets/icons/paint.svg',
    content: '<div class="paint-app" data-paint-app></div>',
    mount: mountPaint
  },

  'minesweeper-window': {
    title: 'Minesweeper',
    icon: '/assets/icons/minesweeper.svg',
    content: '<div class="minesweeper-app" data-minesweeper-app></div>',
    mount: mountMinesweeper
  },

  'fun-window': {
    title: 'Fun - Dog Photos',
    icon: '/assets/icons/fun.svg',
    content: `
      <div class="window-content-inner fun">
        <div class="fun-toolbar">
          <span><strong>My Pictures &rsaquo; Dogs</strong></span>
          <span class="fun-count">${dogPhotos.length} items</span>
        </div>
        <p class="fun-blurb">
          A small folder of dog photos for whoever needs them today. Click any thumbnail to view it full size.
        </p>
        <div class="dog-grid">
          ${dogGallery}
        </div>
        <div class="dog-lightbox hidden" data-lightbox>
          <img alt="Selected dog" />
          <button class="xp-button lightbox-close" type="button">Close</button>
        </div>
      </div>
    `
  }
};
