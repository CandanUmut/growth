import { getDailyQuote } from '../data/quotes';

export default function QuoteBar() {
  const quote = getDailyQuote();

  return (
    <div className="px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border border-amber-100 dark:border-amber-900/30 rounded-xl text-center">
      <p className="text-sm text-amber-800 dark:text-amber-200 italic font-display leading-relaxed">
        "{quote.text}"
      </p>
      {quote.author && (
        <p className="text-xs text-amber-600 dark:text-amber-400 mt-1 font-medium">
          — {quote.author}
        </p>
      )}
    </div>
  );
}
