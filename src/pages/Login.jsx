'use client'

import { useState } from 'react'

export default function Login({ setUser }) {
  const [userOrEmail, setUserOrEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const isValid = () => {
    if (!userOrEmail.trim()) return 'Username or Email is required'
    if (!password.trim()) return 'Password is required'
    return ''
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const err = isValid()
    if (err) {
      setError(err)
      setLoading(false)
      return
    }

    localStorage.setItem('username', userOrEmail)
    setUser(userOrEmail)
    // App.jsx will handle redirect
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 md:bg-gradient-to-br md:from-slate-50 md:to-blue-50 py-12 px-4 sm:px-6 lg:px-8 relative'>
      <div className='absolute inset-0 md:hidden'>
        <svg
          className='absolute inset-0 w-full h-full object-cover'
          xmlns='http://www.w3.org/2000/svg'
          width='100%'
          height='100%'
          viewBox='0 0 800 400'
          preserveAspectRatio='xMidYMid slice'
        >
          <rect fill='#4130FF' width='800' height='400' />
          <defs>
            <radialGradient id='mobile-a' cx='396' cy='281' r='514' gradientUnits='userSpaceOnUse'>
              <stop offset='0' stopColor='#2F56D2' />
              <stop offset='1' stopColor='#4130FF' />
            </radialGradient>
            <linearGradient id='mobile-b' gradientUnits='userSpaceOnUse' x1='400' y1='148' x2='400' y2='333'>
              <stop offset='0' stopColor='#FFFFFF' stopOpacity='0' />
              <stop offset='1' stopColor='#FFFFFF' stopOpacity='0.5' />
            </linearGradient>
          </defs>
          <rect fill='url(#mobile-a)' width='800' height='400' />
          <g fillOpacity='0.4'>
            <circle fill='url(#mobile-b)' cx='267.5' cy='100' r='300' />
            <circle fill='url(#mobile-b)' cx='532.5' cy='100' r='300' />
            <circle fill='url(#mobile-b)' cx='400' cy='70' r='300' />
          </g>
        </svg>

        <div
          className={`
            absolute
            left-1/2
            transform
            -translate-x-1/2
            z-10
            md:hidden
            text-center
            w-full
            px-4
            top-16
            sm:top-8
          `}
        >
          <h3 className='text-3xl font-bold text-white leading-tight'>
            Welcome Back NIVO
          </h3>
        </div>
      </div>

      <div className='max-w-4xl w-full bg-white md:bg-white bg-white/10 md:backdrop-blur-none backdrop-blur-sm rounded-xl shadow-xl border border-slate-200 md:border-slate-200 border-white/20 flex flex-col md:flex-row overflow-hidden relative z-10'>
        {/* Left: Form */}
        <div className='w-full md:w-1/2 md:p-10 p-8 flex flex-col justify-center relative z-10 bg-white'>
          <div className='mb-8'>
            <h2 className='text-4xl font-bold text-slate-900 mb-3'>Sign In</h2>
          </div>

          <form className='space-y-6' onSubmit={handleLogin}>
            <div className='space-y-2'>
              <label htmlFor='userOrEmail' className='block text-sm font-semibold text-slate-700'>
                Username or Email
              </label>
              <input
                id='userOrEmail'
                name='userOrEmail'
                type='text'
                autoComplete='username'
                className='w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-slate-900 placeholder-slate-400 bg-white/90 md:bg-white'
                placeholder='Enter your username or email'
                value={userOrEmail}
                onChange={(e) => setUserOrEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className='space-y-2'>
              <label htmlFor='password' className='block text-sm font-semibold text-slate-700'>
                Password
              </label>
              <div className='relative'>
                <input
                  id='password'
                  name='password'
                  type={showPassword ? 'text' : 'password'}
                  autoComplete='current-password'
                  className='w-full px-4 py-3 pr-12 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-slate-900 placeholder-slate-400 bg-white/90 md:bg-white'
                  placeholder='Enter your password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />
                <button
                  type='button'
                  className='absolute inset-y-0 right-0 px-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors duration-200'
                  tabIndex={-1}
                  onClick={() => setShowPassword((v) => !v)}
                  disabled={loading}
                >
                  {showPassword ? (
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      className='h-5 w-5'
                      fill='none'
                      viewBox='0 0 24 24'
                      stroke='currentColor'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10 0-1.657.402-3.22 1.125-4.575M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      className='h-5 w-5'
                      fill='none'
                      viewBox='0 0 24 24'
                      stroke='currentColor'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M15 12a3 3 0 11-6 0 3 3 0 016 0zm2.121-2.121A9.969 9.969 0 0121 12c0 5.523-4.477 10-10 10a9.969 9.969 0 01-7.071-2.929m14.142-14.142A9.969 9.969 0 0121 12c0 5.523-4.477 10-10 10a9.969 9.969 0 01-7.071-2.929'
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm font-medium'>
                {error}
              </div>
            )}

            <button
              type='submit'
              className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center gap-2'
              disabled={loading}
            >
              {loading && (
                <svg className='animate-spin h-5 w-5 text-white' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                  <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                  <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8v8z'></path>
                </svg>
              )}
              Sign In
            </button>
          </form>
        </div>

        {/* Right: Illustration - Desktop only */}
        <div className='hidden md:flex md:w-1/2 items-start justify-start p-8 relative overflow-hidden'>
          <svg
            className='absolute inset-0 w-full h-full object-cover'
            xmlns='http://www.w3.org/2000/svg'
            width='100%'
            height='100%'
            viewBox='0 0 800 400'
            preserveAspectRatio='xMidYMid slice'
          >
            <rect fill='#4130FF' width='800' height='400' />
            <defs>
              <radialGradient id='a' cx='396' cy='281' r='514' gradientUnits='userSpaceOnUse'>
                <stop offset='0' stopColor='#2F56D2' />
                <stop offset='1' stopColor='#4130FF' />
              </radialGradient>
              <linearGradient id='b' gradientUnits='userSpaceOnUse' x1='400' y1='200' x2='400' y2='333'>
                <stop offset='0' stopColor='#FFFFFF' stopOpacity='0' />
                <stop offset='1' stopColor='#FFFFFF' stopOpacity='0.5' />
              </linearGradient>
            </defs>
            <rect fill='url(#a)' width='800' height='400' />
            <g fillOpacity='0.4'>
              <circle fill='url(#b)' cx='267.5' cy='65' r='300' />
              <circle fill='url(#b)' cx='532.5' cy='65' r='300' />
              <circle fill='url(#b)' cx='400' cy='33' r='300' />
            </g>
          </svg>

          <div className='text-left z-10 h-full flex flex-col justify-start pl-4 pt-4 relative'>
            <h3 className='text-4xl font-bold text-white leading-tight'>
              Welcome
              <br />
              Back
              <br />
              NIVO
            </h3>
          </div>
        </div>
      </div>
    </div>
  )
}
