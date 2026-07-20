function Boton({
    children,
    onClick,
    type = "button",
    variant = "primary",
    className = "",
    disabled = false,
}) {

    const estilos = {
        primary:
            "bg-blue-600 hover:bg-blue-700 text-white",

        success:
            "bg-emerald-600 hover:bg-emerald-700 text-white",

        danger:
            "bg-red-600 hover:bg-red-700 text-white",

        warning:
            "bg-amber-500 hover:bg-amber-600 text-white",

        secondary:
            "bg-slate-200 hover:bg-slate-300 text-slate-800",
    };

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`
                px-5
                py-2.5
                rounded-lg
                font-medium
                transition
                duration-200
                shadow-sm
                disabled:opacity-50
                disabled:cursor-not-allowed
                ${estilos[variant]}
                ${className}
            `}
        >
            {children}
        </button>
    );
}

export default Boton;