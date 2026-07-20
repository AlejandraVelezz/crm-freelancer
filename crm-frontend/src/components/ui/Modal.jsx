function Modal({

    abierto,

    titulo,

    children,

    onClose

}) {

    if (!abierto) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">

            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

                <div className="flex justify-between items-center border-b p-5">

                    <h2 className="text-2xl font-bold">

                        {titulo}

                    </h2>

                    <button

                        onClick={onClose}

                        className="text-2xl text-slate-500 hover:text-red-600"

                    >

                        ×

                    </button>

                </div>

                <div className="p-6">

                    {children}

                </div>

            </div>

        </div>

    );

}

export default Modal;