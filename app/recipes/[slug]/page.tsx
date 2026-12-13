import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecipeArticleView } from "@/components/site/recipe-article";
import { getAllRecipes, getRecipe } from "@/lib/recipes";
import { SITE_NAME } from "@/lib/site-brand";

export const revalidate = 3600;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllRecipes().map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) {
    return { title: `レシピが見つかりません | ${SITE_NAME}` };
  }
  return {
    title: `${recipe.title} | ${SITE_NAME}`,
    description: recipe.summary,
  };
}

export default async function RecipePage({ params }: PageProps) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();
  return <RecipeArticleView recipe={recipe} />;
}
