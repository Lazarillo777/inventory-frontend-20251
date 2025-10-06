import React, { useState, useEffect } from 'react';
import { createGeneros, getGeneros, updateGeneros } from '../../services/generoService'; 
// get obtener, post crear, put actualizar, delete eliminar
import Swal from 'sweetalert2';
const moment = require('moment');
 

export const GeneroView = () => {

  const [ valuesForm, setValuesForm ] = useState({});
  const [ Generos, setGeneros ] = useState([]);
  const { name = '', state = '' } = valuesForm;
  const [ Generoselect, setGeneroselect ] = useState(null);
  const { createGeneros, createdAt = '', updatedAt = '', slogan = '', description = '' } = valuesForm;



  const listGeneros = async () => {
    try {
      Swal.fire({
        allowOutsideClick: false,
        text: 'Cargado...'
      });
      Swal.showLoading();
      const resp = await getGeneros();
      setGeneros(resp.data); // resp - respuesta de la API - es una variable que contiene la respuesta completa de la API
      Swal.close();
    } catch (error) {
      console.log();
      Swal.close();
    }
  }

  useEffect(() => {
    listGeneros();
  }, [])

  const handleOnChange = (e) => {
    setValuesForm({ ...valuesForm, [e.target.name]: e.target.value });
  }

  const handleCreateGenero = async (e) => {  // Manejo de creación de Generos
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

      if (Generoselect) {
        await updateGeneros(valuesForm, Generoselect);
        console.log(valuesForm, Generoselect);

        setGeneroselect(null);
      } else {
        await createGeneros(valuesForm);
      }
      setValuesForm({ name: '', state: '' });
      listGeneros();
      Swal.close();
    } catch (error) {
      console.log(error);
      Swal.close();
    }
  };

  const handleUpdateGenero = async (e, Genero) => {
    e.preventDefault();
    console.log('Datos del registro seleccionado:', Genero);
    console.log('Cargando valores del registro:', { name: Genero.name, state: Genero.state });
    setValuesForm({ name: Genero.name, state: Genero.state});
    setGeneroselect(Genero._id);
  };

  return (
    <div className='container-fluid mt-4'>
      <form onSubmit={(e) => handleCreateGenero(e)} >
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
          <div className="row">
          <div className="col-lg-8">
            <div className="mb-3">
              <label className="form-label">Descripción</label>
              <input required name='description' value={description} type="text" className="form-control"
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
            <th scope='col'>Descripción</th>
          </tr>
        </thead>
        <tbody>
          {
            Generos.length > 0 && Generos.map((Genero, index) => {
              return <tr key={Genero._id}>
                <th scope='row'> {index + 1}</th>
                <td>{Genero.name}</td>
                <td>{Genero.state}</td>
                <td>{moment(Genero.createdAt).format('DD-MM-YYYY HH:mm')}</td>
                <td>{moment(Genero.updatedAt).format('DD-MM-YYYY HH:mm')}</td>
                <td>{Genero.slogan}</td>
                <td>{Genero.description}</td>
                <td><button className='btn btn-success btn-sm me-2' onClick={(e) => handleUpdateGenero(e, Genero)}>Actualizar</button>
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