'use client';

import {
  useQuotesContext,
  useQuotesDispatchContext,
} from '@/app/QuotesContext';

export default function UserQuotes() {
  const {quotes} = useQuotesContext();
  const {handleUnlike} = useQuotesDispatchContext();

  console.log(quotes);
  const likedQuotes = () => quotes.filter((quote) => quote.likedBy > 0);

  return (
    <main className='min-h-dvh text-center'>
      <h1 className='text-4xl font-bold my-12'>Liked Quotes</h1>
      {likedQuotes().length > 0 &&
        likedQuotes().map((quote) => (
          <div
            key={quote.quote}
            className='w-md mx-auto bg-slate-700 p-10 rounded-md flex flex-col my-6'
          >
            <button
              onClick={() => handleUnlike(quote)}
              className='self-end hover:cursor-pointer text-2xl'
            >
              ❤️
            </button>
            <div>
              <h2 className="text-xl font-semibold">{quote.quote}</h2>
<p className="text-sm text-slate-300">{quote.author}</p>
            </div>
          </div>
        ))}
    </main>
  );
}