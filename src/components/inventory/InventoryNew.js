import React, { useState, useEffect } from 'react'
import { getDirectores } from '../../services/directorService';
import { getProductoras } from '../../services/productoraService';
import { getGeneros } from '../../services/generoService';
import { getStates } from '../../services/stateService';
import { getTipos } from '../../services/TipoService';
import { getUsers } from '../../services/userService';
import { createInventory } from '../../services/inventoryService';
import Swal from 'sweetalert2';


export const InventoryNew = ({ handleOpenModal, listInventories }) => {

  const [ users, setUsers ] = useState([]);
  const [ directores, setDirectores ] = useState([]);
  const [ productoras, setProductoras ] = useState([]);
  const [ generos, setGeneros ] = useState([]);
  const [ Tipos, setTipos ] = useState([]);
  const [ states, setStates ] = useState([]);
  const [ valoresForm, setValoresForm ] = useState([]);
  const { serial = '', model = '', description = '', color = '', 
    photo = '', purchaseDate = '', price = '', user, productora, director, tipos, equipmentState } = valoresForm

  const listUsers = async () => {
    try {
      const { data } = await getUsers();
      setUsers(data);

    } catch (error){
      console.log(error);
      
    }
  }

  useEffect(() => {
    listUsers();
  }, []);


  const listDirectores = async () => {
    try {
      const { data } = await getDirectores();
      setDirectores(data);

    } catch (error){
      console.log(error);
    }
  }

  useEffect(() => {
    listDirectores();
  }, []);
  



  const listProductoras = async () => {
    try {
      const { data } = await getProductoras();
      setProductoras(data);

    } catch (error){
      console.log(error);
      
    }
  }

  useEffect(() => {
    listProductoras();
  }, []);


  const listTipos = async () => {
    try {
      const { data } = await getTipos();
      setTipos(data);

    } catch (error){
      console.log(error);

    }
  }
  useEffect(() => {
    listTipos();
  }, []);

    const listGeneros = async () => {
    try {
      const { data } = await getGeneros();
      setGeneros(data);

    } catch (error){
      console.log(error);
    }
  }

  useEffect(() => {
    listGeneros();
  }, []);




  const listStates = async () => {
    try {
      const { data } = await getStates();
      setStates(data);

    } catch (error){
      console.log(error);
      
    }
  }

  useEffect(() => {
    listStates();
  }, []);



  const handleOnChange = ({ target }) => {  // Manejo de cambios en el formulario
    const { name, value } = target;
    setValoresForm({ ...valoresForm, [name]: value });
  }


  const handleOnSubmit = async (e) => {
    e.preventDefault();
    const inventory = {
      serial, model, description, color, photo, 
      purchaseDate, price,
      user: {
        _id: user
      },
      director: {
        _id: directores
      },
      productora: {
        _id: productora
      },
      genero: {
        _id: generos
      },
      tipos: {
        _id: tipos
      },
      equipmentState: {
        _id: equipmentState
      }
    }
    console.log(inventory);

    try {

      Swal.fire({
        allowOutsideClick: false, // Evita que se cierre al hacer clic fuera del modal
        text: 'Cargado...'
      });
      Swal.showLoading();
      const { data } = await createInventory(inventory);
      handleOpenModal();
      listInventories();
      Swal.close();

    } catch (error) {
      console.log(error);
      Swal.close();
    }
  }

  return (  // Formulario para crear un nuevo inventario
    <div className='sidebar'>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col'>
            <div className='sidebar-header'>
              <h3>Nuevo Inventario</h3>
              <i className="fa-solid fa-xmark" onClick={handleOpenModal}></i>
            </div>
          </div>
        </div>
        <div className='row'>
          <div className='col'>
            <hr />
          </div>
        </div>
        <form onSubmit={(e) => handleOnSubmit(e)}>
          <div className='row'>

            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Serial</label>
                <input type="text" name='serial'
                  value={serial}
                  onChange={e => handleOnChange(e)}
                  required
                  className='form-control' />
              </div>
            </div>

            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Modelo </label>
                <input type="text" name='model'
                  value={model}
                  onChange={e => handleOnChange(e)}
                  required
                  className='form-control' />
              </div>
            </div>

            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Descripción </label>
                <input type="text" name='description'
                  value={description}
                  onChange={e => handleOnChange(e)}
                  required
                  className='form-control' />
              </div>
            </div>

            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Color </label>
                <input type="text" name='color'
                  value={color}
                  onChange={e => handleOnChange(e)}
                  required
                  className='form-control' />
              </div>
            </div>
          </div>

          <div className='row'>
            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Foto </label>
                <input type="url" name='photo'
                  value={photo}
                  onChange={e => handleOnChange(e)}
                  required
                  className='form-control' />
              </div>
            </div>
            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Fecha Compra </label>
                <input type="date" name='purchaseDate'
                  value={purchaseDate}
                  onChange={e => handleOnChange(e)}
                  required
                  className='form-control' />
              </div>
            </div>
            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Precio </label>
                <input type="number" name='price'
                  value={price}
                  onChange={e => handleOnChange(e)}
                  required
                  className='form-control' />
              </div>
            </div>
            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Usuario </label>
                <select className='form-select'
                  required
                  name='user'
                  value={user}
                  onChange={e => handleOnChange(e)}>  {/* Manejo de cambios en el select */}
                  <option value="">--SELECCIONE--</option>  {/* Opción por defecto */}
                  {
                    users.map(({ _id, name }) => {
                      return <option key={_id} value={_id}>{name}</option>
                    })
                  }
                </select>
              </div>
            </div>
          </div>

          <div className='row'>
            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Productora </label>
                <select className='form-select'
                  required
                  name='productora'
                  value={productora}
                  onChange={e => handleOnChange(e)}> {/* Manejo de cambios en el select */}
                  <option value="">--SELECCIONE--</option>
                  {
                    productoras.map(({ _id, name }) => {
                      return <option key={_id} value={_id}>{name}</option>
                    })
                  }
                </select>
              </div>
            </div>
            </div>
            <div className='row'>
            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Director </label>
                <select className='form-select'
                  required
                  name='director'
                  value={directores}
                  onChange={e => handleOnChange(e)}> {/* Manejo de cambios en el select */}
                  <option value="">--SELECCIONE--</option>
                  {
                    directores.map(({ _id, name }) => {
                      return <option key={_id} value={_id}>{name}</option>
                    })
                  }
                </select>
              </div>
            </div>
            </div>

            <div className='row'>
            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Genero </label>
                <select className='form-select'
                  required
                  name='genero'
                  value={generos}
                  onChange={e => handleOnChange(e)}> {/* Manejo de cambios en el select */}
                  <option value="">--SELECCIONE--</option>
                  {
                    generos.map(({ _id, name }) => {
                      return <option key={_id} value={_id}>{name}</option>
                    })
                  }
                </select>
              </div>
            </div>


            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Tipo</label>
                <select className='form-select'
                  required
                  name='tipos'
                  value={tipos}
                  onChange={e => handleOnChange(e)}>
                  <option value="">--SELECCIONE--</option>
                  {
                    tipos.map(({ _id, name }) => {
                      return <option key={_id} value={_id}>{name}</option>
                    })
                  }
                </select>
              </div>
            </div>
            <div className='col'>
              <div className="mb-3">
                <label className="form-label">Estado Equipo</label>
                <select className='form-select'
                  required
                  name='equipmentState'
                  value={equipmentState}
                  onChange={e => handleOnChange(e)}>
                  <option value="">--SELECCIONE--</option>
                  {
                    states.map(({ _id, name }) => {
                      return <option key={_id} value={_id}>{name}</option>
                    })
                  }
                </select>
              </div>
            </div>
          </div>
          <div className='row'>
            <div className='col'>
              <button className="btn btn-primary">Guardar</button>
            </div>

          </div>
        </form>
      </div>
    </div>
  )
}
