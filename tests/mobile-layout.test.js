import assert from 'node:assert/strict';
import { test } from 'node:test';
import { transform } from 'lightningcss';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const options = {
  configLoader: 'runner',
  envFile: false,
  logLevel: 'error',
  build: { write: false, emptyOutDir: false },
};
const { output: browser } = await build(options);
const { output: server } = await build({
  ...options,
  build: { ...options.build, ssr: 'src/App.jsx' },
});
const { code } = server.find((file) => file.type === 'chunk' && file.isEntry);
const linked = code.replace(/\bfrom\s+["']([^"'\n]+)["']/g, (source, name) =>
  name.startsWith('.') ? source : 'from ' + JSON.stringify(import.meta.resolve(name)),
);
const { default: App } = await import('data:text/javascript;base64,' + Buffer.from(linked).toString('base64'));
const html = renderToStaticMarkup(React.createElement(App));
const servicesHtml = renderToStaticMarkup(React.createElement(App, { initialPage: 'services' }));
const metamorphosysHtml = renderToStaticMarkup(React.createElement(App, { initialPage: 'metamorphosys' }));
const aboutHtml = renderToStaticMarkup(React.createElement(App, { initialPage: 'about' }));
const careersHtml = renderToStaticMarkup(React.createElement(App, { initialPage: 'careers' }));
const contactHtml = renderToStaticMarkup(React.createElement(App, { initialPage: 'contact' }));

const stripTags = (markup) => markup.replace(/<[^>]*>/g, ' ').replaceAll('&amp;', '&').replace(/\s+/g, ' ');

// Inspect the media rules actually emitted by the production pipeline.
const compactStyles = [];
const sharedStyles = [];
for (const file of browser.filter((file) => file.type === 'asset' && file.fileName.endsWith('.css'))) {
  transform({
    filename: file.fileName,
    code: Buffer.from(file.source),
    visitor: {
      Rule: {
        style({ value }) {
          sharedStyles.push(value);
        },
        media(rule) {
          if (!rule.value.query.mediaQueries.some(({ condition }) => {
            const feature = condition?.type === 'feature' && condition.value;
            const length = feature?.value?.value?.value;
            return feature?.name === 'width' && feature.operator?.startsWith('less-than') &&
              length?.unit === 'px' && length.value >= 950 && length.value <= 1024;
          })) return;
          for (const nested of rule.value.rules) {
            if (nested.type === 'style') compactStyles.push(nested.value);
          }
        },
      },
    },
  });
}

function declaration(rules, classes, property, attribute) {
  for (const { selectors, declarations } of rules) {
    if (!selectors.some((selector) => classes.every((name) =>
      selector.some((part) => part.type === 'class' && part.name === name)) &&
      (!attribute || selector.some((part) => part.type === 'attribute' &&
        part.name === attribute[0] && part.operation?.value === attribute[1])))) continue;
    const match = declarations?.declarations?.find((declaration) => declaration.property === property);
    if (match) return match.value;
  }
}

test('the document and its sections can grow without an internal scrolling panel', () => {
  for (const styles of [sharedStyles, compactStyles]) {
    assert.equal(declaration(styles, ['site-shell'], 'height'), undefined);
    assert.equal(declaration(styles, ['site-section'], 'overflow-y'), undefined);
  }
  assert.equal(declaration(sharedStyles, ['site-footer'], 'position')?.type, 'relative');
});

test('the contact form is not limited to a viewport or a nested scroll box', () => {
  assert.equal(declaration(sharedStyles, ['site-contact', 'mt-form'], 'max-height')?.type, 'none');
  assert.equal(declaration(sharedStyles, ['site-contact', 'mt-form-scrollable'], 'overflow-y'), 'visible');
  assert.match(html, /data-mt-form="client-capture"/);
  assert.match(html, /name="idDocument"/);
  assert.match(contactHtml, /data-mt-form="client-capture"/);
  assert.match(contactHtml, /name="idDocument"/);
});

test('the phone menu can disclose all six existing destinations', () => {
  assert.match(html, /<button(?=[^>]*aria-expanded="false")(?=[^>]*aria-controls="site-nav-links")(?=[^>]*aria-label="Menu")[^>]*><svg\b/);
  assert.match(html, /<a[^>]*href="\/"[^>]*class="site-brand"/);
  const nav = html.match(/<div(?=[^>]*id="site-nav-links")[^>]*>([\s\S]*?)<\/div>/)?.[1];
  assert.ok(nav, 'Missing the controlled navigation list');
  for (const label of ['Home', 'About Us', 'Services', 'Products', 'Careers', 'Contact Us']) {
    assert.ok(nav.includes('>' + label + '</a>'), label + ' is missing from the phone menu');
  }
  assert.equal(declaration(compactStyles, ['site-nav-links'], 'display', ['data-menu-open', 'true'])?.inside?.type, 'grid');
});

test('the hero and every homepage section link cleanly to their dedicated pages and destinations', () => {
  assert.match(html, /<a[^>]*href="#contact"[^>]*>Get Started<\/a>/);
  assert.match(html, /<a[^>]*href="#services"[^>]*>Our services<\/a>/);
  assert.ok(/<a[^>]*href="#products"[^>]*>Metamorphosys<\/a>/.test(html),
    'The Metamorphosys hero button must link to the Products section');

  assert.match(html, /<a[^>]*href="\/services"[^>]*>Explore Services Page\b/);
  assert.match(html, /<a[^>]*href="\/metamorphosys"[^>]*>Explore Metamorphosys\b/);
  assert.match(html, /<a[^>]*href="\/about"[^>]*>Explore Company Profile Page\b/);
  assert.match(html, /<a[^>]*href="\/careers"[^>]*>Explore Careers Page\b/);
  assert.match(html, /<a[^>]*href="\/contact"[^>]*>Open Contact Page &amp; Offices\b/);

  assert.match(metamorphosysHtml, /<a[^>]*href="https:\/\/meta\.theguardiancorp\.com\/cockpit"[^>]*>Open MetaMorphosys\b/);
  assert.match(metamorphosysHtml, /<a[^>]*href="https:\/\/meta\.theguardiancorp\.com\/cockpit"[^>]*>Visit Metamorphosys Website\b/);
  assert.match(html, /href="https:\/\/theguardiancorp\.com\/business-consultation-assessment"/);
  assert.match(html, /href="https:\/\/theguardiancorp\.com\/project-managment"/);
});

const homepageCopy = {
  home: [
    'Transforming Concept to Reality.',
    'The Guardian Corp specializes in providing comprehensive services such as Project Management, IT Services, and Project Finance.',
    'We are dedicated to delivering the highest standard of excellence, guaranteeing our clients’ utmost certainty and complete satisfaction through our exceptional work and service.',
    'We aim to empower our clients to achieve their objectives by providing innovative and tailored project management and Technology solutions, delivered with the highest level of professionalism, integrity, and commitment.',
    'The Guardian Corp has delivered quality products to every client & We assure to deliver the same quality work.',
    'By combining a variety of voices and technology, we embrace an open style of working. We work closely together, openly exchange ideas, and quickly implement ground-breaking technologies that have an exponential influence on how business is conducted.',
  ],
  services: [
    'Our Core Services',
    'We translate strategy into results across three interdependent domains: Project Management, Consulting, and Technology.',
    'We offer full-service business consulting. We specialize in assisting clients in launching their business operations.',
    'We initiate, plan, execute, and manage how new projects or changes are implemented using specified procedures and principles. We do this while working within constraints like budgets and schedules.',
    'Our IT services can help your business thrive in today’s digital landscape. Our team of experts can provide a variety of services, including Website Development, Custom Software Development and ERP Consulting.',
    'Initiation & Detailed Planning', 'Execution, Monitoring & Handover', 'Rigorous Risk Management',
    'Optimized Resource Allocation', 'Stakeholder Coordination', 'Process Optimization & Analysis',
    'Development of Actionable Roadmaps', 'Project Financial Assistance', 'Strategic Venture Evaluation',
    'Finance-Ready Investor Structuring', 'Mission-Critical Applications', 'Custom Software Engineering',
    'Digital Transformation Strategy', 'Web Design & Data Analytics', 'SEO & Content Marketing',
    'Explore Services Page', 'Explore Products', 'Start Conversation',
  ],
  products: [
    'The AI-Native Business Operating Platform',
    'Metamorphosys by The Guardian Corp is a unified workspace bringing organizational visibility and META Cockpit operational control into one intelligent dashboard.',
    'Living Inventory', 'Signal Discovery', 'Impact Prioritization',
    'Explore Metamorphosys',
  ],
  about: [
    'The Guardian Group LLC is a trusted partner for organizations seeking exceptional project delivery and operational excellence across India and the UAE.',
    'Operating Across India & the UAE', 'Multi-Million-Dollar Global Delivery', 'Dedicated Extension of Your Team',
    'Nelson Komathan', 'Vision', 'Mission', 'Values', 'Our Group Companies & Divisions',
    'Explore Company Profile Page',
  ],
  careers: [
    'Build Next-Generation Solutions With Us', 'Senior Project Manager', 'Lead Full-Stack & AI Engineer',
    'Business & Legal Consultant', 'Apply / Send CV', 'View All Openings', 'Apply For Position',
    'Explore Careers Page',
  ],
  contact: [
    'See What Your Business Could Become.',
    'Request a tailored demonstration of Metamorphosys and discover a sharper, more connected way to manage and scale your organization.',
    'Built around your business', 'Practical from day one', 'A clear path forward',
    'Open Contact Page & Offices',
  ],
};

for (const [id, copy] of Object.entries(homepageCopy)) {
  test('homepage section #' + id + ' includes its content and dedicated page link', () => {
    const section = html.match(new RegExp('<section\\b[^>]*\\bid="' + id + '"[^>]*>([\\s\\S]*?)</section>'))?.[1];
    assert.ok(section, 'Missing section #' + id);
    const text = stripTags(section);
    for (const sentence of copy) assert.ok(text.includes(sentence), 'Missing copy in #' + id + ': ' + sentence);
  });
}

test('only Metamorphosys uses the teaser layout on the homepage', () => {
  const productsTeaser = html.match(/<section\b[^>]*\bid="products"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
  assert.doesNotMatch(productsTeaser, /meta\.theguardiancorp\.com\/cockpit/,
    'Homepage Metamorphosys teaser must route through the dedicated Metamorphosys page first');
  assert.doesNotMatch(productsTeaser, /home-pillar-grid/,
    'Homepage Metamorphosys section should stay a compact teaser rather than rendering the full pillar grid');
  assert.match(productsTeaser, /<img\b[^>]*alt="Metamorphosys Nucleus workspace/i,
    'Homepage Metamorphosys teaser should showcase the real Metamorphosys screenshot');
});

const fullPageChecks = {
  services: [
    servicesHtml,
    [
      'Our Core Services',
      'We offer full-service business consulting. We specialize in assisting clients in launching their business operations.',
      'We initiate, plan, execute, and manage how new projects or changes are implemented using specified procedures and principles. We do this while working within constraints like budgets and schedules.',
      'Our IT services can help your business thrive in today’s digital landscape. Our team of experts can provide a variety of services, including Website Development, Custom Software Development and ERP Consulting.',
      'Initiation & Detailed Planning', 'Execution, Monitoring & Handover', 'Rigorous Risk Management',
      'Optimized Resource Allocation', 'Stakeholder Coordination', 'Process Optimization & Analysis',
      'Development of Actionable Roadmaps', 'Strategic Venture Evaluation',
      'Finance-Ready Investor Structuring', 'Mission-Critical Applications', 'Custom Software Engineering',
      'Digital Transformation Strategy', 'Web Design & Data Analytics', 'SEO & Content Marketing',
      'Legal & Compliance Services', 'Back to Home Overview',
    ],
  ],
  metamorphosys: [
    metamorphosysHtml,
    [
      'The AI-Native Business Operating Platform',
      'Centralized Workflow Control', 'AI-Native Signal Intelligence', 'Secure Enterprise Access',
      'Scalable Cloud Architecture', 'Enterprise Ready',
      'Living Inventory', 'Signal Discovery', 'Impact Prioritization',
      'A living inventory of everything your organization is composed of, bringing fragmented tools into a single source of operational clarity.',
      'Continuously discovers new operational signals, market intelligence, and enterprise data from the public web and internal systems.',
      'Tells leadership and teams precisely what to execute next, ordered strictly by highest business impact and operational return.',
      'Request Demo', 'Back to Home Overview',
    ],
  ],
  about: [
    aboutHtml,
    [
      'The Guardian Group LLC',
      'Nelson Komathan',
      'Vision', 'Mission', 'Values',
      'The Guardian Legal Shelter', 'Our Group Companies & Divisions',
      'Leadership & Domain Specialists', 'Client Testimonials',
      'Back to Home Overview',
    ],
  ],
  careers: [
    careersHtml,
    [
      'Shape The Future.', 'Build Next-Generation Solutions With Us',
      'Senior Project Manager', 'Lead Full-Stack & AI Engineer', 'Business & Legal Consultant',
      'Apply / Send CV', 'View All Openings', 'Apply For Position',
      'Back to Home Overview',
    ],
  ],
  contact: [
    contactHtml,
    [
      'See What Your Business Could Become.',
      'Built around your business', 'Practical from day one', 'A clear path forward',
      '+971 508 554 700', 'nelson@theguardiancorp.com', 'Back to Home Overview',
    ],
  ],
};

for (const [page, [markup, phrases]] of Object.entries(fullPageChecks)) {
  test('dedicated ' + page + ' page renders its full content', () => {
    const text = stripTags(markup);
    for (const phrase of phrases) {
      assert.ok(text.includes(phrase), 'Missing phrase on ' + page + ' page: ' + phrase);
    }
  });
}

test('the hero uses a responsive poster instead of loading the blueprint film on first paint', () => {
  const hero = html.slice(html.indexOf('class="home-hero-media"'), html.indexOf('class="home-inner home-body"'));
  assert.match(hero, /<source\b[^>]*media="[^\"]*max-width: 639px[^\"]*"[^>]*srcSet="[^\"]*mobile[^\"]*\.webp"/i);
  assert.match(hero, /<img\b[^>]*src="[^\"]*desktop[^\"]*\.webp"/i);
  assert.doesNotMatch(hero, /<canvas\b|<video\b|data-emblem-slot/i, 'Do not eagerly start the film or the optional 3D scene');
});
