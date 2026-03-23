import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

console.log('Test script loading...')

const TestApp = () => {
  console.log('TestApp rendering...')
  return (
    <div style={{ padding: '20px', fontSize: '24px' }}>
      <h1>ColorTalk Test</h1>
      <p>如果你能看到这个，说明 React 正常工作！</p>
    </div>
  )
}

const root = document.getElementById('root')
console.log('Root element:', root)

createRoot(root!).render(
  <StrictMode>
    <TestApp />
  </StrictMode>,
)

console.log('Render complete!')
