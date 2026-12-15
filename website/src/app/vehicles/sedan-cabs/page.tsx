import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VehicleDetailView } from "@/components/VehicleDetailView";
import { getVehicleBySlug } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Sedan Cabs",
  description: "KIDA CABS Sedan Cabs — spacious 4-passenger sedans for airport transfers and highway routes.",
};

export default function SedanCabsPage() {
  const vehicle = getVehicleBySlug("sedan-cabs");
  if (!vehicle) notFound();
  return <VehicleDetailView vehicle={vehicle} />;
}
