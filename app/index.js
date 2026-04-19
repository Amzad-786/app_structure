import { Redirect } from 'expo-router';

export default function Entry() {
  // Yahan aap apna auth check logic laga sakte hain
  const isLoggedIn = true; 

  if (!isLoggedIn) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(tabs)" />;
}