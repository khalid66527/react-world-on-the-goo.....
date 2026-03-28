import { Suspense } from 'react'
import './App.css'

import Countries from './componed/countries/countries'
const countriespromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())


function App() {
  return (
    <>
        <Suspense fallback = {<h3>Loding....</h3>}>
          <Countries countriespromise= {countriespromise}></Countries>
        </Suspense>
    </>
  )
}

export default App

