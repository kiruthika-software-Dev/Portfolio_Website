export type SocialLink = {
  label: 'LinkedIn' | 'GitHub' | 'Email'
  href: string
}

export type Skill = {
  name: string
  detail: string
}

export type Profile = {
  name: string
  designation: string
  headline: string
  homeHeadline: string
  location: string
  introduction: string
  email: string
  socials: SocialLink[]
  focus: Skill[]
  about: AboutData
}

export type AboutData = {
  statement: string
  education: Education[]
  experience: TimelineEntry[]
  technicalInterests: string[]
  personalInterests: string[]
}

export type Education = {
  degree: string
  institution: string
  year: string
  grade?: string
}

export type TimelineEntry = {
  period: string
  role: string
  organization: string
  location: string
  summary: string
  technologies: string[]
  employmentType?: string
  responsibilities?: string[]
  contributions?: string[]
  achievements?: string[]
}

export type SkillCategory = {
  title: string
  subtitle: string
  skills: string[]
}

export type Project = {
  slug: string
  title: string
  type: 'Academic' | 'Personal' | 'Professional'
  category: string
  shortDescription: string
  problem: string
  objective: string
  technologies: string[]
  features: string[]
  contribution: string[]
  github?: string
  liveDemo?: string
  finalModel?: string
  datasetStatus: 'Pending' | 'Available'
  metricsStatus: 'Pending' | 'Available'
  screenshotStatus: 'Pending' | 'Available'
  futureImprovements: string[]
}

export type Certification = {
  title: string
  issuer: 'Google Cloud Skills Boost' | 'Amazon Web Services (AWS)'
  issued: string
  skills: string[]
  credentialUrl?: string
}

export type SectionLink = {
  label: string
  href: string
}
