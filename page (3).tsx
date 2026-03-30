import Link from "next/link"
import { CheckCircle, Share2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-10 w-10 text-primary" />
        </div>
        
        <h1 className="mt-6 text-3xl font-bold text-foreground">Thank You!</h1>
        
        <p className="mt-4 text-pretty text-muted-foreground">
          Your response has been recorded successfully. You&apos;re now part of the movement to 
          transform student success in Nigeria.
        </p>

        <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-6">
          <h2 className="font-semibold text-foreground">What Happens Next?</h2>
          <ul className="mt-4 space-y-3 text-left text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">1</span>
              <span>We analyze all responses to identify the most common struggles</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">2</span>
              <span>We build a solution focused on the top problems identified</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">3</span>
              <span>You get early access when we launch (if you shared your contact)</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm font-medium text-card-foreground">Help Us Reach More Students</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Share this survey with your classmates and friends. The more responses we get, 
              the better solutions we can build.
            </p>
            <Button variant="outline" size="sm" className="mt-3 gap-2">
              <Share2 className="h-4 w-4" />
              Share Survey
            </Button>
          </div>
        </div>

        <Button asChild className="mt-8 gap-2">
          <Link href="/">
            Back to Home
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </main>
  )
}
