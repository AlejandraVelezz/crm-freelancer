function TituloPagina({

    titulo,

    descripcion

}) {

    return (

        <div className="mb-8">

            <h1 className="text-4xl font-bold text-slate-800">

                {titulo}

            </h1>

            <p className="mt-2 text-slate-500">

                {descripcion}

            </p>

        </div>

    );

}

export default TituloPagina;