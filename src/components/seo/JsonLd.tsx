import React from "react";

interface JsonLdProps {
  data?: Record<string, any>;
  schema?: Record<string, any>;
}

export function JsonLd({ data, schema }: JsonLdProps) {
  const payload = data || schema || {};
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}

export function HowToJsonLd({ name, steps }: { name: string; steps: string[] }) {
  return <JsonLd data={{ "@context": "https://schema.org", "@type": "HowTo", name, step: steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })) }} />;
}
