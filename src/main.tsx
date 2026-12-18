import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { StyleProvider } from '@ant-design/cssinjs'
import { ConfigProvider } from 'antd'
import ptBR from 'antd/locale/pt_BR'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/manrope'
import './index.css'
import App from './App.tsx'
import { setupCleanAnchors } from './cleanAnchors'
import { lightTheme } from './theme'

setupCleanAnchors()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* layer: estilos do antd vão para @layer antd (ordem definida em index.css) */}
    <StyleProvider layer>
      <ConfigProvider locale={ptBR} theme={lightTheme}>
        <App />
      </ConfigProvider>
    </StyleProvider>
  </StrictMode>,
)
