import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// Note: StrictMode intentionally omitted — its dev-only double-mount strands
// framer-motion `whileInView`/`once` reveals at their hidden initial state.
ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
