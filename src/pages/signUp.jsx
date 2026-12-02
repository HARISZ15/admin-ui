import AuthLayout from "../components/Layouts/AuthLayout";
import FormSignUp from "../components/Fragments/FormSignUp";

function SignUpPage({ onNavigateSignIn }) {
  return (
    <AuthLayout>
      <FormSignUp onNavigateSignIn={onNavigateSignIn} />
    </AuthLayout>
  );
}

export default SignUpPage;
