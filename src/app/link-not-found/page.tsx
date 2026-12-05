import type { Metadata } from 'next'
import Link from 'next/link'
import { LinkIcon } from 'lucide-react'
import { AuthLayout } from '@/components/auth-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata: Metadata = {
  title: 'Link not found',
  robots: { index: false },
}

export default function LinkNotFoundPage() {
  return (
    <AuthLayout>
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <LinkIcon className="size-5" aria-hidden />
          </div>
          <CardTitle>
            <h1>This link doesn&apos;t exist</h1>
          </CardTitle>
          <CardDescription>The short link you opened doesn&apos;t lead anywhere.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <p>
            Check that the address was copied in full — short codes are case-sensitive. The link may also have been
            deleted by its owner.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full" nativeButton={false} render={<Link href="/" />}>
            Go to ShortLink
          </Button>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
