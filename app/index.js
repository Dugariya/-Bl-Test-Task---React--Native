import { Redirect } from "expo-router";
import { useSelector } from "react-redux";

export default function Index() {
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn);

  return isLoggedIn
    ? <Redirect href="/(app)/products" />
    : <Redirect href="/(auth)/login" />;
}
