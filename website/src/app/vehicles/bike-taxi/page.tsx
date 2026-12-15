import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VehicleDetailView } from "@/components/VehicleDetailView";
import { getVehicleBySlug } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Bike Taxi",
  description: "KIDA CABS Bike Taxi — agile single-rider urban and last-mile mobility in Maharashtra.",
};

export default function BikeTaxiPage() {
  const vehicle = getVehicleBySlug("bike-taxi");
  if (!vehicle) notFound();
  return <VehicleDetailView vehicle={vehicle} />;
}
