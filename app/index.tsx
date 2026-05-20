import { Redirect } from 'expo-router';

export default function Index() {
  // Redirect to the camera tab by default
  return <Redirect href="/(tabs)/camera" />;
}
