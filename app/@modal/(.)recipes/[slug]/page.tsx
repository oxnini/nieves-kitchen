import { notFound } from 'next/navigation';
import { recipePageData, recipeSlugs } from '@/lib/recipes/page-data';
import RecipeDetail from '@/components/RecipeDetail';
import RecipeModal from '@/components/RecipeModal';

interface Props {
  params: Promise<{ slug: string }>;
}

export const revalidate = 300; // as the full page
export const generateStaticParams = recipeSlugs;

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
