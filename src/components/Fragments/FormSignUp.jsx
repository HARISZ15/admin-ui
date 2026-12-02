import LabeledInput from "../Elements/LabeledInput";
import Button from "../Elements/Button";
import GoogleButton from "../Elements/GoogleButton";

function FormSignUp({ onNavigateSignIn }) {
  return (
    <>
      {/* form start */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-center text-defaultBlack mb-8">
          Create an account
        </h2>
        <form action="">
          <div className="mb-6">
            <LabeledInput
              label="Name"
              id="name"
              type="text"
              placeholder="Haryono FC"
              name="name"
            />
          </div>
          <div className="mb-6">
            <LabeledInput
              label="Email Address"
              id="email"
              type="email"
              placeholder="hello@example.com"
              name="email"
            />
          </div>
          <div className="mb-5">
            <LabeledInput
              label="Password"
              id="password"
              type="password"
              placeholder="••••••••••••••"
              name="password"
              showPasswordToggle
            />
          </div>
          <div className="mb-4 text-xs text-gray-01">
            By continuing, you agree to our{" "}
            <a href="#terms" className="text-primary hover:underline">
              terms of service.
            </a>
          </div>
          <Button type="submit">Sign up</Button>
        </form>
      </div>
      {/* form end */}
      {/* teks start */}
      <div className="relative my-9 px-7 flex flex-col justify-center items-center text-xs text-gray-03">
        <div className="border border-gray-05 w-full"></div>
        <div className="px-2 bg-special-mainBg absolute">or sign up with</div>
      </div>
      {/* teks end */}
      {/* sign up with google start */}
      <div className="mb-8">
        <GoogleButton />
      </div>
      {/* sign up with google end */}
      {/* link start */}
      <div className="flex justify-center text-sm">
        <span className="text-gray-02">Already have an account?&nbsp;</span>
        <a
          href="#signin"
          onClick={(e) => {
            if (onNavigateSignIn) {
              e.preventDefault();
              onNavigateSignIn();
            }
          }}
          className="text-primary font-bold cursor-pointer"
        >
          Sign in here
        </a>
      </div>
      {/* link end */}
    </>
  );
}

export default FormSignUp;
