import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { CONTACT_EMAIL } from '@/lib/site';

/* Every line here describes something the code does. Change what the site keeps
   or who it talks to, and change this page (and its date) with it. */

export const metadata = pageMeta('/privacy', 'Privacy', 'What Nieves’s Kitchen keeps, what stays on your own device, and how to have it deleted. No adverts and no tracking cookies.');

const link = 'text-teal underline decoration-teal/30 underline-offset-2 hover:decoration-teal/60 transition-colors';

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 sm:mt-12 space-y-4">
      <h2 className="font-heading text-2xl sm:text-3xl font-normal text-brown-dark">{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16 pt-6 pb-14 sm:pt-10 sm:pb-20">
      <header className="mb-8 sm:mb-10 max-w-3xl">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-normal text-brown-dark tracking-tight leading-[1.1]">
          Privacy
        </h1>
        <p className="mt-3 text-base italic text-brown-medium">Last changed 31 December 2026</p>
      </header>

      <article className="max-w-[65ch] text-base sm:text-lg leading-relaxed text-brown-dark">
        <p>
          You can read and cook everything here without an account. There are no adverts and no tracking
          cookies, and I don&apos;t sell or share what you do here for marketing.
        </p>

        <Part title="What stays on your device">
          <p>
            Your saved recipes, shopping list, recipe notes, timers, ticked steps and settings are kept in your own
            browser. I can&apos;t see them. Clearing your browser&apos;s data for this site deletes them for good.
          </p>
        </Part>

        <Part title="When you tap &ldquo;I cooked this&rdquo;">
          <p>
            The site gives your browser an anonymous account, with no name, email or password, and a cookie that
            remembers it, so your journal is there next time. It keeps which recipe you cooked, its country and when.
          </p>
          <p>
            Before the first one, Cloudflare Turnstile checks that you are a person and not a robot. To do that it
            looks at technical details such as your internet address and browser.
          </p>
        </Part>

        <Part title="When you rate a dish">
          <p>
            Your stars are kept with that anonymous account and count towards the average. If you add a name or a
            comment, I read it first, and if I approve it, it appears on the recipe page for everyone.
            Both are optional, and the name can be anything you like.
          </p>
        </Part>

        <Part title="What I count">
          <p>
            Vercel, which hosts the site, counts visits without cookies: the page, the site you came from, your country,
            and the kind of device and browser. Like any host, it also handles your internet address to send you the page.
          </p>
          <p>
            I keep daily totals of how often each recipe is opened, started, saved, shared and cooked, and the words of
            searches that found nothing, so I know what to cook next. They are only totals, with nothing about who.
            Please don&apos;t type personal details into the search box.
          </p>
        </Part>

        <Part title="When you email me">
          <p>I keep your message and address so I can answer. Cloudflare passes the email on to my inbox.</p>
        </Part>

        <Part title="Who else is involved">
          <p>
            Vercel hosts the site, Supabase holds the journal, ratings and totals, and Cloudflare does the robot check
            and passes on email. They work with this information to run the site, and may handle it outside the UK.
            If you follow a link to another site, its own privacy rules apply.
          </p>
        </Part>

        <Part title="Seeing or deleting it">
          <p>
            Removing a dish from your journal deletes that record. Removing your last cook of a dish also deletes your
            rating and comment for it. Records stay until you remove them or ask me to.
          </p>
          <p>
            You can ask me for a copy of what the site holds about you, or to correct or delete it. Because journals are
            anonymous, I may need your help to find yours. I run the site from London and am responsible for this
            information. I rely on my legitimate interest in running and improving the site, and on your request when you
            use the journal or leave a rating. Write to{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className={link}>{CONTACT_EMAIL}</a>. If I haven&apos;t put something
            right, you can complain to the{' '}
            <a href="https://ico.org.uk/make-a-complaint/" className={link} target="_blank" rel="noopener noreferrer">
              Information Commissioner&apos;s Office
            </a>.
          </p>
        </Part>

        <p className="mt-12">
          <Link href="/contact" className={link}>Something unclear? Ask me.</Link>
        </p>
      </article>
    </div>
  );
}
