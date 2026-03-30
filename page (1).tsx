import Link from "next/link"
import { ArrowRight, BookOpen, Users, TrendingUp, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Users className="h-4 w-4" />
              Built for students, by students
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Your Voice Shapes the Future of{" "}
              <span className="text-primary">Student Success</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              We&apos;re building a platform to help Nigerian students excel academically. 
              Share your struggles, and help us create solutions that actually work.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
                <Link href="/survey">
                  Take the Survey
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <p className="text-sm text-muted-foreground">
                Takes only 2-3 minutes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/50 py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl">100+</div>
              <div className="mt-1 text-sm text-muted-foreground">Target Responses</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl">2-3</div>
              <div className="mt-1 text-sm text-muted-foreground">Minutes to Complete</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl">100%</div>
              <div className="mt-1 text-sm text-muted-foreground">Anonymous</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl">Free</div>
              <div className="mt-1 text-sm text-muted-foreground">Early Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Participate Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">
              Why Your Input Matters
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
              We&apos;re not just collecting data. We&apos;re building a movement to transform how 
              Nigerian students learn and succeed.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold text-card-foreground">Identify Real Problems</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Your responses help us understand what students actually struggle with, 
                not what we assume.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold text-card-foreground">Build Better Solutions</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Data-driven insights mean we can create tools that genuinely help 
                improve your academic performance.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold text-card-foreground">Join the Community</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Be among the first to access our platform when it launches. 
                Early supporters get priority access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Cover Section */}
      <section className="border-t border-border bg-muted/30 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-balance text-2xl font-bold text-foreground sm:text-3xl">
              What the Survey Covers
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
              Quick sections designed to understand your unique academic journey.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="space-y-4">
              {[
                "Your academic background (school, level, course)",
                "Challenges you face in your studies",
                "Your biggest academic struggle right now",
                "How you currently try to solve these problems",
                "Your thoughts on paid academic tools",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 rounded-lg bg-card p-4 shadow-sm">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm text-card-foreground sm:text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-2xl bg-primary px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 className="text-balance text-2xl font-bold text-primary-foreground sm:text-3xl">
              Ready to Make a Difference?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-primary-foreground/90">
              Your 2-3 minutes can help thousands of students. Take the survey now and 
              get early access to our platform.
            </p>
            <Button asChild size="lg" variant="secondary" className="mt-8 gap-2">
              <Link href="/survey">
                Start Survey Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p className="text-sm text-muted-foreground">
            E-BAMS Student Insight Platform - Built for students, by students
          </p>
        </div>
      </footer>
    </main>
  )
}
