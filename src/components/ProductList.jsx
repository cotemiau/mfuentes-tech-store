import React from 'react';
import ProductCard from './ProductCard';
import Cart from './Cart';
import OrderForm from './OrderForm';
import {products} from '../data/products';
import {addItem,changeQuantity,restoreCart,subtractPurchased} from '../data/cart';
// Ejercicio 1: padre de clase, state, this.setState, map, props y callbacks.
export default class ProductList extends React.Component{
 state={cart:this.loadCart()};
 loadCart(){try{return restoreCart(sessionStorage.getItem('mfuentes-cart-v2'),products);}catch{return [];}}
 componentDidUpdate(_,previous){if(previous.cart!==this.state.cart){try{sessionStorage.setItem('mfuentes-cart-v2',JSON.stringify(this.state.cart));}catch{/* La tienda sigue operativa sin almacenamiento. */}}}
 add=product=>this.setState(prev=>({cart:addItem(prev.cart,product)}));
 change=(id,delta)=>this.setState(prev=>({cart:changeQuantity(prev.cart,id,delta)}));
 clear=purchased=>this.setState(prev=>({cart:subtractPurchased(prev.cart,purchased)}));
 render(){return <><header className="hero mb-4"><span className="eyebrow">MFUENTES / TECNOLOGÍA</span><h1>Equipa tu mundo digital.</h1><p>Accesorios para estudiar, trabajar y disfrutar.</p><a className="btn btn-light" href="#catalogo" onClick={e=>{e.preventDefault();document.getElementById('catalogo').scrollIntoView({behavior:'smooth'});}}>Explorar productos</a></header><div className="row g-4" id="catalogo"><section className="col-lg-8"><h2 className="h4 mb-3">Productos destacados</h2><div className="row g-3">{products.map(product=><div className="col-sm-6" key={product.id}><ProductCard product={product} onAdd={this.add}/></div>)}</div></section><aside className="col-lg-4"><Cart items={this.state.cart} onChange={this.change}/><OrderForm cart={this.state.cart} user={this.props.user} onSaved={this.clear}/></aside></div></>}
}
