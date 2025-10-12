"use client";

import { useEffect } from "react";
import { PageFooter } from "@/components/layouts/PageFooter";

// biome-ignore lint/suspicious/noShadowRestrictedNames: Next.js error page convention
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // エラーをログに記録
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-2xl mx-auto px-6 py-16">
        <div className="space-y-16">
          <div className="space-y-8 text-center">
            <div className="space-y-4">
              <h1 className="text-8xl font-bold text-foreground/20">Error</h1>
              <h2 className="text-2xl font-bold">エラーが発生しました</h2>
              <p className="text-base text-foreground/70 font-light leading-relaxed">
                予期しないエラーが発生しました。
                <br />
                もう一度お試しください。
              </p>
            </div>

            <div className="pt-8 flex gap-4 justify-center">
              <button
                type="button"
                onClick={reset}
                className="inline-block px-6 py-3 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:opacity-90 transition-opacity"
              >
                再試行
              </button>
              <a
                href="/"
                className="inline-block px-6 py-3 text-sm font-medium text-foreground bg-secondary rounded-lg hover:opacity-90 transition-opacity"
              >
                ホームに戻る
              </a>
            </div>
          </div>
        </div>
        <PageFooter />
      </main>
    </div>
  );
}
