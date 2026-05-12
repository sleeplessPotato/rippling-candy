interface Feed {
  id: string;
  media_url: string;
  ai_summary: string | null;
  permalink: string | null;
  posted_at: string | null;
}

export default function FeedCard({ feed }: { feed: Feed }) {
  return (
    <div className="border border-gray-200 rounded-xl shadow-sm overflow-hidden bg-white hover:shadow-md transition-shadow">
      <img
        src={feed.media_url}
        alt="Instagram post"
        className="w-full h-52 object-cover"
      />
      <div className="p-4 space-y-2">
        <p className="text-sm text-gray-700 leading-relaxed">
          {feed.ai_summary ?? 'Tidak ada ringkasan.'}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-gray-400">
            {feed.posted_at
              ? new Date(feed.posted_at).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })
              : ''}
          </span>
          {feed.permalink && (
            <a
              href={feed.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-500 hover:underline"
            >
              Lihat di Instagram →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
