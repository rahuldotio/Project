
import { createRoot } from 'react-dom/client'
import './index.css'


import App from './App.jsx'
import { ProductProvider } from './context/ProductContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ToastContainer } from 'react-toastify'


createRoot(document.getElementById('root')).render(
  
<AuthProvider>
         <ProductProvider>
            <App/>
            <ToastContainer  
            position="top-right"
          autoClose={1500}
          theme="dark"
            />
   </ProductProvider>
</AuthProvider>
 
        
   

)
