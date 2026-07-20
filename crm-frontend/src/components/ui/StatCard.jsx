function StatCard({

    titulo,

    valor,

    color = "blue"

}) {

    const colores = {

        blue: "border-blue-500",

        green: "border-green-500",

        yellow: "border-yellow-500",

        red: "border-red-500"

    };

    return (

        <div
            className={`
                bg-white
                rounded-xl
                shadow
                p-6
                border-l-4
                ${colores[color]}
            `}
        >

            <p className="text-slate-500 text-sm">

                {titulo}

            </p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">

                {valor}

            </h2>

        </div>

    );

}

export default StatCard;