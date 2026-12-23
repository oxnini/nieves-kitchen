import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getRecipe } from '@/lib/recipes/get';
import { breadcrumbJsonLd, recipeJsonLd } from '@/lib/recipes/jsonld';
import { recipeDescription, recipeTitle } from '@/lib/seo';
import { SITE_NAME } from '@/lib/site';
import { dbToRecipe } from '@/lib/types';
import { recipePageData, recipeSlugs } from '@/lib/recipes/page-data';
import RecipeDetail from '@/components/RecipeDetail';

interface Props {
  params: Promise<{ slug: string }>;
}

/** Static, rebuilt at most every five minutes: the page is on the CDN, not
    made for each visitor. */
export const revalidate = 300; // = CATALOGUE_REVALIDATE (must be a literal)
export const generateStaticParams = recipeSlugs;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await getRecipe(slug);

  // An unknown slug is a real 404 from the page's notFound().
  if (!data) return {};

  const recipe = dbToRecipe(data);
  // Search results get the words people type; a shared link just names the dish.
  const title = `${data.title} · ${SITE_NAME}`;
  // The share image comes from ./opengraph-image.tsx (the dish photo as a
  // 1200x630 JPEG) as og:image; X falls back to it for the large card.
  return {
    title: recipeTitle(recipe),
    description: recipeDescription(recipe),
    alternates: { canonical: `/recipes/${slug}` },
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      locale: 'en_GB',
      title,
      description: data.quote,
      url: `/recipes/${slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: data.quote,
    },
  };
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params;
  const data = await recipePageData(slug);

  if (!data) notFound();

  // `<` escaped so recipe text can never close the script element.
  const jsonLd = JSON.stringify([recipeJsonLd(data.recipe, slug, data.ratings), breadcrumbJsonLd(data.recipe, slug)]).replace(/</g, '\\u003c');
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <RecipeDetail {...data} />
    </>
  );
}
