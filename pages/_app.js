import '/styles/globals.css'
import { ClerkProvider } from '@clerk/nextjs'
import Head from 'next/head'
import Header from '../components/Header'
import { SpeedInsights } from '@vercel/speed-insights/react'

const MyApp = ({ Component, pageProps }) => {
  return (
    <ClerkProvider {...pageProps}>
      <div className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500">
        <Head>
          <title>Clerk + Netlify Starter</title>
          <link rel="icon" href="/favicon.ico" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />
        </Head>
        <Header />
        <Component {...pageProps} />
        <SpeedInsights />
      </div>
    </ClerkProvider>
  )
}

export default MyApp
