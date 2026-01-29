import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Home from './Component/Home/Home'
import About from './Component/About/About';
import Portfolio from './Component/Portrfolio/Portfolio';
import Contact from './Component/Contact/Contact';
import Navbar from './Component/Navbar/Navbar';
import Footer from './Component/Footer/Footer';
import Layout from './Component/Layout/Layout';
import NotFound from './Component/NotFound/NotFound';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';


const routers = createBrowserRouter([
  {
    path: "/", element: <Layout />, children: [
      { index:true, element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/portfolio", element: <Portfolio /> },
      { path: "/contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ]
  }
])


function App() {
  const [count, setCount] = useState(0)

  return <>
    <RouterProvider router={routers}></RouterProvider>
  </>
}

export default App
