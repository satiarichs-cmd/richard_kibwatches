import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Getproduct from './components/Getproduct';
import Addproduct from './components/Addproduct';
import Makepayment from './components/Makepayment';
import Singin from './components/Signin';
import Signup from './components/Signup';
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"
import Navbar from './components/Navbar';
function App() {
  return (
    <BrowserRouter>
      <div className="container-fluid justify-content-center">
        <div className="App">
         
          <header className="App-header">
            <h1>It's Fashion</h1>
          </header>
        </div >
        <Routes>
          <Route path='/' element={<Getproduct />} />
          <Route path='/addproduct' element={<Addproduct />} />
          <Route path='makepayment' element={<Makepayment />} />
          <Route path='navber' element={<Makepayment />} />
          <Route path='signin' element={<Singin />} />
          <Route path='signup' element={<Signup />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
