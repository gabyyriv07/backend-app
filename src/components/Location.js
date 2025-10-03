import './location.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { show_alerta } from '../fuction';
import { FilterSearch } from './FilterSearch';

export const Location = () => {
  const [ubicaciones, setUbicacion] = useState([]);
  const [cod_ubicacion, setCod_ubicacion] = useState('');
  const [nameu, setNameu] = useState('');
  const [activo, setActivo] = useState(false);
  const [operation, setOperation] = useState(1);
  const [title, setTitle] = useState('');

  useEffect(() => {
    getUbicacion();
  }, []);

  const getUbicacion = async () => {
    const respuesta = await axios.get('http://localhost:8055/items/Ubicacion', { headers: { Authorization: 'Bearer UmuAEkbqMc6sqcTWMK17sf0srQd-270G' } });
    setUbicacion(respuesta.data.data)
  }
  const openModal = (op, nameu, activoParam, cod_ubicacionParam) => {
    setNameu('');
    setActivo(false);
    setCod_ubicacion('');
    setOperation(op);
    if (op === 1) {
      setTitle('Registrar ubicacion');
    }
    else if (op === 2) {
      setTitle('Editar ubicacion');
      setNameu(nameu);
      setActivo(activoParam === true || activoParam === "true");
      setCod_ubicacion(cod_ubicacionParam);
    }
  }/* es para elegir que operacion usar */
  window.setTimeout(function () {
    document.getElementById('nombre').focus();
  }, 500);

  const validar = () => {
    let parametros;
    let metodo;
    let url = '';
    if (nameu.trim() === '') {
      show_alerta('Escribe el nombre de la ubicacion', 'warning');
    }
    else if (activo !== true && activo !== false) {
      show_alerta('Seleccione si esta activo o inactivo', 'warning');
    }
    else {
      parametros = { ubicacion: nameu.trim(), activo: activo }

      if (operation === 1) {
        url = 'http://localhost:8055/items/Ubicacion';
        metodo = 'POST';
      }
      else {
        metodo = 'PATCH';
        url = `http://localhost:8055/items/Ubicacion/${cod_ubicacion}`
      }
      enviviarSolicitud(metodo, parametros, url);
    }
  }
  const enviviarSolicitud = async (metodo, parametros, url) => {
    const token = 'Bearer UmuAEkbqMc6sqcTWMK17sf0srQd-270G';

    try {
      const respuesta = await axios({
        method: metodo,
        url: url,
        data: metodo !== 'DELETE' ? parametros : undefined,
        headers: {
          Authorization: token
        }
      });

      console.log("Respuesta completa:", respuesta);

      if (respuesta.data && respuesta.data.data) {
        show_alerta("Operación realizada con éxito", "success");
        document.getElementById('btnCerrar')?.click();
      }

      getUbicacion();

    } catch (error) {
      console.error(error);
      show_alerta('Error en la solicitud', 'error');
    }
  };

  const deleteUbicacion = (cod_ubicacion, nameu) => {
    const MySawl = withReactContent(Swal);
    MySawl.fire({
      title: `¿Seguro quiere eliminar la ubicación, ${nameu} ?`,
      icon: 'question',
      text: 'No se podra dar marcha atrás',
      showCancelButton: true,
      confirmButtonText: 'Si,elimnar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        enviviarSolicitud('DELETE', null, `http://localhost:8055/items/Ubicacion/${cod_ubicacion}`);
      }
      else {
        show_alerta('la ubicacion NO fue eliminado', 'info');
      }
    })
      .catch((error) => {
        show_alerta('Error en la solicitud', 'error');
        console.log(error);
      })
  }

  return (
    <div className='app'>
      <div className='container-fluid'>
        <div className='row mt-3'>
          <div className='col-md-4 offset-md-4'>
            <div className='d-grid max-auto'>
              <button onClick={() => openModal(1)} className='btn btn-dark' data-bs-toggle='modal' data-bs-target='#modalUbicacion'>
                <i className='fa-solid fa-circle-plus'></i> Añadir
              </button>
            </div>
          </div>
        </div>
        <div className='row mt-3'>
          <div className='col-12 col-lg-8 offset-lg-2'>
            <div className='table-responsive'>
              <table className='table table-bordered'>
                <thead>
                  <tr>
                    <th>Ubicación</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody className='table-group-divider'>
                  {ubicaciones.map((ubicacion, cod_ubicacion) => (
                    <tr key={cod_ubicacion}>
                      <td>{ubicacion.ubicacion}</td>
                      <td>{ubicacion.activo === "true" ? "Activo" : "Inactivo"}</td>
                      <td>
                        <button onClick={() => openModal(2, ubicacion.ubicacion, ubicacion.activo, ubicacion.cod_ubicacion)}
                          className='btn btn-warning' data-bs-toggle='modal' data-bs-target='#modalUbicacion'>
                          <i className='fa-solid fa-edit'></i>
                        </button>
                        &nbsp;
                        <button onClick={() => deleteUbicacion(ubicacion.cod_ubicacion, ubicacion.ubicacion)} className='btn btn-danger'>
                          <i className='fa-solid fa-trash'></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div id='modalUbicacion' className='modal fade'>
        <div className='modal-dialog'>
          <div className='modal-content'>
            <div className='modal-header'>
              <label className='h5'>{title}</label>
              <button type='button' className='btn-close' data-bs-dismiss='modal' aria-label='close'></button>
            </div>
            <div className='modal-body'>
              <input type='hidden' cod_ubicacion='cod_ubicacion'></input>
              <div className='input-group mb-3'>
                <span className='input-group-text'><i className=' bi bi-pin-map'></i></span>
                <input type='text' maxLength="50" id='nombre' className='form-control' placeholder='Nombre Ubicación' value={nameu}
                  onChange={(e) => setNameu(e.target.value)}></input>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="radioActivo" id="radioActivo" value={true}
                  checked={activo === true} onChange={() => setActivo(true)} /> 
                <label className="form-check-label" htmlFor="radioActivo">
                  Activo
                </label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="radioInactivo" id="radioInactivo" value={false}
                  checked={activo === false} onChange={() => setActivo(false)} />
                <label className="form-check-label" htmlFor="radioInactivo">
                  Inactivo
                </label>
              </div>
              <div className='d-grid col-6 mx-auto'>
                <button onClick={() => validar()} className='btn btn-success'>
                  <i className='fa-solidbi bi-save'></i> Guardar
                </button>
              </div>
            </div>
            <div className='modal-footer'>
              <button type='button' id='btnCerrar' className='btn btn-secondary' data-bs-dismiss='modal'>Cerrar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Location;