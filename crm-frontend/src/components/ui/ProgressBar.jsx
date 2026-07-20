function ProgressBar({ porcentaje = 0 }) {

    let color = "bg-red-500";

    if (porcentaje >= 70) {

        color = "bg-green-500";

    }

    else if (porcentaje >= 30) {

        color = "bg-yellow-500";

    }

    return (

        <div className="w-full">

            <div className="w-full bg-slate-200 rounded-full h-3">

                <div

                    className={`${color} h-3 rounded-full transition-all duration-500`}

                    style={{

                        width: `${porcentaje}%`

                    }}

                />

            </div>

            <p className="text-xs text-slate-500 mt-1 text-center">

                {porcentaje}%

            </p>

        </div>

    );

}

export default ProgressBar;