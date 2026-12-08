import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,Routes,Route,Link,NavLink} from 'react-router-dom';
import {onAuthStateChanged} from 'firebase/auth';
import {auth,configured} from './services/firebase';
import ProductList from './components/ProductList';
import Account from './components/Account';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
function App(){
 const [user,setUser]=useState(null);
 useEffect(()=>auth?onAuthStateChanged(auth,setUser):undefined,[]);
 return <HashRouter><nav className="topbar"><div className="container d-flex align-items-center justify-content-between flex-wrap gap-3"><Link className="brand" to="/">M<span>Fuentes</span><small> TECH STORE</small></Link><div className="d-flex gap-3"><NavLink to="/">Tienda</NavLink><NavLink to="/cuenta">{user?'Mi cuenta':'Ingresar'}</NavLink></div></div></nav><main className="container py-4">{!configured&&<div className="alert alert-warning small">Modo local: el catálogo y carrito están disponibles. Configura Firebase para registrar pedidos y usuarios.</div>}<Routes><Route path="/" element={<ProductList user={user}/>}/><Route path="/cuenta" element={<Account key={user?.uid||'guest'} user={user}/>}/><Route path="*" element={<Link to="/">Volver al catálogo</Link>}/></Routes></main><footer className="container py-4 text-secondary small">MFuentes Tech Store · Proyecto académico · Sin pagos reales</footer></HashRouter>;
}
createRoot(document.getElementById('root')).render(<App/>);
