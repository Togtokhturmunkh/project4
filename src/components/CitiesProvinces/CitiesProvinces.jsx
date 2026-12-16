import { useState } from 'react';
import icsi301models from '../../modelData';
import './CitiesProvinces.css';

/**
 * ICSI301 Төсөл 4, Даалгавар 2-ын CitiesProvinces компонент. Энэ харагдацын
 * модель өгөгдөл (хот, аймгийн нэрс) icsi301models.citiesProvincesModel()
 * функцээс гарна.
 */
function CitiesProvinces() {
  const[searchText, setSearchText] = useState('');
  const cities = icsi301models.citiesProvincesModel();
  const filteredCities = cities.filter((city) => city.toLowerCase().includes(searchText.toLowerCase()))
  .sort((a, b) => a.localeCompare(b, 'mn'));;

  return <div>
    <h1>Монгол улсын хот аймгууд</h1>
    <input type="text" value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder='Хот аймаг хайх'  />
    <p>Хайсан тэмдэгт мөр: {searchText}</p>
    {filteredCities.length > 0 ? (
    <ul>
      {filteredCities.map((city) => (
        <li key={city}>{city}</li>
      ))}
    </ul>
    ) : (
      <p>Хайсан хот аймаг олдсонгүй.</p>
    )}
  </div>;
}


export default CitiesProvinces;
