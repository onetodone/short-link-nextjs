import { LegalLinks } from '@/components/legal/legal-links'

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 p-4 text-sm text-muted-foreground sm:px-8">
        <LegalLinks />
        <p>
          <a
            href="https://onetodone.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            OneToDone
          </a>{' '}
          &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
