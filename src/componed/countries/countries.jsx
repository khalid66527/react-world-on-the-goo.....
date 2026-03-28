import React, { use, useState } from 'react';
import Country from './country';
import './countries.css'

const Countries = ({countriespromise}) => {
    const [visitedCountries, setVisitedCountries] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])

    const handleVisitedCountries= (country) =>{
        console.log('handle Visited Countries clicked',country);
         const newvisitedCountries =[...visitedCountries, country];
         setVisitedCountries(newvisitedCountries)
    }

    const handleVisitedFlags = (flag) =>{
        const newVisitedFlags = [...visitedFlags, flag];
        setVisitedFlags(newVisitedFlags)
    }

    const countriesDAta = use(countriespromise)
    const countries = countriesDAta.countries

    return (
        <div className="">
            <h2>In the countries : {countries.length}</h2>
            <h3>Total Visited Countries : {visitedCountries.length}</h3>
            <h3>Total Visired Flags : {visitedFlags.length}</h3>
            <ol>
                {
                    visitedCountries.map(country => <li>{country.name.common}</li>)
                }
            </ol>
            <div className="visited-flags-container">
                {
                    visitedFlags.map(flag => <img src={flag}/>)
                }
            </div>
            <div className='countries'>
            {
                countries.map(country => <Country 
                    key={country.cca3.cca3}
                    country = {country} 
                    handleVisitedCountries={handleVisitedCountries}
                    handleVisitedFlags={handleVisitedFlags}
                    ></Country>) 
            }
        </div>
        </div>
    );
};

export default Countries;