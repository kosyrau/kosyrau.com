// Pictures for link previews, made when the site is built: the site's own (/og/site.jpg) and one for each article, from its cover.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sharePicture } from '../../lib/share';

export const getStaticPaths = async () => {
  const covers = new Set((await getCollection('blog', (e) => e.data.cover)).map((e) => e.id.split('/')[0]));
  return [
    { params: { print: 'site' }, props: { file: 'src/assets/art/surveyor.webp' } },
    ...[...covers].map((slug) => ({ params: { print: `blog/${slug}` }, props: { file: `src/content/blog/${slug}/cover.webp` } })),
  ];
};

export const GET: APIRoute = async ({ props }) => new Response(await sharePicture(props.file), { headers: { 'Content-Type': 'image/jpeg' } });
