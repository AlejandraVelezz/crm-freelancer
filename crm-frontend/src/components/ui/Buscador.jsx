function Buscador({

    value,

    onChange,

    placeholder = "Buscar..."

}) {

    return (

        <input

            type="text"

            value={value}

            onChange={(e) => onChange(e.target.value)}

            placeholder={placeholder}

            className="

                w-80

                px-4

                py-3

                rounded-lg

                border

                border-slate-300

                bg-white

                text-slate-700

                placeholder:text-slate-400

                shadow-sm

                focus:outline-none

                focus:ring-2

                focus:ring-blue-500

            "

        />

    );

}

export default Buscador;