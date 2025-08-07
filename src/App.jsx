import { act, useState } from 'react'
import { Route,createBrowserRouter,RouterProvider,createRoutesFromElements } from 'react-router-dom'
import './App.css'
import Layout from './utils/Layout'
import Home from './Pages/Home'
import About from './Pages/About'
import Bookmarks from './Pages/Bookmarks'
import JobDetail from './Pages/JobDetail'
import { getSavedJobs } from './Pages/Bookmarks'
import { getJobaction } from './Pages/Home'
import { Atom } from 'react-loading-indicators'

const router = createBrowserRouter(createRoutesFromElements(
  <Route element={<Layout/>}>
    <Route index element={<About/>}/>
    <Route path="home" element={<Home/>} action={getJobaction} loading={<Atom color="#ffffff" size="medium" text="" textColor="" />}/>
    <Route path="bookmarks" element={<Bookmarks/> } loader={getSavedJobs}/>
    <Route path='jobdetail' element={<JobDetail/>}/>
    </Route>
))

function App() {
  return <RouterProvider router={router}/>
}

export default App
