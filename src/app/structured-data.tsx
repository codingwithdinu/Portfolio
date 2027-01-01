import { profile, projects, skills, education } from '@/data/portfolio';
import { serializeJsonLd } from '../lib/json-ld';

const baseUrl = 'https://dineshpatel.dpdns.org';
const personId = `${baseUrl}/#person`;
const websiteId = `${baseUrl}/#website`;

const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: profile.name,
      url: baseUrl + '/',
      image: `${baseUrl}${profile.photo}`,
      description: 'Computer Science student at JIET, Jodhpur specializing in artificial intelligence and machine learning; builds AI and full-stack software projects.',
      jobTitle: 'AI/ML and Full-Stack Developer',
      sameAs: [profile.github, profile.linkedin, profile.leetcode],
      affiliation: [{ '@type': 'CollegeOrUniversity', name: education[0].institution }],
      knowsAbout: skills.flatMap(group => group.items),
      mainEntityOfPage: { '@id': `${baseUrl}/#profile` }
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: baseUrl + '/',
      name: 'Dinesh Patel Portfolio',
      description: 'Projects, skills, education, experience, and contact details for Dinesh Patel.',
      inLanguage: 'en-IN',
      publisher: { '@id': personId }
    },
    {
      '@type': 'ProfilePage',
      '@id': `${baseUrl}/#profile`,
      url: baseUrl + '/',
      name: 'Dinesh Patel — AI/ML and Full-Stack Developer',
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
      about: { '@id': personId },
      mentions: projects.map(project => ({
        '@type': project.repo ? 'SoftwareSourceCode' : 'CreativeWork',
        name: project.name,
        description: project.description,
        url: project.liveUrl || project.repo || baseUrl,
        ...(project.repo ? { codeRepository: project.repo } : {}),
        keywords: project.stack.join(', ')
      }))
    }
  ]
};

export default function StructuredData() {
  return <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
  />;
}
