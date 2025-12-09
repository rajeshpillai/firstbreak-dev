import PublicLayout from "~/layouts/PublicLayout";
import { Button } from "~/components/ui/button";
import { A } from "@solidjs/router";

export default function Home() {
  return (
    <PublicLayout>
      <section class="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
        <div class="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
          <h1 class="font-heading text-3xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
            Launch your tech career <br />
            <span class="text-primary">one quest at a time.</span>
          </h1>
          <p class="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            The gamified platform connecting junior developers with their first big break.
            Build your profile, complete challenges, and get hired.
          </p>
          <div class="space-x-4">
            <A href="/login">
              <Button size="lg">Start Your Journey</Button>
            </A>
            <A href="/about">
              <Button variant="outline" size="lg">Learn More</Button>
            </A>
          </div>
        </div>
      </section>

      {/* Feature Grid Mockup */}
      <section class="container space-y-6 py-8 dark:bg-transparent md:py-12 lg:py-24">
        <div class="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
          <div class="relative overflow-hidden rounded-lg border bg-background p-2">
            <div class="flex h-[180px] flex-col justify-between rounded-md p-6">
              <div class="space-y-2">
                <h3 class="font-bold">Gamified Profile</h3>
                <p class="text-sm text-muted-foreground">Showcase your skills with XP, badges, and streaks.</p>
              </div>
            </div>
          </div>
          <div class="relative overflow-hidden rounded-lg border bg-background p-2">
            <div class="flex h-[180px] flex-col justify-between rounded-md p-6">
              <div class="space-y-2">
                <h3 class="font-bold">Junior-Friendly Jobs</h3>
                <p class="text-sm text-muted-foreground">Curated listings specifically for early-career roles.</p>
              </div>
            </div>
          </div>
          <div class="relative overflow-hidden rounded-lg border bg-background p-2">
            <div class="flex h-[180px] flex-col justify-between rounded-md p-6">
              <div class="space-y-2">
                <h3 class="font-bold">Instant Feedback</h3>
                <p class="text-sm text-muted-foreground">Track your application status in real-time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
