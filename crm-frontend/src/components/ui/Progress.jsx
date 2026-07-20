function Progress({ porcentaje }) {

    return (

        <div className="w-full bg-slate-200 rounded-full h-3">

            <div

                className="bg-blue-600 h-3 rounded-full"

                style={{
                    width: `${porcentaje}%`
                }}

            />

        </div>

    );

}

export default Progress;