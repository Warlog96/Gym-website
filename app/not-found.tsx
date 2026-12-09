import Link from 'next/link'
import { PageHead } from '@/components/shared'

export default function NotFound() {
  return <PageHead label="404" title="Page not found."><p>Check the address or return to the home page.</p><Link className="button" href="/">Return Home</Link></PageHead>
}
