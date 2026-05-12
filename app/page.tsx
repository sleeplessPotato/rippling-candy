import { getSupabase } from '@/lib/supabase';
import type { Database } from '@/lib/database.types';
import FeedCard from '@/components/FeedCard';

export const revalidate = 3600;

type FeedRow = Pick<
  Database['public']['Tables']['ig_feeds']['Row'],
  'id' | 'media_url' | 'ai_summary' | 'permalink' | 'posted_at'
>;

export default async function Page() {
  let feeds: FeedRow[] | null = null;

  try {
    const result = await getSupabase()
      .from('ig_feeds')
      .select('id, media_url, ai_summary, permalink, posted_at')
      .order('posted_at', { ascending: false })
      .limit(12);
    feeds = result.data;
  } catch {
    // Supabase belum dikonfigurasi atau gagal terhubung
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Rippling Candy</h1>
      <p className="text-gray-500 mb-8">Kegiatan terbaru dari Instagram kami</p>
      {!feeds || feeds.length === 0 ? (
        <p className="text-gray-400 text-sm">
          Belum ada postingan. Jalankan sinkronisasi terlebih dahulu.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {feeds.map((feed) => (
            <FeedCard key={feed.id} feed={feed} />
          ))}
        </div>
      )}
    </main>
  );
}
