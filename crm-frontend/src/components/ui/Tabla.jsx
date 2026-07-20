function Tabla({

    columnas,

    children

}) {

    return (

        <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">

            <table className="w-full">

                <thead className="bg-slate-100">

                    <tr>

                        {

                            columnas.map((columna) => (

                                <th

                                    key={columna}

                                    className="

                                        p-4

                                        text-left

                                        text-slate-700

                                        font-semibold

                                    "

                                >

                                    {columna}

                                </th>

                            ))

                        }

                    </tr>

                </thead>

                <tbody className="divide-y divide-slate-200 text-slate-700">

                    {children}

                </tbody>

            </table>

        </div>

    );

}

export default Tabla;