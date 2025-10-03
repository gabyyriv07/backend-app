import { useEffect, useState } from 'react';
import axios from 'axios';


// export function FilterSearch() {
//   const [inputValue, setInputValue] = useState("");
//   const [filteredUbicaciones, setFilteredUbicaciones] = useState([]);
//   const [ubicaciones, setUbicacion] = useState([]);
//   const [cod_ubicacion, setCod_ubicacion] = useState('');






























//   useEffect(() => {
//     axios.get('http://localhost:8055/items/Ubicacion',
//       { headers: { Authorization: 'Bearer UmuAEkbqMc6sqcTWMK17sf0srQd-270G' } })
//       .then(response => {
//         setUbicacion(response.data.dara);
//         setFilteredUbicaciones(response.data.data);
//       }).catch(error => {
//         console.log(error);
//       })
//   }, []);
//   //Aca se realiza la funcion de busquedae
//   const handleSearch = (query) => {
//     if (!query.trim()) {
//       setFilteredUbicaciones(ubicaciones);
//     }
//     else {
//       const filtered = ubicaciones.filter(ubicaciones =>
//         ubicaciones.ubicaciones.toLowerCase().includes(query.toLowerCase())
//       );
//       setFilteredUbicaciones(filtered)
//     }
//   };
//   //Para hacer el input 
//   const handleInputChange = (e) => {
//     const value = e.target.value;
//     setInputValue(value);
//     handleSearch(value);
//   }

// }


