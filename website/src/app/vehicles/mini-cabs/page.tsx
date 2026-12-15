import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VehicleDetailView } from "@/components/VehicleDetailView";
import { getVehicleBySlug } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Mini Cabs",
  description: "KIDA CABS Mini Cabs — compact climate-controlled 4-passenger city hatchbacks in Maharashtra.",
};

export default function MiniCabsPage() {
  const vehicle = getVehicleBySlug("mini-cabs");
  if (!vehicle) notFound();
  return <VehicleDetailView vehicle={vehicle} />;
}
