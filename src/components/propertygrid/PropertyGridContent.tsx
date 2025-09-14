"use client";

import type { ListingCardData } from "~/server/queries/listings";
import { PropertyCard } from "~/components/listing-card";

interface PropertyGridContentProps {
  listings: ListingCardData[];
}

export function PropertyGridContent({ listings }: PropertyGridContentProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
      {listings.map((listing) => (
        <PropertyCard key={listing.listingId.toString()} listing={listing} />
      ))}
    </div>
  );
}