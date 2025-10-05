/*import React from 'react'

export const UserView = () => {
  return (
    <div>
      UserView
    </div>
  )
}*/

import React, { useState, useEffect } from 'react';
import { createUser, getUser, getUsers, updateUser } from '../../services/userService'; 
// get obtener, post crear, put actualizar, delete eliminar
import Swal from 'sweetalert2';
const moment = require('moment');

export const UserView = () => {

  const [ valuesForm, setValuesForm ] = useState({});
  const [ users, setUsers ] = useState([]);
  const { name = '', state = '', city = '' } = valuesForm;
  const [ userSelect, setUserSelect ] = useState(null);


  const listUsers = async () => {
    try {
      Swal.fire({
        allowOutsideClick: false,
        text: 'Cargado...'
      });
      Swal.showLoading();
      const resp = await getUsers();
      setUsers(resp.data); // resp - respuesta de la API - es una variable que contiene la respuesta completa de la API
      Swal.close();
    } catch (error) {
      console.log();
      Swal.close();
    }
  }

  useEffect(() => {
    listUsers();
  }, [])

  const handleOnChange = (e) => {
    setValuesForm({ ...valuesForm, [e.target.name]: e.target.value });
  }

  const handleCreateUser = async (e) => {
    e.preventDefault();

      // Validación adicional en el frontend
  if (!name.trim()) {
    Swal.fire('Error', 'El nombre es obligatorio', 'error');
    return;
  }

  if (!['Activo', 'Inactivo'].includes(state)) {
    Swal.fire('Error', 'El estado es obligatorio y debe ser Activo o Inactivo', 'error');
    return;
  }

  if (!city.trim()) {
    Swal.fire('Error', 'La ciudad es obligatoria', 'error');
    return;
  }

    try {
      Swal.fire({
        allowOutsideClick: false,
        text: 'Cargado...'
      });
      Swal.showLoading();

      if (userSelect) {
        await updateUser(valuesForm, userSelect);
        console.log(valuesForm, userSelect);

        setUserSelect(null);
      } else {
        await createUser(valuesForm);
      }
      setValuesForm({ name: '', state: '', city: '' });
      listUsers();
      Swal.close(); // Cerrar el modal de carga - 
      // swal es una librería para mostrar alertas
    } catch (error) {
      console.log(error);
      Swal.close();
    }
  };

  const handleUpdateUser = async (e, user) => {
    e.preventDefault();
    console.log('Datos del registro seleccionado:', user);
    console.log('Cargando valores del registro:', { name: user.name, state: user.state, city: user.city });
    setValuesForm({ name: user.name, state: user.state, city: user.city });
    setUserSelect(user._id);
  };

  return (
    <div className='container-fluid mt-4'>
      <form onSubmit={(e) => handleCreateUser(e)} >
        <div className="row">
          <div className="col-lg-8">
            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input required name='name' value={name} type="text" className="form-control"
                onChange={(e) => handleOnChange(e)} />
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
            <div className="col-lg-4">
            <div className="mb-3">
              <label className="form-label">Ciudad</label>
              <input required name='city' value={city} type="text" className="form-control"
                onChange={(e) => handleOnChange(e)} />
            </div>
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
            <th scope="col">Ciudad</th>  {/* Nueva columna para Ciudad */}
            <th scope='col'>Fecha Creación</th>
            <th scope='col'>Fecha Actualización</th>
            <th scope='col'>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {
            users.length > 0 && users.map((user, index) => {
              return <tr key={user._id}>
                <th scope='row'> {index + 1}</th>
                <td>{user.name}</td>
                <td>{user.state}</td>
                <td>{user.city}</td>
                <td>{moment(user.createdAt).format('DD-MM-YYYY HH:mm')}</td>
                <td>{moment(user.updatedAt).format('DD-MM-YYYY HH:mm')}</td>
                <td><button className='btn btn-success btn-sm me-2' onClick={(e) => handleUpdateUser(e, user)}>Actualizar</button>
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
