import type { Metadata } from "next";
import { LegalPage, generateLegalMetadata } from "../components/LegalPage";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generateLegalMetadata({ locale, namespace: "terms" });
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  return <LegalPage locale={locale} namespace="terms" />;
}
