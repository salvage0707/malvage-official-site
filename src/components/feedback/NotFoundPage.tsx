import { Link } from "@tanstack/react-router";
import { PageFooter } from "#/components/layouts/PageFooter";

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-2xl mx-auto px-6 py-16">
        <div className="space-y-16">
          <div className="space-y-8 text-center">
            <div className="space-y-4">
              <h1 className="text-8xl font-bold text-foreground/20">404</h1>
              <h2 className="text-2xl font-bold">ページが見つかりません</h2>
              <p className="text-base text-foreground/70 font-light leading-relaxed">
                お探しのページは存在しないか、移動した可能性があります。
              </p>
            </div>
            <div className="pt-8">
              <Link
                to="/"
                className="inline-block px-6 py-3 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:opacity-90 transition-opacity"
              >
                ホームに戻る
              </Link>
            </div>
          </div>
        </div>
        <PageFooter />
      </main>
    </div>
  );
}
