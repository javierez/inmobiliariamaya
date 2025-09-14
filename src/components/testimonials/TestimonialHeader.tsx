"use client";

interface TestimonialHeaderProps {
  title: string;
  subtitle: string;
}

export function TestimonialHeader({ title, subtitle }: TestimonialHeaderProps) {
  return (
    <div className="mb-12 text-center">
      <h2 className="mb-2 text-3xl font-bold">{title}</h2>
      <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
    </div>
  );
}
