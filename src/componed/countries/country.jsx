import React, { useState } from 'react';
import './country.css'




const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    const [Visited, setVisited] = useState(false);
    // console.log(country);
console.log(handleVisitedCountries);
    const handleVisited = ()=>{
        // if(Visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }

        // setVisited(Visited? false: true)

        setVisited(!Visited)
        handleVisitedCountries(country)
        // handleVisitedFlags()
    }
    return (
        <div className={`country ${Visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt="" />
            <h3>Name : {country.name.common}</h3>
            <p>Area : {country.area.area} {country.area.area > 300000 ? "bigen Cointry" : "small Country"}</p>

            <button className={`btn ${Visited&& 'btn-visited'}`} onClick={handleVisited}>
                {
                    Visited ? 'Visited' : 'Not Visited'
                }
            </button>
            <button className={`btn ${Visited&& 'btn-visited'}`} onClick={()=> {handleVisitedFlags(country.flags.flags.png)}}>Add Visited flag</button>

        </div>
    );
};

export default Country;