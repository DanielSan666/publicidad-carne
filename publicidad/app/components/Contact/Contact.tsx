'use client';

import { Card, CardContent } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Phone } from "lucide-react";
import Link from "next/link";
import Swal from "sweetalert2";

export default function Contact() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;

    const nombre = (form.elements.namedItem("nombre") as HTMLInputElement).value;
    const correo = (form.elements.namedItem("correo") as HTMLInputElement).value;
    const celular = (form.elements.namedItem("celular") as HTMLInputElement).value;

    try {
      Swal.fire({
        title: 'Enviando mensaje...',
        html: 'Por favor espera un momento',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
        background: '#1f2937',
        color: 'white'
      });

      const res = await fetch("http://localhost:5000/api/contacto", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nombre, correo, celular }),
      });

      const data = await res.json();

      Swal.close();

      if (res.ok) {
        Swal.fire({
          title: '¡Mensaje enviado!',
          text: 'Te contactaremos pronto',
          icon: 'success',
          confirmButtonText: 'Aceptar',
          confirmButtonColor: '#f59e0b',
          background: '#1f2937',
          color: 'white',
          iconColor: '#10b981'
        });
        form.reset();
      } else {
        Swal.fire({
          title: 'Error',
          text: data.message || 'Hubo un problema al enviar el mensaje',
          icon: 'error',
          confirmButtonText: 'Entendido',
          confirmButtonColor: '#f59e0b',
          background: '#1f2937',
          color: 'white',
          iconColor: '#ef4444'
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: 'Error de conexión',
        text: 'No se pudo conectar con el servidor',
        icon: 'error',
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#f59e0b',
        background: '#1f2937',
        color: 'white',
        iconColor: '#ef4444'
      });
    }
  };

  return (
    <section id="contacto" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Contáctanos
          </h2>
          <p className="text-xl text-gray-300">¿Listo para probar el mejor jerky artesanal?</p>
        </div>

        <div className="max-w-md mx-auto">
          <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md">
            <CardContent className="p-8">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="nombre" className="block mb-2 font-medium text-white">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    className="w-full p-4 border-0 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-400 focus:outline-none transition-all duration-300"
                    placeholder="Tu nombre"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="correo" className="block mb-2 font-medium text-white">
                    Correo
                  </label>
                  <input
                    type="email"
                    id="correo"
                    name="correo"
                    className="w-full p-4 border-0 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-400 focus:outline-none transition-all duration-300"
                    placeholder="tucorreo@ejemplo.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="celular" className="block mb-2 font-medium text-white">
                    Celular
                  </label>
                  <input
                    type="tel"
                    id="celular"
                    name="celular"
                    className="w-full p-4 border-0 rounded-xl bg-white/20 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-amber-400 focus:outline-none transition-all duration-300"
                    placeholder="Tu número de teléfono"
                    required
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Enviar Mensaje
                </Button>
              </form>

              <div className="mt-8 text-center">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <div className="bg-amber-500 p-2 rounded-full">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-lg font-medium text-white">618 119 8356</span>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <Link
                  href="https://www.facebook.com/share/1BM6FZ1iaN/"
                  target="_blank"
                  aria-label="Facebook"
                  className="group relative p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-110 shadow-xl hover:shadow-2xl transform hover:rotate-3"
                >
                  <svg className="h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
                </Link>
                <Link
                  href="https://www.instagram.com/carneseca.loscolorines?igsh=MWdxcTVxdDVhbHZrZQ=="
                  target="_blank"
                  aria-label="Instagram"
                  className="group relative p-4 rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 transition-all duration-300 hover:scale-110 shadow-xl hover:shadow-2xl transform hover:-rotate-3"
                >
                  <svg className="h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c"/>
                  </svg>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}