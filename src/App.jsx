
import { useState } from "react";
import "./App.css";

import SignInPage from "./pages/signIn.jsx";
import SignUpPage from "./pages/signup.jsx";

function App() {
  const [page, setPage] = useState(() => {
    return window.location.pathname.toLowerCase() === "/signin"
      ? "signin"
      : "signup";
  });

  return (
    <>
      {page === "signin" ? (
        <SignInPage
          onNavigateSignUp={() => setPage("signup")}
        />
      ) : (
        <SignUpPage
          onNavigateSignIn={() => setPage("signin")}
        />
      )}
    </>
  );
}

export default App;
