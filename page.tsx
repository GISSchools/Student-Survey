import Link from "next/link"
import { ArrowLeft, Users, TrendingUp, DollarSign, BarChart3 } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChallengesChart } from "@/components/admin/challenges-chart"
import { LevelDistribution } from "@/components/admin/level-distribution"
import { RecentResponses } from "@/components/admin/recent-responses"

interface SurveyResponse {
  id: string
  school: string
  level: string
  course: string
  challenges: string[]
  biggest_struggle: string
  current_solutions: string
  willing_to_pay: boolean | null
  price_range: string | null
  created_at: string
}

async function getAnalytics() {
  const supabase = await createClient()
  
  const { data: responses, error } = await supabase
    .from("survey_responses")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching responses:", error)
    return { responses: [], stats: null }
  }

  const totalResponses = responses?.length || 0
  const willingToPay = responses?.filter((r: SurveyResponse) => r.willing_to_pay === true).length || 0
  const willingToPayPercent = totalResponses > 0 ? Math.round((willingToPay / totalResponses) * 100) : 0

  // Count challenges
  const challengeCounts: Record<string, number> = {}
  responses?.forEach((r: SurveyResponse) => {
    r.challenges?.forEach((c: string) => {
      challengeCounts[c] = (challengeCounts[c] || 0) + 1
    })
  })

  // Sort challenges by count
  const topChallenges = Object.entries(challengeCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([name, count]) => ({ name, count }))

  // Count levels
  const levelCounts: Record<string, number> = {}
  responses?.forEach((r: SurveyResponse) => {
    if (r.level) {
      levelCounts[r.level] = (levelCounts[r.level] || 0) + 1
    }
  })

  const levelDistribution = Object.entries(levelCounts)
    .map(([name, count]) => ({ name: name.replace(" Level", "L"), count }))

  return {
    responses: responses || [],
    stats: {
      totalResponses,
      willingToPay,
      willingToPayPercent,
      topChallenges,
      levelDistribution,
    },
  }
}

export default async function AdminPage() {
  const { responses, stats } = await getAnalytics()

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-xl font-bold text-card-foreground">E-BAMS Analytics</h1>
            <p className="text-sm text-muted-foreground">Survey response insights</p>
          </div>
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Site
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Responses</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalResponses || 0}</div>
              <p className="text-xs text-muted-foreground">Target: 100-500</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Willing to Pay</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.willingToPayPercent || 0}%</div>
              <p className="text-xs text-muted-foreground">{stats?.willingToPay || 0} students</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">100%</div>
              <p className="text-xs text-muted-foreground">All submissions complete</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Top Challenge</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="truncate text-lg font-bold">
                {stats?.topChallenges?.[0]?.name || "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats?.topChallenges?.[0]?.count || 0} mentions
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Top Challenges</CardTitle>
              <CardDescription>Most common academic struggles reported</CardDescription>
            </CardHeader>
            <CardContent>
              <ChallengesChart data={stats?.topChallenges || []} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Level Distribution</CardTitle>
              <CardDescription>Responses by academic level</CardDescription>
            </CardHeader>
            <CardContent>
              <LevelDistribution data={stats?.levelDistribution || []} />
            </CardContent>
          </Card>
        </div>

        {/* Recent Responses */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Responses</CardTitle>
            <CardDescription>Latest survey submissions</CardDescription>
          </CardHeader>
          <CardContent>
            <RecentResponses responses={responses.slice(0, 10)} />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
