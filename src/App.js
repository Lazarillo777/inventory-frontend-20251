import React from "react";
import { BrowserRouter as Router, Switch, Route, Redirect } from "react-router-dom";
import { Header } from './components/ui/Header';
import { ProductoraView } from './components/productoras/ProductoraView'
import { DirectorView } from './components/Director/DirectorView'
import { GeneroView } from './components/genero/GeneroView'
import { InventoryView } from './components/inventory/InventoryView'
import { TipoView } from './components/tipo/TipoView'
import { EquipmentStateView } from './components/states/EquipmentStateView'
import { UserView } from './components/users/UserView'
import { InventoryUpdate } from "./components/inventory/InventoryUpdate";


function App() {
  return <Router>
    <Header/>
    <Switch>
      <Route exact path='/' component={InventoryView} />
      <Route exact path='/users' component={UserView} />
      <Route exact path='/directors' component={DirectorView} />
      <Route exact path='/productoras' component={ProductoraView} />
      <Route exact path='/generos' component={GeneroView} />
      <Route exact path='/states' component={EquipmentStateView} />
      <Route exact path='/tipos' component={TipoView} />
      <Route exact path='/inventories/edit/:inventoryId' component={ InventoryUpdate } />
      <Redirect to='/' />
    </Switch>
</Router>
}

export default App;
