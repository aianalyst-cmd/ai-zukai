import { TermsExplorer } from "@/components/TermsExplorer";
import { getAllRecipes } from "@/lib/recipes";
import { definedTermSetJsonLd, websiteJsonLd } from "@/lib/seo";
import { fetchAllTerms } from "@/lib/terms-server";

/** Supabase の追加・更新を再デプロイなしで反映（最大5分） */
export const revalidate = 300;

export default async function Page() {
  const terms = await fetchAllTerms();
  const recipes = getAllRecipes();
  const websiteLd = websiteJsonLd();
  const termSetLd = definedTermSetJsonLd();

  // レシピを主役に、用語はサブ資産として初回HTMLに載せる（SEO/SSR優先）
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termSetLd) }}
      />
      <TermsExplorer initialTerms={terms} initialCategory="all" recipes={recipes} />
    </>
  );
}
