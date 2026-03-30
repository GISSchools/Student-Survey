"use server"

import { createClient } from "@/lib/supabase/server"
import type { SurveyData } from "@/lib/survey-types"

export async function submitSurvey(data: SurveyData) {
  const supabase = await createClient()

  const { error } = await supabase.from("survey_responses").insert({
    school: data.school,
    level: data.level,
    course: data.course,
    challenges: data.challenges,
    biggest_struggle: data.biggestStruggle,
    current_solutions: data.currentSolutions,
    willing_to_pay: data.willingToPay,
    price_range: data.priceRange || null,
    email: data.email || null,
    whatsapp: data.whatsapp || null,
  })

  if (error) {
    console.error("Error submitting survey:", error)
    throw new Error("Failed to submit survey")
  }

  return { success: true }
}
