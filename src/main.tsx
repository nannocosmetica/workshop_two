import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    <div className='flex w-full h-screen justify-center items-center'><p>Em breve um novo workshop para você!</p></div>
  </StrictMode>,
)
