import { getListingsForGrid } from "~/server/queries/listings";
import { getPropertiesConfig } from "~/server/queries/website-config";
import { PropertyHeader } from "./propertygrid/PropertyHeader";
import { PropertyGridContent } from "./propertygrid/PropertyGridContent";
import { PropertyButton } from "./propertygrid/PropertyButton";

export async function PropertyGrid() {
  // Fetch listings and configuration data from the database
  const [listings, config] = await Promise.all([
    getListingsForGrid(12),
    getPropertiesConfig(),
  ]);

  
  // Get configuration from database
  const { title, subtitle, buttonText } = config;

  return (
    <section className="pb-12 pt-16 sm:pb-16 lg:pb-24" id="properties">
      <div className="container">
        <PropertyHeader title={title} subtitle={subtitle} />
        <PropertyGridContent listings={listings} />
        {listings.length > 0 && <PropertyButton text={buttonText} />}
      </div>
    </section>
  );
}
