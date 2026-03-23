import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AddProductsComponent from './components/AddProductComponent';
import MakePaymentComponent from './components/MakePaymentComponent';
import SignInComponent from './components/SignInComponent';
import SignUpComponent from './components/SignUpComponent';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import NavbarComponent from './components/NavbarComponent';
import GetProductComponent from './components/GetProductComponent';

function App() {
  return (
    <BrowserRouter>
    <div className="container-fluid">
      <div className="App">
      <header className="App-header">
        <h1>PAMELA'S FOOD SUPPLY</h1>
        
      </header>
      <Routes>
        <Route path='/' element = {<GetProductComponent/>} />
        <Route path='/addproduct' element = {<AddProductsComponent />} />
        <Route path='/makepayment' element = {<MakePaymentComponent/>} />
        <Route path='/signin' element = {<SignInComponent/>} />
        <Route path='/signup' element = {<SignUpComponent/>} />
        <Route path='/navbar' element = {<NavbarComponent/>} />
      </Routes>
    </div>
    </div>
    </BrowserRouter>
  );
}

export default App;
