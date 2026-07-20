import { useState } from "react";

import IAForm from "./IAForm";
import IAResultado from "./IAResultado";

export default function IA() {

    const [correo, setCorreo] = useState("");

    return (

        <div className="space-y-6">

            <IAForm
                setCorreo={setCorreo}
            />

            <IAResultado
                correo={correo}
            />

        </div>

    );

}