import * as Location from 'expo-location';

export type Coordinates = {
  latitude: number;
  longitude: number;
};

// Temporary coordinates for development testing only.
export const TEST_VENUE = {
  latitude: 10.000000,
  longitude: 10.000000,
};

export async function getCurrentLocation(): Promise<Coordinates> {
  const { status } = await Location.requestForegroundPermissionsAsync();

  if (status !== 'granted') {
    throw new Error('Location permission was not granted.');
  }

  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
}

export function distanceMeters(
  first: Coordinates,
  second: Coordinates
): number {
  const earthRadius = 6371000;

  const toRadians = (degrees: number) =>
    (degrees * Math.PI) / 180;

  const latitudeDifference = toRadians(
    second.latitude - first.latitude
  );

  const longitudeDifference = toRadians(
    second.longitude - first.longitude
  );

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(first.latitude)) *
      Math.cos(toRadians(second.latitude)) *
      Math.sin(longitudeDifference / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
}

export function isWithinCheckInRange(
  currentLocation: Coordinates,
  venueLocation: Coordinates
): boolean {
  return distanceMeters(currentLocation, venueLocation) <= 200;
}