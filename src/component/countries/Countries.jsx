import { use, useState } from "react";
import Country from "../country/Country";


const Countries = ({countryData}) => {

    const [visitedContry, setVisiedCountry] = useState([])
    const [visitedFlag, setVisitedFlag] = useState([])

    const handleAddFlag = (country) => {
        const newCountryFlag = [...visitedFlag, country]
        setVisitedFlag(newCountryFlag)
    }

    const handlecountryVisit = (country) => {
        const newVisitedCountry = [...visitedContry, country]
        setVisiedCountry(newVisitedCountry)
    }
    
    const countries = use(countryData)
    console.log(countries);
    return (
        <div>
            <div style={{position: 'sticky', top: '0', backgroundColor: 'teal', color: 'white', padding: '10px 15px'}}>
                <h2 style={{margin: '40px 0', fontSize: '35px', fontWeight: 'bold'}}>CountryHub | Explore Countries Around the World</h2>
                <h3>Total Country Visited: {visitedContry.length}</h3>
                <h3>Total Flag Visited: {visitedFlag.length}</h3>
                <div>
                    <ol>
                        {
                            visitedContry.map(visitCountry => <li key={visitCountry.ccn3.ccn3} style={{margin: '15px'}}>{visitCountry.name.common}</li>)
                        }
                    </ol>
                    <div className="">
                        {
                            visitedFlag.map(flag => <img style={{width: '100px'}} src={flag.flags.flags.png} alt="" />)
                        }
                    </div>
                </div>
            </div>
            <div className="display-grid">
                {
                    countries.map(country => 
                    <Country 
                        key={country.ccn3.ccn3}
                        country={country} 
                        handlecountryVisit={handlecountryVisit}  
                        handleAddFlag={ handleAddFlag}>
                    </Country>)
                }
            </div>
        </div>
    );
};

export default Countries;