import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"

import "./index.css"
import App from "./App.tsx"
import IdiomaProvider from "./context/IdiomaProvider.tsx"
import ScrollAlNavegar from "./components/shared/ScrollAlNavegar.tsx"

import "@fontsource-variable/dm-sans"
import "@fontsource-variable/lora"

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>

            <ScrollAlNavegar />

            <IdiomaProvider>
                <App />
            </IdiomaProvider>

        </BrowserRouter>
    </StrictMode>
)