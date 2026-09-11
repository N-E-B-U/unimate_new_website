import type { Metadata } from 'next'
import { DeleteAccountForm } from '@/components/ui/DeleteAccountForm'
import { Footer } from '@/components/layout/Footer'
import { SUPPORT_EMAIL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Delete Account — Unimate',
  description: 'Request deletion of your Unimate account.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
}

export default function DeleteAccountPage() {
  return (
    <div className="w-full">
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto max-w-lg px-4 sm:px-6">
          <h1 className="font-display text-4xl md:text-5xl text-black text-center mb-3">
            Delete Account
          </h1>
          <p className="text-center text-gray-600 font-bold mb-4">
            Request the deletion of your Unimate account.
          </p>
          <p className="text-center text-sm text-gray-500 mb-10">
            Submit the form below and our team will manually delete your account and associated
            data. If you have questions, email us at{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-brand-magenta font-bold hover:underline">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
          <DeleteAccountForm />
        </div>
      </section>
      <Footer />
    </div>
  )
}
