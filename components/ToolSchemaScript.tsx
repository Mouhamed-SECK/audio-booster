import type { BreadcrumbItem, FAQItem } from '@/lib/seo-schemas';
import {
  combineSchemasAsGraph,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateHowToSchema,
  generateSoftwareApplicationSchema,
} from '@/lib/seo-schemas';
import { SITE_URL } from '@/lib/constants';

interface ToolSchemaScriptProps {
  breadcrumbs: BreadcrumbItem[];
  faqs: FAQItem[];
  toolName: string;
  description: string;
  pageUrl: string;
  howToSteps: { name: string; text: string }[];
}

export default function ToolSchemaScript({
  breadcrumbs,
  faqs,
  toolName,
  description,
  pageUrl,
  howToSteps,
}: ToolSchemaScriptProps) {
  const absoluteUrl = pageUrl.startsWith('http') ? pageUrl : `${SITE_URL}${pageUrl}`;

  const schema = combineSchemasAsGraph(
    generateBreadcrumbSchema(breadcrumbs),
    generateFAQSchema(faqs),
    generateSoftwareApplicationSchema({
      name: toolName,
      description,
      url: absoluteUrl,
    }),
    generateHowToSchema(`${toolName} workflow`, description, howToSteps)
  );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
