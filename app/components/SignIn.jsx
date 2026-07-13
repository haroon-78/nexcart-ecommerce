import { SignInButton } from "@clerk/nextjs";
import React from "react";

function SignIn() {
  return (
    <SignInButton>
      <button className="text-sm font-semibold hover:text-dark hoverEffect">
        SignIn
      </button>
    </SignInButton>
  );
}

export default SignIn;
