import React, { useState, useEffect } from 'react';
import { createTipos, getTipos, updateTipos } from '../../services/TipoService';
// get obtener, post crear, put actualizar, delete eliminar
import Swal from 'sweetalert2';
const moment = require('moment');

export const TipoView = () => {

  const [ valuesForm, setValuesForm ] = useState({});
  const [ tipos, setTipos ] = useState([]);
  const { name = '', state = '' } = valuesForm;
  const [ tiposSelect, setTiposSelect ] = useState(null);
  const { createTipos, createdAt = '', updatedAt = '', description = '' } = valuesForm;



  const listTipos = async () => {
    try {
      Swal.fire({
        allowOutsideClick: false,
        text: 'Cargado...'
      });
      Swal.showLoading();
      const resp = await getTipos();
      setTipos(resp.data); // resp - respuesta de la API - es una variable que contiene la respuesta completa de la API
      Swal.close();
    } catch (error) {
      console.log();
      Swal.close();
    }
  }

  useEffect(() => {
    listTipos();
  }, [])

  const handleOnChange = (e) => {
    setValuesForm({ ...valuesForm, [e.target.name]: e.target.value });
  }

  const handleCreateTipo = async (e) => {  // Manejo de creación de Tipos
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

      if (tiposSelect) {
        await updateTipos(valuesForm, tiposSelect);
        console.log(valuesForm, setTiposSelect);

        setTiposSelect(null);
      } else {
        await createTipos(valuesForm);
      }
      setValuesForm({ name: '', createdAt: '', updatedAt: '', description: '' });
      listTipos();
      Swal.close();
    } catch (error) {
      console.log(error);
      Swal.close();
    }
  };

  const handleUpdateTipo = async (e, Tipo) => {
    e.preventDefault();
    console.log('Datos del registro seleccionado:', Tipo);
    console.log('Cargando valores del registro:', { name: Tipo.name, createdAt: Tipo.createdAt, updatedAt: Tipo.updatedAt, description: Tipo.description });
    setValuesForm({ name: Tipo.name, createdAt: Tipo.createdAt, updatedAt: Tipo.updatedAt, description: Tipo.description });
    setTiposSelect(Tipo._id);
  };

  return (
    <div className='container-fluid mt-4'>
      <form onSubmit={(e) => handleCreateTipo(e)} >
        <div className="row">
          <div className="col-lg-8">
            <div className="mb-3">
              <label className="form-label">Nombre </label>
              <input required name='name' value={name} type="text" className="form-control"
                onChange={(e) => handleOnChange(e)} />
            </div>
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
            <th scope='col'>Fecha Creación</th>
            <th scope='col'>Fecha Actualización</th>
            <th scope='col'>Descripción</th>
          </tr>
        </thead>
        <tbody>
          {
            getTipos.length > 0 && getTipos.map((Tipo, index) => {
              return <tr key={Tipo._id}>
                <th scope='row'> {index + 1}</th>
                <td>{Tipo.name}</td>
                <td>{Tipo.state}</td>
                <td>{moment(Tipo.createdAt).format('DD-MM-YYYY HH:mm')}</td>
                <td>{moment(Tipo.updatedAt).format('DD-MM-YYYY HH:mm')}</td>
                <td>{Tipo.slogan}</td>
                <td>{Tipo.description}</td>
                <td><button className='btn btn-success btn-sm me-2' onClick={(e) => handleUpdateTipo(e, Tipo)}>Actualizar</button>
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

