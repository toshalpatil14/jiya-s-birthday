import { Heart, ArrowUp } from 'lucide-react';
import { SCRAPBOOK_META } from '../data/scrapbookData';

export default function Footer() {
  return (
    <footer className="border-t border-beige-warm bg-cream-soft px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="flex items-center justify-center gap-1.5 font-serif text-lg font-medium text-brown-dark sm:justify-start">
            <span>Made with</span>
            <Heart className="h-4 w-4 fill-blush-deep text-blush-deep" />
            <span>
              for {SCRAPBOOK_META.recipientName} by {SCRAPBOOK_META.creatorName} (
              {SCRAPBOOK_META.creatorAlias})
            </span>
          </p>
          <p className="mt-1 font-handwriting text-lg text-brown-muted">
            Wishing you the happiest birthday and brightest year ahead.
          </p>
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 rounded-full border border-beige-warm bg-cream px-4 py-2 text-xs font-medium text-brown-muted transition-colors hover:bg-beige hover:text-brown-dark"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
