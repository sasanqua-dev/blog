import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 記事のURLは frontmatter の `id` から決まる。
 * タイトルやファイル名を変えてもURLが変わらないよう、`id` は一度決めたら変更しないこと。
 */
const postId = ({ data }: { data: Record<string, unknown> }) => {
	if (typeof data.id !== 'string' || !/^[a-z0-9]+$/.test(data.id)) {
		throw new Error(`frontmatter の id (英小文字・数字) が必要です: ${JSON.stringify(data.title)}`);
	}
	return data.id;
};

const postSchema = ({ image }: { image: () => z.ZodType }) =>
	z.object({
		id: z.string(),
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.optional(image()),
	});

const tech = defineCollection({
	loader: glob({ base: './src/content/tech', pattern: '**/*.{md,mdx}', generateId: postId }),
	schema: postSchema,
});

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}', generateId: postId }),
	schema: postSchema,
});

const slides = defineCollection({
	loader: glob({
		base: './slides',
		pattern: '*/slides.md',
		generateId: postId,
	}),
	schema: z.object({
		id: z.string(),
		title: z.string(),
		description: z.string().optional(),
		pubDate: z.coerce.date(),
		event: z.string().optional(),
	}),
});

export const collections = { tech, blog, slides };
