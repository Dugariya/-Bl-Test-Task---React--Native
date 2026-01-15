import { useRouter } from "expo-router";
import { useFormik } from "formik";
import {
    KeyboardAvoidingView,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { useDispatch } from "react-redux";
import { login } from "../../src/redux/authSlice";
import styles from "../../src/styles/common";
import { getUser } from "../../src/utils/storage";
import { loginSchema } from "../../src/utils/validators";

export default function Login() {
  const dispatch = useDispatch();
  const router = useRouter();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: loginSchema,
    onSubmit: async (values, { setFieldError }) => {
      const user = await getUser();

      if (!user) {
        setFieldError("email", "No user found. Please sign up.");
        return;
      }

      if (
        user.email !== values.email ||
        user.password !== values.password
      ) {
        setFieldError("password", "Invalid email or password");
        return;
      }

      dispatch(login(user));
      router.replace("/(app)/products");
    },
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Login to continue</Text>

        <TextInput
          placeholder="Email"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={formik.handleChange("email")}
          value={formik.values.email}
        />
        {formik.errors.email && (
          <Text style={styles.error}>{formik.errors.email}</Text>
        )}

        <TextInput
          placeholder="Password"
          style={styles.input}
          secureTextEntry
          onChangeText={formik.handleChange("password")}
          value={formik.values.password}
        />
        {formik.errors.password && (
          <Text style={styles.error}>{formik.errors.password}</Text>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={formik.handleSubmit}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
          <Text style={styles.link}>
            Don’t have an account? <Text style={styles.linkBold}>Sign up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
