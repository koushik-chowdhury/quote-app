import { useEffect, useState } from 'react';

export default function App() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const res = await fetch('https://api.freeapi.app/api/v1/public/quotes');
        const data = await res.json();

        setQuotes(data.data.data);
      } catch (error) {
        console.error('Error fetching quotes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuotes();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">Quotes Gallery</h1>

        <p className="text-center text-slate-400 mb-10">Discover inspiring quotes from great minds.</p>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-lg">Loading quotes...</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {quotes.map((quote) => (
              <div
                key={quote.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500 transition-all"
              >
                <div className="text-5xl text-indigo-500 mb-4">"</div>

                <p className="text-slate-200 leading-relaxed mb-6">{quote.content}</p>

                <div className="border-t border-slate-800 pt-4">
                  <h3 className="font-semibold text-indigo-400">{quote.author}</h3>

                  {quote.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {quote.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 text-xs bg-slate-800 rounded-full text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
