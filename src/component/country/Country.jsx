import React, { useState } from 'react';

const Country = ({country, handlecountryVisit,  handleAddFlag}) => {
    const [visit, setVisit] = useState(false)

    const handleVisit = () => {
        setVisit(!visit)

        handlecountryVisit(country)
    };

    return (
        <div className={`card ${visit && 'visited-country'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>{country.name.official}</h3>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <p>{country.region.region}</p>
                <p>{country.population.population}</p>
            </div>
            <p style={{margin: '14px 0'}}>{country.population.population > 3000000 ? 'Big Country' : 'Small Country'}</p>
            <button onClick={handleVisit} className='card-button'>{visit ? 'Visited' : 'Not Visited'}</button>
            <button onClick={() => handleAddFlag(country)} className='card-button'>Add Flag</button>
        </div>
    );
};

export default Country;