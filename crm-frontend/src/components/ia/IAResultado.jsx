export default function IAResultado({ correo }) {

    function copiar() {

        navigator.clipboard.writeText(correo);

        alert("Correo copiado al portapapeles.");

    }

    function descargar() {

        const blob = new Blob(

            [correo],

            { type: "text/plain;charset=utf-8" }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "correo_generado.txt";

        link.click();

        URL.revokeObjectURL(url);

    }

    if (!correo) {

        return (

            <div className="bg-gray-800 rounded-lg p-6">

                <h2 className="text-2xl font-bold">

                    Correo generado

                </h2>

                <p className="text-gray-400 mt-4">

                    Aquí aparecerá el correo generado por la IA.

                </p>

            </div>

        );

    }

    return (

        <div className="bg-gray-800 rounded-lg p-6 space-y-5">

            <div className="flex justify-between items-center">

                <h2 className="text-2xl font-bold">

                    📧 Correo generado

                </h2>

                <div className="flex gap-3">

                    <button

                        onClick={copiar}

                        className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded"

                    >

                        📋 Copiar

                    </button>

                    <button

                        onClick={descargar}

                        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"

                    >

                        💾 Descargar

                    </button>

                </div>

            </div>

            <textarea

                value={correo}

                readOnly

                rows={20}

                className="w-full bg-gray-900 rounded-lg p-4 font-mono"

            />

        </div>

    );

}