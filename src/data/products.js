export const products = [
{id:'k1',name:'Teclado mecánico',category:'Escritura',price:39990,image:'keyboard',description:'Formato compacto y teclas de respuesta precisa.'},
{id:'m1',name:'Mouse inalámbrico',category:'Accesorios',price:19990,image:'mouse',description:'Diseño ergonómico para el uso diario.'},
{id:'h1',name:'Audífonos over-ear',category:'Audio',price:34990,image:'headphones',description:'Almohadillas cómodas y sonido envolvente.'},
{id:'w1',name:'Webcam Full HD',category:'Video',price:29990,image:'webcam',description:'Ideal para reuniones y clases en línea.'}
];
export const money = n => new Intl.NumberFormat('es-CL',{style:'currency',currency:'CLP'}).format(n);
