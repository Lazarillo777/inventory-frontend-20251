import React, { useState, useEffect } from 'react';
import { createDirectores, getDirectores, updateDirectores } from '../../services/directorService'; 
// get obtener, post crear, put actualizar, delete eliminar
import Swal from 'sweetalert2';
const moment = require('moment');
 

export const DirectorView = () => {

  const [ valuesForm, setValuesForm ] = useState({});
  const [ Directores, setDirectores ] = useState([]);
  const { name = '', state = '' } = valuesForm;
  const [ Directoreselect, setDirectoreselect ] = useState(null);
  const { createDirectores, createdAt = '', updatedAt = '', slogan = '', description = '' } = valuesForm;



  const listDirectores = async () => {
    try {
      Swal.fire({
        allowOutsideClick: false,
        text: 'Cargado...'
      });
      Swal.showLoading();
      const resp = await getDirectores();
      setDirectores(resp.data); // resp - respuesta de la API - es una variable que contiene la respuesta completa de la API
      Swal.close();
    } catch (error) {
      console.log();
      Swal.close();
    }
  }

  useEffect(() => {
    listDirectores();
  }, [])

  const handleOnChange = (e) => {
    setValuesForm({ ...valuesForm, [e.target.name]: e.target.value });
  }

  const handleCreateDirector = async (e) => {  // Manejo de creación de Directores
    e.preventDefault();

      // Validación adicional en el frontend
  if (!name.trim()) {
    Swal.fire('Error', 'El nombre es obligatorio', 'error');
    return;
  }

  if (!['Activo', 'Inactivo'].includes(state)) {  // Validación del estado
    Swal.fire('Error', 'El estado es obligatorio y debe ser Activo o Inactivo', 'error');
    return;
  }  // Valor no permitido

    try {
      Swal.fire({
        allowOutsideClick: false,
        text: 'Cargado...'
      });
      Swal.showLoading();

      if (Directoreselect) {
        await updateDirectores(valuesForm, Directoreselect);
        console.log(valuesForm, Directoreselect);

        setDirectoreselect(null);
      } else {
        await createDirectores(valuesForm);
      }
      setValuesForm({ name: '', state: '' });
      listDirectores();
      Swal.close();
    } catch (error) {
      console.log(error);
      Swal.close();
    }
  };

  const handleUpdateDirector = async (e, Director) => {
    e.preventDefault();
    console.log('Datos del registro seleccionado:', Director);
    console.log('Cargando valores del registro:', { name: Director.name, state: Director.state });
    setValuesForm({ name: Director.name, state: Director.state});
    setDirectoreselect(Director._id);
  };

  return (
    <div className='container-fluid mt-4'>
      <form onSubmit={(e) => handleCreateDirector(e)} >
        <div className="row">
          <div className="col-lg-8">
            <div className="mb-3">
              <label className="form-label">Nombre </label>
              <input required name='name' value={name} type="text" className="form-control"
                onChange={(e) => handleOnChange(e)} />
            </div>
          </div>
          </div>
        <div className="col-lg-4">
            <div className="mb-3">
              <label className="form-label">Estado</label>
              <select required name='state' value={state} className="form-select" onChange={(e) => handleOnChange(e)} >
                <option selected>--SELECCIONE--</option>
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
              </select>
            </div>
          </div>
        <div className="row">
          <div className="col-lg-8">
            <div className="mb-3">
              <label className="form-label">Fecha de Creación</label>
              <input required name='createdAt' value={createdAt} type="date" className="form-control"
                onChange={(e) => handleOnChange(e)} />
            </div>
          </div>
        </div>
          <div className="row">
          <div className="col-lg-8">
            <div className="mb-3">
              <label className="form-label">Fecha de Actualización</label>
              <input required name='updatedAt' value={updatedAt} type="date" className="form-control"
                onChange={(e) => handleOnChange(e)} />
            </div>
          </div>
          </div>
        <button className="btn btn-primary mb-3">Guardar</button>
      </form>
      

      <table className='table'>
      <thead>
          <tr>
            <th scope='row'>#</th>
            <th scope="col">Nombre</th>
            <th scope="col">Estado</th>
            <th scope='col'>Fecha Creación</th>
            <th scope='col'>Fecha Actualización</th>
          </tr>
        </thead>
        <tbody>
          {
            Directores.length > 0 && Directores.map((Director, index) => {
              return <tr key={Director._id}>
                <th scope='row'> {index + 1}</th>
                <td>{Director.name}</td>
                <td>{Director.state}</td>
                <td>{moment(Director.createdAt).format('DD-MM-YYYY HH:mm')}</td>
                <td>{moment(Director.updatedAt).format('DD-MM-YYYY HH:mm')}</td>
                <td>{Director.slogan}</td>
                <td>{Director.description}</td>
                <td><button className='btn btn-success btn-sm me-2' onClick={(e) => handleUpdateDirector(e, Director)}>Actualizar</button>
                  <button className='btn btn-danger btn-sm'>Eliminar</button>
                </td>
              </tr>
            })
          }
        </tbody>
      </table>

    </div>
  )
}