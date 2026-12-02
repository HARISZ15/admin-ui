import React from 'react'
import AuthLayout from '../components/Layouts/AuthLayout'
import FormSignIn from '../components/Fragments/FormSignIn'

function signIn({ onNavigateSignUp }) {
  return (
        <AuthLayout>
            <FormSignIn onNavigateSignUp={onNavigateSignUp}/>
        </AuthLayout>
  )
}

export default signIn