import { permanentRedirect, notFound } from "next/navigation";
import { abilities, getAbility } from "@/data/volleyball";

export const dynamicParams = false;
export function generateStaticParams() {
  return abilities.map((ability) => ({ slug: ability.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function LegacySubAbilityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const ability = getAbility(slug);

  if (!ability) {
    notFound();
  }

  permanentRedirect(`/abilities/${ability.slug}`);
}
