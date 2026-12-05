'use client'

import { ArrowRight, ChevronRight, UserRound, X } from 'lucide-react'
import Link from '@/components/navigation-link'
import { useRef } from 'react'

export function GetStartedButton({ size = 'default' }: { size?: 'default' | 'large' }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const open = () => dialogRef.current?.showModal()
  const close = () => dialogRef.current?.close()

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className={`group inline-flex items-center gap-2 rounded-xl bg-hero-cta font-bold text-hero-foreground shadow-lg transition-colors hover:bg-hero-cta/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-accent ${
          size === 'large' ? 'px-8 py-4 text-lg' : 'px-4 py-2.5 text-sm md:px-8 md:py-4 md:text-lg'
        }`}
      >
        Get Started
        <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="signup-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        className="signup-dialog m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-hero/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col gap-6 p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 id="signup-dialog-title" className="text-2xl font-bold text-balance">
                Get started with Edge
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Choose how you want to sign up.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <Link
            href="/signup"
            onClick={close}
            className="group flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-brand hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-brand"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
              <UserRound aria-hidden="true" className="size-6" />
            </span>
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="font-semibold">Sign up as a Customer</span>
              <span className="text-sm leading-relaxed text-muted-foreground">
                Open your business account in 8 simple steps.
              </span>
            </span>
            <ChevronRight
              aria-hidden="true"
              className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand"
            />
          </Link>

          <p className="text-center text-sm text-muted-foreground">
            Already started?{' '}
            <Link href="/signup" onClick={close} className="font-semibold text-brand hover:underline">
              Continue your application
            </Link>
          </p>
        </div>
      </dialog>
    </>
  )
}
