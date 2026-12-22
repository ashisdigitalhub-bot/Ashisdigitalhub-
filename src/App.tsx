import { SpeedInsights } from '@vercel/speed-insights/react'
import './App.css'

function App() {
  return (
    <>
      <div className="container">
        <h1>Welcome to Ashis Digital Hub</h1>
        <p className="description">
          This project is configured with Vercel Speed Insights to track Core Web Vitals and performance metrics.
        </p>
        <div className="card">
          <h2>Vercel Speed Insights</h2>
          <p>
            Speed Insights is now monitoring your application's performance. 
            Once deployed to Vercel, you'll be able to see real-time performance metrics 
            in your Vercel dashboard.
          </p>
        </div>
      </div>
      <SpeedInsights />
    </>
  )
}

export default App
