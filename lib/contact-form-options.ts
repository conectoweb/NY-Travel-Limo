export const eventTypes = [
  "Airport Transfer",
  "Weddings",
  "Night Out",
  "Bachelorette",
  "By Hours",
  "Sweet Sixteen",
  "Prom",
  "New York City Tour",
  "Point to Point",
  "Pick Up & Drop Off",
  "Funeral",
  "Washington DC",
  "Corporate Transportation",
  "Special Event",
  "Atlantic City Casino",
] as const;

export const vehicleOptions = [
  "6 Pass Luxury S.U.V.",
  "7 Pass Lincoln Stretch Limo",
  "10 Pass Luxury Sprinter Van",
  "14 Pass Luxury Sprinter Van",
  "14 Pass Limo",
  "14 Pass Escalade Limo",
  "20 Pass Escalade Limo",
  "24 Pass Mini Bus",
  "36 Pass Bus",
] as const;

export type VehicleOption = (typeof vehicleOptions)[number];

export const vehicleCapacities: Record<VehicleOption, number> = {
  "6 Pass Luxury S.U.V.": 6,
  "7 Pass Lincoln Stretch Limo": 7,
  "10 Pass Luxury Sprinter Van": 10,
  "14 Pass Luxury Sprinter Van": 14,
  "14 Pass Limo": 14,
  "14 Pass Escalade Limo": 14,
  "20 Pass Escalade Limo": 20,
  "24 Pass Mini Bus": 24,
  "36 Pass Bus": 36,
};

export const multipleVehiclesOptions = [
  "Yes",
  "No",
  "Not sure — please recommend the best option",
] as const;

export type MultipleVehiclesOption = (typeof multipleVehiclesOptions)[number];

export function getVehicleCapacity(vehicle: string): number | null {
  return Object.prototype.hasOwnProperty.call(vehicleCapacities, vehicle)
    ? vehicleCapacities[vehicle as VehicleOption]
    : null;
}

export function shouldRequireFleetReview({
  vehicle,
  passengers,
  needsMultipleVehicles,
}: {
  vehicle: string;
  passengers: number | null | undefined;
  needsMultipleVehicles: string | null | undefined;
}): boolean {
  const capacity = getVehicleCapacity(vehicle);
  const exceedsSingleVehicle =
    capacity !== null &&
    typeof passengers === "number" &&
    Number.isInteger(passengers) &&
    passengers > capacity;

  const requestedMultipleOrRecommendation =
    needsMultipleVehicles === "Yes" ||
    needsMultipleVehicles === "Not sure — please recommend the best option";

  return exceedsSingleVehicle || requestedMultipleOrRecommendation;
}
