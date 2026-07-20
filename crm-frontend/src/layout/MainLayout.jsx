import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function MainLayout({

    usuario,
    cerrarSesion,

    vista,
    setVista,

    children

}){

    return(

        <div className="space-y-6">

            <Navbar
                usuario={usuario}
                cerrarSesion={cerrarSesion}
            />

            <Sidebar
                vista={vista}
                setVista={setVista}
            />

            <main>

                {children}

            </main>

        </div>

    );

}