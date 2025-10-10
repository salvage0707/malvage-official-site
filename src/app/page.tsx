import { Rocket, PenLine, BookOpen, Github, Twitter } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-2xl mx-auto px-6 py-16">
        {/* Header / Profile */}
        <header className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
              👨‍💻
            </div>
            <div>
              <h1 className="text-2xl font-bold">[名前]</h1>
              <p className="text-muted-foreground">料理人からエンジニアへ</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-3">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="X (Twitter)"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://zenn.dev/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-bold"
              aria-label="Zenn"
            >
              Z
            </a>
          </div>
        </header>

        {/* About */}
        <section className="mb-16">
          <p className="text-muted-foreground leading-relaxed">
            料理の世界からテクノロジーの世界へキャリアチェンジしました。
            料理人として培った丁寧な仕事へのこだわりを、コードに込めています。
          </p>
        </section>

        {/* Activity / Timeline */}
        <section>
          <h2 className="text-xl font-bold mb-8">Activity</h2>

          <div className="relative">
            {/* Timeline vertical line */}
            <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-border" />

            <div className="space-y-12">
              {/* 2025 */}
              <div>
                <h3 className="text-lg font-semibold mb-6 pl-12">2025</h3>
                <div className="space-y-8">
                  <article className="relative pl-12">
                    {/* Timeline icon */}
                    <div className="absolute left-[-4px] top-0 w-8 h-8 rounded-full bg-background flex items-center justify-center border-2 border-primary/20 ring-2 ring-background">
                      <Rocket className="w-4 h-4 text-primary" />
                    </div>

                    <time className="text-sm text-muted-foreground">
                      2025-01-15
                    </time>
                    <h4 className="font-medium mt-1 mb-2">
                      個人サイトをリリース
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Next.js 15 + Tailwind CSS
                      v4で個人ポートフォリオサイトを構築してVercelにデプロイ
                    </p>
                    <div className="flex gap-2">
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                        Next.js
                      </span>
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                        TypeScript
                      </span>
                    </div>
                  </article>

                  <article className="relative pl-12">
                    <div className="absolute left-[-4px] top-0 w-8 h-8 rounded-full bg-background flex items-center justify-center border-2 border-primary/20 ring-2 ring-background">
                      <PenLine className="w-4 h-4 text-primary" />
                    </div>

                    <time className="text-sm text-muted-foreground">
                      2025-01-10
                    </time>
                    <h4 className="font-medium mt-1 mb-2">
                      Zennに「Next.js 15で始めるApp Router入門」を投稿
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      App Routerの基本的な使い方とServer Componentsについて解説
                    </p>
                  </article>
                </div>
              </div>

              {/* 2024 */}
              <div>
                <h3 className="text-lg font-semibold mb-6 pl-12">2024</h3>
                <div className="space-y-8">
                  <article className="relative pl-12">
                    <div className="absolute left-[-4px] top-0 w-8 h-8 rounded-full bg-background flex items-center justify-center border-2 border-primary/20 ring-2 ring-background">
                      <Rocket className="w-4 h-4 text-primary" />
                    </div>

                    <time className="text-sm text-muted-foreground">
                      2024-12-20
                    </time>
                    <h4 className="font-medium mt-1 mb-2">
                      ToDoアプリをGitHubで公開
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      学習用に作成したToDoアプリをオープンソースとして公開
                    </p>
                    <div className="flex gap-2">
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                        React
                      </span>
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                        TypeScript
                      </span>
                    </div>
                  </article>

                  <article className="relative pl-12">
                    <div className="absolute left-[-4px] top-0 w-8 h-8 rounded-full bg-background flex items-center justify-center border-2 border-primary/20 ring-2 ring-background">
                      <PenLine className="w-4 h-4 text-primary" />
                    </div>

                    <time className="text-sm text-muted-foreground">
                      2024-11-05
                    </time>
                    <h4 className="font-medium mt-1 mb-2">
                      Zennに「TypeScriptの型安全性を活かす実践テクニック」を投稿
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      実務で使える型定義のパターンとTips
                    </p>
                  </article>

                  <article className="relative pl-12">
                    <div className="absolute left-[-4px] top-0 w-8 h-8 rounded-full bg-background flex items-center justify-center border-2 border-primary/20 ring-2 ring-background">
                      <BookOpen className="w-4 h-4 text-primary" />
                    </div>

                    <time className="text-sm text-muted-foreground">
                      2024-09-15
                    </time>
                    <h4 className="font-medium mt-1 mb-2">Reactの学習を開始</h4>
                    <p className="text-sm text-muted-foreground">
                      公式ドキュメントとUdemyの講座でReactを集中的に学習
                    </p>
                  </article>

                  <article className="relative pl-12">
                    <div className="absolute left-[-4px] top-0 w-8 h-8 rounded-full bg-background flex items-center justify-center border-2 border-primary/20 ring-2 ring-background">
                      <Github className="w-4 h-4 text-primary" />
                    </div>

                    <time className="text-sm text-muted-foreground">
                      2024-06-01
                    </time>
                    <h4 className="font-medium mt-1 mb-2">
                      GitHubアカウントを作成して活動開始
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      学習した内容をGitHubで管理し始める
                    </p>
                  </article>
                </div>
              </div>

              {/* 2023 */}
              <div>
                <h3 className="text-lg font-semibold mb-6 pl-12">2023</h3>
                <div className="space-y-8">
                  <article className="relative pl-12">
                    <div className="absolute left-[-4px] top-0 w-8 h-8 rounded-full bg-background flex items-center justify-center border-2 border-primary/20 ring-2 ring-background">
                      <BookOpen className="w-4 h-4 text-primary" />
                    </div>

                    <time className="text-sm text-muted-foreground">
                      2023-08-10
                    </time>
                    <h4 className="font-medium mt-1 mb-2">
                      プログラミング学習を開始
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      HTML/CSS/JavaScriptの基礎から学習をスタート
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            © 2025 [名前]
          </p>
        </footer>
      </main>
    </div>
  );
}
