import { Button } from '@/components/ui/button';
import content from '@/data/content.json';

export default function AboutPage() {
  const { businessName, description } = content;

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">About {businessName}</h1>
      <div className="prose prose-lg max-w-none">
        <p className="text-xl leading-relaxed mb-6">{description}</p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">Our Mission</h2>
        <p className="mb-6">
          At {businessName}, we believe that technology should empower everyone. Our team is dedicated to building products that are not only powerful but also delightful to use.
        </p>
        <h2 className="text-2xl font-semibold mt-10 mb-4">Our Values</h2>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Integrity in everything we do</li>
          <li>Customer obsession</li>
          <li>Continuous innovation</li>
          <li>Sustainable growth</li>
        </ul>
      </div>
      <div className="mt-10">
        <Button asChild>
          <a href="/">Back to Home</a>
        </Button>
      </div>
    </div>
  );
}
