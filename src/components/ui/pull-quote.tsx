interface PullQuoteProps {
  quote: string;
  source?: string;
}

export function PullQuote({ quote, source }: PullQuoteProps) {
  return (
    <blockquote className="relative my-10 pl-6 sm:pl-8 -ml-2 sm:-ml-4 max-w-2xl">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal rounded-full" />
      <p className="font-serif text-xl sm:text-2xl text-charcoal italic leading-relaxed">
        {quote}
      </p>
      {source && (
        <cite className="block mt-4 text-sm text-warm-gray not-italic">
          {source}
        </cite>
      )}
    </blockquote>
  );
}
