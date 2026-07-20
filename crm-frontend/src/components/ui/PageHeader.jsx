function PageHeader({

    titulo,

    subtitulo,

    children

}) {

    return (

        <div className="flex items-center justify-between mb-8">

            <div>

                <h1 className="text-4xl font-bold text-slate-800">

                    {titulo}

                </h1>

                <p className="mt-2 text-slate-500">

                    {subtitulo}

                </p>

            </div>

            <div>

                {children}

            </div>

        </div>

    );

}

export default PageHeader;