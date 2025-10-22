import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import '../styles/reset.css'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
import { routeTree } from '../routes/routeTree.gen.ts'
import {createRouter, RouterProvider} from "@tanstack/react-router";


const router = createRouter({ routeTree })
declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}

const queryClient = new QueryClient(
    {defaultOptions:{
        queries:{
            staleTime:Infinity,
            refetchOnMount:false,
            refetchOnWindowFocus:false,
            refetchOnReconnect:false,
        }
        }}
)

createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={queryClient}>
        <StrictMode>
            <RouterProvider router={router} />
            <ReactQueryDevtools initialIsOpen={false}/>
        </StrictMode>
    </QueryClientProvider>
)
