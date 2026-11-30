import { ACHIEVEMENTS, EDUCATION, EXPERIENCES, PROFILE, PROJECTS, TECH_STACK } from '../data/portfolio';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): {
  isValid: boolean;
  errors: ContactValidationErrors;
} {
  const errors: ContactValidationErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 12) {
    errors.message = 'Please share a brief note (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoLink(values: ContactFormValues): string {
  const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name.trim()}`);
  const body = encodeURIComponent(
    `Hi Adarsh,\n\n${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
  );
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

export function generateResumeHtml(): string {
  const skillsLine = TECH_STACK.map((t) => t.name).join(' · ');
  const projectRows = PROJECTS.map(
    (p) => `
      <div class="item">
        <div class="row">
          <strong>${p.title} — ${p.subtitle}</strong>
          <span>${p.status}</span>
        </div>
        <p>${p.description}</p>
        <p class="meta">Technologies: ${p.stack.join(', ')}</p>
      </div>
    `,
  ).join('');

  const experienceRows = EXPERIENCES.map(
    (e) => `
      <div class="item">
        <div class="row">
          <strong>${e.role} | ${e.organization}</strong>
          <span>${e.period}</span>
        </div>
        ${e.location ? `<p class="meta">${e.location}</p>` : ''}
        <ul>${e.responsibilities.map((r) => `<li>${r}</li>`).join('')}</ul>
      </div>
    `,
  ).join('');

  const educationRows = EDUCATION.map(
    (ed) => `
      <div class="item">
        <div class="row">
          <strong>${ed.degree}</strong>
          <span>${ed.period}</span>
        </div>
        <p class="meta">${ed.institution}</p>
        <p>${ed.detail}</p>
      </div>
    `,
  ).join('');

  const achievementRows = ACHIEVEMENTS.map(
    (a) => `<li><strong>${a.title}</strong> — ${a.issuer} (${a.year})</li>`,
  ).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} — Resume</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111827; max-width: 820px; margin: 36px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0 0 6px; font-size: 28px; letter-spacing: 0.04em; color: #0f172a; }
    .contact { font-size: 13px; color: #475569; margin-bottom: 18px; border-bottom: 2px solid #0f172a; padding-bottom: 12px; }
    h2 { font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin: 22px 0 10px; }
    .item { margin-bottom: 14px; }
    .row { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    .meta { font-size: 13px; color: #475569; margin: 2px 0 6px; }
    p { margin: 4px 0; font-size: 14px; }
    ul { margin: 6px 0 0 18px; padding: 0; font-size: 14px; }
    li { margin-bottom: 4px; }
  </style>
</head>
<body>
  <h1>${PROFILE.name.toUpperCase()}</h1>
  <div class="contact">${PROFILE.location} | ${PROFILE.email} | ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinHandle}</div>

  <h2>Professional Summary</h2>
  <p>${PROFILE.summary}</p>

  <h2>Technical Skills</h2>
  <p>${skillsLine} · C · C++ · DBMS · SQLite · Flask · Keras · OpenCV · EfficientNetB0 · PHP · Jupyter Notebook</p>

  <h2>Projects</h2>
  ${projectRows}

  <h2>Experience</h2>
  ${experienceRows}

  <h2>Education</h2>
  ${educationRows}

  <h2>Certifications & Achievements</h2>
  <ul>${achievementRows}</ul>

  <h2>Leadership & Languages</h2>
  <p><strong>Soft Skills:</strong> ${PROFILE.softSkills.join(' · ')}</p>
  <p><strong>Languages:</strong> ${PROFILE.languagesSpoken.join(' · ')}</p>
</body>
</html>`;
}
