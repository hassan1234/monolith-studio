import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { getService, servicesByDiscipline } from "@/lib/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicesByDiscipline("surfaces").map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService("surfaces", params.slug);
  if (!s) return {};
  return pageMeta(`/surfaces/${s.slug}`);
}

export default function Page({ params }: { params: { slug: string } }) {
  const service = getService("surfaces", params.slug);
  if (!service) notFound();
  const siblings = servicesByDiscipline("surfaces").filter((s) => s.slug !== service.slug);
  return <ServiceDetail service={service} siblings={siblings} />;
}
