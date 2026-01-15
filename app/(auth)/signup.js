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
import styles from "../../src/styles/common";
import { saveUser } from "../../src/utils/storage";
import { signupSchema } from "../../src/utils/validators";

export default function Signup() {
  const router = useRouter();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: signupSchema,
    onSubmit: async (values) => {
      await saveUser(values);
      router.replace("/(auth)/login");
    },
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Create Account 🚀</Text>
        <Text style={styles.subtitle}>Sign up to get started</Text>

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
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace("/(auth)/login")}>
          <Text style={styles.link}>
            Already have an account?{" "}
            <Text style={styles.linkBold}>Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
