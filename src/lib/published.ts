import { getCollection, type CollectionEntry } from 'astro:content';

type PublishableCollection = 'tech' | 'blog' | 'slides';

/** 今日の日付 (JST) を YYYY-MM-DD で返す */
function todayJst(): string {
	return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/**
 * 公開日 (pubDate) を迎えた記事・スライドだけを返す。
 * 開発サーバーでは下書き確認のため全件返す。
 * 静的ビルドなので、公開日当日に再ビルド（デプロイ）されて初めて公開される。
 */
export async function getPublished<C extends PublishableCollection>(collection: C): Promise<CollectionEntry<C>[]> {
	const entries = await getCollection(collection);
	if (import.meta.env.DEV) return entries;
	const today = todayJst();
	return entries.filter((e) => e.data.pubDate.toISOString().slice(0, 10) <= today);
}
