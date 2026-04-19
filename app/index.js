import { Redirect } from "expo-router";

export default function Entry() {
  const isLoggedIn = false; // later Redux se lo

  return isLoggedIn
    ? <Redirect href="/(tabs)/index" />
    : <Redirect href="/(auth)/login" />;
}