import React from 'react';
import {money} from '../data/products';
// Hijo: recibe datos y devuelve eventos al padre mediante un callback.
export default function ProductCard({product,onAdd}){return <article className="card product h-100"><img className="card-img-top" src={`${import.meta.env.BASE_URL}images/${product.image}.svg`} alt={product.name}/><div className="card-body d-flex flex-column"><small className="text-secondary">{product.category}</small><h2 className="h5 mt-2">{product.name}</h2><p className="text-secondary small">{product.description}</p><strong className="price mt-auto">{money(product.price)}</strong><button className="btn btn-primary mt-3" onClick={()=>onAdd(product)}>Agregar al carrito</button></div></article>}
