import React from 'react'

const Clientes = () => {

    const logoImages = [
        { nombre: "ARCA", imagen: "/images/clientes/clientes_1.png" },
        { nombre: "Credipaz", imagen: "/images/clientes/clientes_2.png" },
        { nombre: "Eldu Trafoconsult", imagen: "/images/clientes/clientes_3.png" },
        { nombre: "Phi-Digital", imagen: "/images/clientes/clientes_4.png" },
        { nombre: "NDM Repuestos", imagen: "/images/clientes/clientes_5.png" }
    ]
    
    return (
        <div className="w-screen overflow-hidden">
            <div className="text-center mt-2 mb-6">
                <h2 className="text-sm text-gray-500 font-medium">Nuestra cartera de clientes</h2>
            </div>

            <div className="logo-marquee">
                <div className="logo-track">
                    {[...logoImages, ...logoImages, ...logoImages].map((logo, idx) => (
                        <img
                            key={`logo-slide-${idx}`}
                            src={logo.imagen || "/placeholder.svg"}
                            alt={idx < logoImages.length ? `Cliente: ${logo.nombre}` : ""}
                            aria-hidden={idx >= logoImages.length}
                            loading="lazy"
                            className="h-12 w-auto mx-6"
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export { Clientes }