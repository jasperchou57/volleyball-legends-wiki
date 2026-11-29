import { permanentRedirect, notFound } from "next/navigation";
import { featuredStyles, getStyle } from "@/data/volleyball";

export const dynamicParams = false;
export function generateStaticParams() {
  return [...featuredStyles.map((style) => ({ slug: style.slug })), { slug: "kosumi" }];
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function LegacyFightingStyleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const style = getStyle(slug);

  if (!style) {
    notFound();
  }

  permanentRedirect(`/styles/${style.slug}`);
}
