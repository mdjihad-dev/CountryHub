
import { Suspense } from 'react';
import './App.css'
import Countries from './component/countries/Countries';

const countryData = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json());


function App() {
  
  return (
    <>
      <Suspense fallback={<h3>Data is loadding....</h3>}>
        <Countries countryData={countryData}></Countries>
      </Suspense>
    </>
  )
}

export default App
