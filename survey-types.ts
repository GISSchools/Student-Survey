export interface SurveyData {
  // Student Profile
  school: string
  level: string
  course: string
  
  // Academic Challenges
  challenges: string[]
  
  // Deep Insight
  biggestStruggle: string
  
  // Current Solutions
  currentSolutions: string
  
  // Willingness to Pay
  willingToPay: boolean | null
  priceRange: string
  
  // Contact (Optional)
  email: string
  whatsapp: string
}

export const ACADEMIC_CHALLENGES = [
  "Poor understanding of course materials",
  "Lack of quality study resources",
  "Poor time management",
  "Difficulty preparing for exams",
  "Low GPA / Poor grades",
  "Lack of motivation to study",
  "No structured study system",
  "Difficulty balancing academics and social life",
  "Limited access to past questions",
  "Poor note-taking skills",
  "Difficulty understanding lecturers",
  "Procrastination",
] as const

export const LEVELS = [
  "100 Level",
  "200 Level",
  "300 Level",
  "400 Level",
  "500 Level",
  "Postgraduate",
] as const

export const PRICE_RANGES = [
  "Under ₦1,000/month",
  "₦1,000 - ₦2,500/month",
  "₦2,500 - ₦5,000/month",
  "₦5,000 - ₦10,000/month",
  "Above ₦10,000/month",
] as const

export const NIGERIAN_UNIVERSITIES = [
  "University of Lagos (UNILAG)",
  "University of Ibadan (UI)",
  "Obafemi Awolowo University (OAU)",
  "Ahmadu Bello University (ABU)",
  "University of Nigeria, Nsukka (UNN)",
  "University of Benin (UNIBEN)",
  "University of Ilorin (UNILORIN)",
  "Federal University of Technology, Akure (FUTA)",
  "Lagos State University (LASU)",
  "Covenant University",
  "Babcock University",
  "Landmark University",
  "Nnamdi Azikiwe University (UNIZIK)",
  "University of Port Harcourt (UNIPORT)",
  "Federal University of Technology, Minna",
  "Rivers State University",
  "Polytechnic / College of Education",
  "Other",
] as const
