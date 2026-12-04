import React from 'react';

const Country = ({country}) => {
    console.log(country.name.common);
    return (
        <div className='card'>
            <h3>{country.name.common}</h3>
        </div>
    );
};

export default Country;