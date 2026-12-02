import LabeledInput from '../Elements/LabeledInput'
import Button from '../Elements/Button'
import CheckBox from '../Elements/CheckBox'
import GoogleButton from '../Elements/GoogleButton'

function FormSignIn({ onNavigateSignUp }) {
  return (
    <>
     {/* form start */}
        <div className="mt-16">
          <form action="">
            <div className="mb-6">
             <LabeledInput
             label="Email Address"
             id="email"
             type="email"
             placeholder="hello@example.com"
             name="email"
             />
            </div>
            <div className="mb-6">
             <LabeledInput
             label="Password"
             id="password"
             type="password"
             placeholder="••••••••"
             name="password"
             />
            </div>
            <div className="mb-3">
              <CheckBox
              label="Keep me signed in"
              id="status"
              type="checkbox"
              name="status"
              />   
            </div>
            <Button>Login</Button>
          </form>
        </div>
        {/* form end */}
        				{/* teks start */}
        <div className="my-9 px-7 flex flex-col justify-center items-center text-xs text-gray-03">
          <div className="border border-gray-05 w-full"></div>
          <div className="px-2 bg-special-mainBg absolute"> or sign in with</div>
        </div>
        {/* teks end */}
        {/* sign in with google start */}
        <div className="mb-8">
          <GoogleButton />
        </div>
        {/* sign in with google end */}
        {/* link start */}
        <div className="flex justify-center">
          <a
            href="#signup"
            onClick={(e) => {
              if (onNavigateSignUp) {
                e.preventDefault();
                onNavigateSignUp();
              }
            }}
            className="text-primary text-sm font-bold cursor-pointer"
          >
            Create an account
          </a>
        </div>
        {/* link end */}
    </>
  )
}

export default FormSignIn