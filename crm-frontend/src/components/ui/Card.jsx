function Card({

    titulo,

    valor,

    icono

}) {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <div className="flex justify-between">

                <div>

                    <p className="text-slate-500">

                        {titulo}

                    </p>

                    <h2 className="text-4xl font-bold mt-3">

                        {valor}

                    </h2>

                </div>

                <div className="text-4xl">

                    {icono}

                </div>

            </div>

        </div>

    );

}

export default Card;