import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';
import { summarizeCaption } from '@/lib/groq';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabaseAdmin = getSupabaseAdmin();

  const igRes = await fetch(
    `https://graph.facebook.com/v19.0/${process.env.IG_BUSINESS_ID}/media` +
      `?fields=id,caption,media_url,permalink,timestamp&access_token=${process.env.IG_ACCESS_TOKEN}`
  );
  const igData = await igRes.json();

  if (!igData.data) {
    return NextResponse.json(
      { error: 'Failed to fetch Instagram data', detail: igData },
      { status: 502 }
    );
  }

  let synced = 0;
  for (const post of igData.data) {
    const { data: existing } = await supabaseAdmin
      .from('ig_feeds')
      .select('id')
      .eq('id', post.id)
      .single();
    if (existing) continue;

    // Mirror gambar ke Supabase Storage
    const imgRes = await fetch(post.media_url);
    const imgBuffer = await imgRes.arrayBuffer();
    const fileName = `${post.id}.jpg`;
    await supabaseAdmin.storage
      .from('ig-images')
      .upload(fileName, imgBuffer, { contentType: 'image/jpeg', upsert: true });
    const { data: urlData } = supabaseAdmin.storage
      .from('ig-images')
      .getPublicUrl(fileName);

    const summary = post.caption
      ? await summarizeCaption(post.caption)
      : 'Tidak ada caption.';

    await supabaseAdmin.from('ig_feeds').insert({
      id: post.id,
      media_url: urlData.publicUrl,
      original_url: post.media_url,
      caption: post.caption ?? null,
      ai_summary: summary,
      permalink: post.permalink,
      posted_at: post.timestamp,
    });
    synced++;
  }

  return NextResponse.json({ success: true, synced });
}
