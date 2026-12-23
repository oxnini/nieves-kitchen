import { notFound } from 'next/navigation';
import { recipePageData } from '@/lib/recipes/page-data';
import RecipeDetail from '@/components/RecipeDetail';
import RecipeModal from '@/components/RecipeModal';

interface Props {
  params: Promise<{ slug: string }>;
}

// Not static like the full page. The page behind the overlay has no part in this
// route, so when a stored copy is refreshed Next marks it 404, and every later
// click falls back to a full page load.
export const dynamic = 'force-dynamic';

export default async function InterceptedRecipePage({ params }: Props) {
  const { slug } = await params;
  const data = await recipePageData(slug);

  if (!data) notFound();

  return (
    <RecipeModal slug={slug}>
      <RecipeDetail {...data} inModal />
    </RecipeModal>
  );
}
