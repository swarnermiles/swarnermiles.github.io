import {
  BrowserRouter, createRoot, Fragment, Link, NavLink, Outlet, Route, Routes,
  contactEmail, projects, resumeUrl, useEffect, useLocation, useParams, useState,
  jsx, jsxs,
} from './portfolio-runtime.js';

const navigation = [
  ['Projects', '/projects'],
  ['Resume', '/resume'],
  ['Contact', '/contact'],
];
const tags = [...new Set(projects.flatMap((project) => project.tags ?? []))].sort();

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  function skipToContent(event) {
    event.preventDefault();
    document.getElementById('main-content').focus();
  }

  return jsxs(Fragment, { children: [
    jsx('a', { className: 'skip-link', href: '#main-content', onClick: skipToContent, children: 'Skip to content' }),
    jsx('header', { className: 'site-header', children: jsxs('div', { className: 'wrap header-inner', children: [
      jsx(Link, { to: '/', className: 'site-name', children: 'Miles Swarner' }),
      jsx('nav', {
        'aria-label': 'Main navigation',
        children: navigation.map(([label, path]) => jsx(NavLink, { to: path, children: label }, path)),
      }),
    ] }) }),
    jsx('main', { id: 'main-content', className: 'wrap site-main', tabIndex: -1, children: jsx(Outlet, {}) }),
    jsx('footer', {
      className: 'site-footer',
      children: jsx('div', { className: 'wrap', children: '© ' + new Date().getFullYear() + ' Miles Swarner' }),
    }),
  ] });
}

function ProjectGrid({ items, heading, featured = false }) {
  return jsx('ul', { className: 'project-grid', children: items.map(({ slug, title, image, summary }) => jsx('li', {
    children: jsxs(Link, { className: 'project-card', to: '/projects/' + slug, children: [
      image && jsx('img', { src: image, alt: '', loading: featured ? 'eager' : 'lazy' }),
      jsxs('div', { className: 'card-copy', children: [
        jsx(heading, { children: title }),
        summary && jsx('p', { children: summary }),
      ] }),
    ] }),
  }, slug)) });
}

function Home() {
  const featured = projects.filter((project) => project.featured).slice(0, 3);
  return jsxs(Fragment, { children: [
    jsxs('section', { className: 'intro', children: [
      jsx('h1', { children: 'Miles Swarner' }),
      jsx('p', { children: "I'm a mechanical engineering student passionate about hands-on projects, design, and innovation." }),
    ] }),
    jsxs('section', { 'aria-labelledby': 'featured-heading', children: [
      jsxs('div', { className: 'section-heading', children: [
        jsx('h2', { id: 'featured-heading', children: 'Featured projects' }),
        jsx(Link, { to: '/projects', children: 'All projects' }),
      ] }),
      jsx(ProjectGrid, { items: featured, heading: 'h3', featured: true }),
    ] }),
  ] });
}

function Projects() {
  const [selected, setSelected] = useState([]);
  const visible = projects.filter((project) => selected.every((tag) => project.tags?.includes(tag)));

  function toggleTag(tag, checked) {
    setSelected((current) => checked ? [...current, tag] : current.filter((value) => value !== tag));
  }

  return jsxs(Fragment, { children: [
    jsx('h1', { children: 'Projects' }),
    jsxs('details', { className: 'project-filters', children: [
      jsx('summary', { children: selected.length ? 'Filter by tag (' + selected.length + ' selected)' : 'Filter by tag' }),
      jsxs('fieldset', { children: [
        jsx('legend', { className: 'visually-hidden', children: 'Project tags' }),
        ...tags.map((tag) => jsxs('label', { children: [
          jsx('input', {
            type: 'checkbox',
            checked: selected.includes(tag),
            onChange: (event) => toggleTag(tag, event.target.checked),
          }),
          tag,
        ] }, tag)),
      ] }),
    ] }),
    jsx('p', {
      className: visible.length ? 'visually-hidden' : 'empty-state',
      role: 'status',
      children: visible.length ? String(visible.length) + ' projects' : 'No projects match the selected tags.',
    }),
    jsx(ProjectGrid, { items: visible, heading: 'h2' }),
  ] });
}

function ProjectPhoto({ src, alt }) {
  return jsx('img', { className: 'project-photo', src, alt, loading: 'lazy', decoding: 'async' });
}

function Embed({ src, title, allow, className = '' }) {
  return jsx('iframe', { className: 'embed ' + className, src, title, allow, allowFullScreen: true, loading: 'lazy' });
}

function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return jsx(NotFound, { project: true });

  const { title, content, images = [], video, sketchfab, slides, hours, tags = [] } = project;
  const paragraphs = (content ?? '').split(/[\r\n]+/).filter((line) => line.trim());
  const gallery = images.length > 2 ? images.slice(0, 3) : [];
  const leadPhoto = images.at(-2);
  const closingPhoto = images.at(-1);

  return jsxs('article', { className: 'project-article', children: [
    jsx(Link, { className: 'back-link', to: '/projects', children: '← All projects' }),
    jsx('h1', { children: title }),
    jsx('p', { className: 'project-meta', children: (hours || 10) + ' project hours' + (tags.length ? ' · ' + tags.join(', ') : '') }),
    leadPhoto && jsx(ProjectPhoto, { src: leadPhoto, alt: title + ' project photo' }),
    jsx('div', { className: 'article-copy', children: paragraphs.map((line, index) => jsx('p', { children: line }, index)) }),
    gallery.length > 0 && jsx('div', {
      className: 'photo-grid',
      children: gallery.map((src, index) => jsx(ProjectPhoto, { src, alt: title + ' gallery photo ' + (index + 1) }, index)),
    }),
    video && jsx(Embed, {
      src: video, title: 'Project video',
      allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
    }),
    sketchfab && jsx(Embed, { src: sketchfab, title: 'Sketchfab model', allow: 'fullscreen; xr-spatial-tracking' }),
    closingPhoto && jsx(ProjectPhoto, { src: closingPhoto, alt: title + ' closing photo' }),
    slides && jsx(Embed, { src: slides, title: 'Google Slides', className: 'slide-embed' }),
  ] });
}

function Resume() {
  const url = new URL(resumeUrl);
  url.searchParams.set('embedded', 'true');
  return jsxs(Fragment, { children: [
    jsx('h1', { children: 'Resume' }),
    jsx('p', { children: jsx('a', { href: resumeUrl, children: 'View full document' }) }),
    jsx(Embed, { src: url.href, title: 'Miles Swarner resume', className: 'resume-embed' }),
  ] });
}

function Contact() {
  return jsxs('section', { className: 'prose', children: [
    jsx('h1', { children: 'Contact' }),
    jsx('p', { children: 'Feel free to reach out for collaboration, freelance, or just to say hi!' }),
    jsxs('ul', { className: 'contact-list', children: [
      jsx('li', { children: jsx('a', { href: 'mailto:' + contactEmail, children: contactEmail }) }),
      jsx('li', { children: jsx('a', { href: 'https://github.com/swarnermiles', children: 'GitHub' }) }),
      jsx('li', { children: 'Windsor, CA' }),
    ] }),
  ] });
}

function Blog() {
  return jsxs('section', { className: 'prose', children: [
    jsx('h1', { children: 'Articles & Blog' }),
    jsx('p', { children: 'I write about engineering, design, biking, music, and the lessons I learn from building things in the real world. Posts coming soon!' }),
  ] });
}

function NotFound({ project = false }) {
  return jsxs(Fragment, { children: [
    jsx('h1', { children: project ? 'Project not found' : 'Page not found' }),
    jsx(Link, { to: project ? '/projects' : '/', children: project ? 'All projects' : 'Return home' }),
  ] });
}

createRoot(document.getElementById('root')).render(jsx(BrowserRouter, {
  children: jsx(Routes, { children: jsxs(Route, { path: '/', element: jsx(Layout, {}), children: [
    jsx(Route, { index: true, element: jsx(Home, {}) }),
    jsx(Route, { path: 'projects', element: jsx(Projects, {}) }),
    jsx(Route, { path: 'projects/:slug', element: jsx(ProjectPage, {}) }),
    jsx(Route, { path: 'resume', element: jsx(Resume, {}) }),
    jsx(Route, { path: 'contact', element: jsx(Contact, {}) }),
    jsx(Route, { path: 'blog', element: jsx(Blog, {}) }),
    jsx(Route, { path: '*', element: jsx(NotFound, {}) }),
  ] }) }),
}));
