import React, { useState, useEffect } from 'react';
import { createProductoras, getProductoras, updateProductoras } from '../../services/productoraService'; 
// get obtener, post crear, put actualizar, delete eliminar
import Swal from 'sweetalert2';
const moment = require('moment');
 

export const ProductoraView = () => {

  const [ valuesForm, setValuesForm ] = useState({});
  const [ productoras, setProductoras, getProductoras ] = useState([]);
  const { name = '', state = '' } = valuesForm;
  const [ productoraSelect, setProductoraSelect ] = useState(null);
  const { createProductoras, createdAt = '', updatedAt = '', slogan = '', description = '' } = valuesForm;



  const listProductoras = async () => {
    try {
      Swal.fire({
        allowOutsideClick: false,
        text: 'Cargado...'
      });
      Swal.showLoading();
      const resp = await getProductoras();
      setProductoras(resp.data); // resp - respuesta de la API - es una variable que contiene la respuesta completa de la API
      Swal.close();
    } catch (error) {
      console.log();
      Swal.close();
    }
  }

  useEffect(() => {
    listProductoras();
  }, [])

  const handleOnChange = (e) => {
    setValuesForm({ ...valuesForm, [e.target.name]: e.target.value });
  }

  const handleCreateProductora = async (e) => {  // Manejo de creación de productoras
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

      if (productoraSelect) {
        await updateProductoras(valuesForm, productoraSelect);
        console.log(valuesForm, productoraSelect);

        setProductoraSelect(null);
      } else {
        await createProductoras(valuesForm);
      }
      setValuesForm({ name: '', state: '' });
      listProductoras();
      Swal.close();
    } catch (error) {
      console.log(error);
      Swal.close();
    }
  };

  const handleUpdateProductora = async (e, productora) => {
    e.preventDefault();
    console.log('Datos del registro seleccionado:', productora);
    console.log('Cargando valores del registro:', { name: productora.name, state: productora.state });
    setValuesForm({ name: productora.name, state: productora.state});
    setProductoraSelect(productora._id);
  };

  return (
    <div className='container-fluid mt-4'>
      <form onSubmit={(e) => handleCreateProductora(e)} >
        <div className="row">
          <div className="col-lg-8">
            <div className="mb-3">
              <label className="form-label">Nombre de la Productora</label>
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
              <label className="form-label">Slogan</label>
              <input required name='slogan' value={slogan} type="text" className="form-control"
                onChange={(e) => handleOnChange(e)} />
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
        <button className="btn btn-primary mb-3">Guardar</button>
        </div>
        </div>
      </form>
      

      <table className='table'>
      <thead>
          <tr>
            <th scope='row'>#</th>
            <th scope="col">Nombre</th>
            <th scope="col">Estado</th>
            <th scope='col'>Fecha Creación</th>
            <th scope='col'>Fecha Actualización</th>
            <th scope='col'>Slogan</th>
            <th scope='col'>Descripción</th>
            <th scope='col'>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {
            productoras.length > 0 && productoras.map((productora, index) => {
              return <tr key={productora._id}>
                <th scope='row'> {index + 1}</th>
                <td>{productora.name}</td>
                <td>{productora.state}</td>
                <td>{moment(productora.createdAt).format('DD-MM-YYYY HH:mm')}</td>
                <td>{moment(productora.updatedAt).format('DD-MM-YYYY HH:mm')}</td>
                <td>{productora.slogan}</td>
                <td>{productora.description}</td>
                <td><button className='btn btn-success btn-sm me-2' onClick={(e) => handleUpdateProductora(e, productora)}>Actualizar</button>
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