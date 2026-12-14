"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { CheckCircle2, Loader2, Lock } from "lucide-react";
import { subscribeAction, unsubscribeAction } from "@/lib/subscription-actions";

export function HeaderSubscriptionControls({
  subscribed,
}: {
  subscribed: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = () => {
    setError(null);
    startTransition(async () => {
      const result = await subscribeAction();
      if (result.error) {
        setError(result.error);
      } else {
        router.refresh();
      }
    });
  };

  const handleUnsubscribe = () => {
    setError(null);
    startTransition(async () => {
      const result = await unsubscribeAction();
      if (result.error) {
        setError(result.error);
      } else {
        router.refresh();
      }
    });
  };

  if (subscribed) {
    return (
      <div className="flex items-center gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
          data-testid="subscription-badge"
        >
          <CheckCircle2 className="size-3.5" aria-hidden="true" />
          Subscribed
        </span>
        <button
          type="button"
          onClick={handleUnsubscribe}
          disabled={isPending}
          className="inline-flex h-8 items-center justify-center rounded-md border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 disabled:opacity-50"
        >
          {isPending ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : (
            "Unsubscribe"
          )}
        </button>
        {error && (
          <span role="alert" className="sr-only">
            {error}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleSubscribe}
        disabled={isPending}
        className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md bg-neutral-950 px-3.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50"
      >
        {isPending ? (
          <>
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            Subscribing…
          </>
        ) : (
          "Subscribe"
        )}
      </button>
      {error && (
        <span role="alert" className="sr-only">
          {error}
        </span>
      )}
    </div>
  );
}

export function PaywallSubscribeCta() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = () => {
    setError(null);
    startTransition(async () => {
      const result = await subscribeAction();
      if (result.error) {
        setError(result.error);
      } else {
        router.refresh();
      }
    });
  };

  return (
    <section
      aria-label="Subscription required"
      className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8"
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-600">
        <Lock className="size-3.5" aria-hidden="true" />
        Subscriber-only story
      </div>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-neutral-950">
        Subscribe to Vercel Daily to read the full article
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-600">
        Get instant, unlimited access to every engineering deep dive, changelog
        release, and customer story. Free anonymous session access — no account
        required.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleSubscribe}
          disabled={isPending}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50"
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Activating access…
            </>
          ) : (
            "Subscribe to unlock"
          )}
        </button>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
