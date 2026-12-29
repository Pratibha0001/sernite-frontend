import { Link, useNavigate } from 'react-router-dom'

import {
  LogIn,
  UserPlus,
  LayoutDashboard,
  UserRound,
  Monitor,
  Info
} from 'lucide-react'

import { Page, Form } from '../ui'
import { read, save } from '../api'
import { hashSecret, normalizeEmail } from '../auth'
import '../styles/auth.css'


// Existing password hashing

const features = [
  {
    title: 'Personal dashboard',
    icon: LayoutDashboard
  },
  {
    title: 'Your Sernite account',
    icon: UserRound
  },
  {
    title: 'Simple account access',
    icon: Monitor
  }
]


export default function AuthForm({ register }) {

  const nav = useNavigate()

  const AuthIcon = register ? UserPlus : LogIn


  // Existing authentication logic

  const done = async d => {

    const email = normalizeEmail(d.email)

    const users = read('users')

    const found = users.find(u => normalizeEmail(u.email) === email)

    const pass = await hashSecret(d.password)

    if (register) {

      if (found) {

        return 'This email is already registered. Please log in.'

      }

      save('users', [
        ...users,
        {
          name: d.name,
          email,
          pass,
          date: new Date().toLocaleString()
        }
      ])

    } else if (!found || found.pass !== pass) {

      return 'Email or password is incorrect.'

    }

    save('user', [{ email }])

    nav('/dashboard')

  }


  return (

    <Page
      title={register ? 'Create account' : 'Log in'}
      intro="Demo accounts are saved in this browser only."
    >

      <section
        className="auth-page-section"
        aria-labelledby="auth-form-heading"
      >

        <div className="auth-page-layout">

          {/* Left Information Panel */}

          <div className="auth-info-panel">

            <div className="auth-brand">
              Sernite
            </div>

            <div className="auth-info-content">

              <span className="auth-eyebrow">

                {register
                  ? 'GET STARTED'
                  : 'WELCOME BACK'}

              </span>

              <h2>

                {register
                  ? 'Start your journey with us.'
                  : 'Welcome back!'}

              </h2>

              <p>

                {register
                  ? 'Create your account to get started with Sernite.'
                  : 'Sign in to access your Sernite account.'}

              </p>

              <ul className="auth-features">

                {features.map(feature => {

                  const Icon = feature.icon

                  return (

                    <li key={feature.title}>

                      <div className="auth-feature-icon">

                        <Icon
                          size={22}
                          aria-hidden="true"
                        />

                      </div>

                      <span>{feature.title}</span>

                    </li>

                  )
                })}

              </ul>

            </div>


            {/* Demo Account Notice */}

            <div className="auth-demo-notice">

              <Info
                size={20}
                aria-hidden="true"
              />

              <p>
                Demo accounts are saved in this
                browser only.
              </p>

            </div>

          </div>


          {/* Right Form Panel */}

          <div className="auth-form-panel">

            <div className="auth-form-icon">

              <AuthIcon
                size={30}
                aria-hidden="true"
              />

            </div>

            <h2 id="auth-form-heading">

              {register ? 'Create account' : 'Log in'}

            </h2>

            <p className="auth-form-description">

              {register
                ? 'Fill in your details to create an account.'
                : 'Enter your details to continue.'}

            </p>


            {/* Existing Shared Form */}

            <Form
              key={String(register)}
              fields={
                register
                  ? ['name', 'email', 'password']
                  : ['email', 'password']
              }
              button={
                register
                  ? 'Create account'
                  : 'Log in'
              }
              onDone={done}
              passwordMode={register ? 'new-password' : 'current-password'}
              confirmPassword={!!register}
              passwordHelp={!register && <Link className="forgot-password-link" to="/forgot-password">Forgot password?</Link>}
            />


            {/* Login/Register Navigation */}

            <div className="auth-switch">

              <p>

                {register
                  ? 'Already registered?'
                  : "Don't have an account?"}

              </p>

              <Link
                to={register ? '/login' : '/register'}
              >

                {register
                  ? 'Log in'
                  : 'Create an account'}

              </Link>

            </div>

          </div>

        </div>

      </section>

    </Page>

  )
}