import React from 'react'
import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import LayoutOne from './Layouts/LayoutOne'
import Home from './pages/Home'
import ProDetails from './pages/ProDetails'
import Recommendations from './components/Recommendations'

const App = () => {

  const myRoute = createBrowserRouter(createRoutesFromElements(


    <Route path='/' element={<LayoutOne/>}>
      <Route index element={<Home/>}/>
      <Route path="recommendations" element={<Recommendations />} />
      <Route path='/productdetails/:ProductId' element={<ProDetails/>}/>

    </Route>
  ))


  return (
    <>
    <RouterProvider router={myRoute}/>
    </>
  )
}

export default App