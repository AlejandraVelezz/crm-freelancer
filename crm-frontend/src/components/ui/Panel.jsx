function Panel({

    titulo,

    children

}) {

    return (

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200">

            {

                titulo && (

                    <div className="border-b border-slate-200 px-6 py-4">

                        <h2 className="text-xl font-semibold text-slate-800">

                            {titulo}

                        </h2>

                    </div>

                )

            }

            <div className="p-6">

                {children}

            </div>

        </div>

    );

}

export default Panel;