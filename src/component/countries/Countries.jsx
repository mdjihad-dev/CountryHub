import { use } from "react";
import Country from "../country/Country";

const Countries = ({countryData}) => {

    const countries = use(countryData)
    console.log(countries);
    return (
        <div>
            <h2>CountryHub | Explore Countries Around the World 🌍</h2>
            <div className="display-grid">
                {
                    countries.map(country => <Country country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;