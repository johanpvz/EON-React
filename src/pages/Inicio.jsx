import React from 'react';

const Inicio = () => {
  return (
    <main>
      <section className="destacados">
        <div className="destacados-header">
          <div>
            <span className="etiqueta-seccion">SELECCION</span>
            <h2>Productos destacados</h2>
          </div>
          <a href="/ofertas" className="ver-todos">Ver todos</a>
        </div>

        <div className="grid-productos">
          {/* Producto 1 */}
          <article className="producto-tar">
            <div className="producto-img">
              <span className="badge badge-dorado">OFERTA</span>
              <button className="btn-fav"><i className="fa-regular fa-heart"></i></button>
              <img src="/img/abrigo.png" alt="Producto Destacado" />
              <span className="badge-descuento">-20%</span>
            </div>
            <div className="producto-info">
              <span className="producto-categoria">ABRIGOS</span>
              <h3>Gabardina Trench Elite</h3>
              <div className="producto-puntaje">
                <span className="estrellas">★★★★★</span>
                <span>4.8 (142)</span>
              </div>
              <div className="producto-precio">
                <span className="precio-actual">$289.900</span>
                <del className="precio-anterior">$389.900</del>
              </div>
            </div>
          </article>

          {/* Producto 2 (puedes ir copiando los demás aquí) */}
          <article className="producto-tar">
            <div className="producto-img">
              <span className="badge badge-azul">PREMIUM</span>
              <button className="btn-fav"><i className="fa-regular fa-heart"></i></button>
              <img src="/img/chaqueta.png" alt="Producto Destacado" />
            </div>
            <div className="producto-info">
              <span className="producto-categoria">ABRIGOS</span>
              <h3>Abrigo Camel Urbano</h3>
              <div className="producto-precio">
                <span className="precio-actual">$459.900</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="Contenido">
        <h2>Eon</h2>
        <p>No es en el linea es en lineo</p>
      </section>
    </main>
  );
};

export default Inicio;