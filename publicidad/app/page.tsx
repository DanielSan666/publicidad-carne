'use client';

import Image from "next/image"
import Link from "next/link"
import { Phone, Star, Award, Truck, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-white/20 z-50 shadow-sm">
        <div className="container mx-auto flex justify-between items-center px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Image src="/assets/logo2.png" alt="Los Colorines Logo" width={60} height={60} className="drop-shadow-lg" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                LOS COLORINES
              </h1>
              <p className="text-xs text-gray-600">Beef Artisan Jerky</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-8">
            <Link href="#productos" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Productos
            </Link>
            <Link href="#nosotros" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Sobre Nosotros
            </Link>
            <Link href="#contacto" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Contacto
            </Link>
          </nav>
          <div className="flex gap-3">
            <Link
              href="https://www.facebook.com/share/1BM6FZ1iaN/"
              target="_blank"
              aria-label="Facebook"
              className="group relative p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-110 hover:rotate-3 shadow-lg hover:shadow-xl"
            >
              <svg className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link
              href="https://www.instagram.com/carneseca.loscolorines?igsh=MWdxcTVxdDVhbHZrZQ=="
              target="_blank"
              aria-label="Instagram"
              className="group relative p-3 rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 text-white hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 transition-all duration-300 hover:scale-110 hover:-rotate-3 shadow-lg hover:shadow-xl"
            >
              <svg className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323c.875-.875 2.026-1.297 3.323-1.297s2.448.422 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.244c-.875.807-2.026 1.297-3.323 1.297zm7.83-9.781c-.49 0-.928-.422-.928-.928 0-.49.438-.928.928-.928.49 0 .928.438.928.928 0 .506-.438.928-.928.928zM12.017 7.771c-2.734 0-4.948 2.214-4.948 4.948s2.214 4.948 4.948 4.948 4.948-2.214 4.948-4.948-2.214-4.948-4.948-4.948z"/>
              </svg>
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-orange-600/10"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Award className="h-4 w-4" />
              Desde 2019 - Calidad Artesanal
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 bg-clip-text text-transparent leading-tight">
              "Auténtico Sabor del Norte"
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Jerky artesanal 100% de res, elaborado con técnicas ancestrales y sabores únicos de Durango
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Descubrir Sabores
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-amber-500 text-amber-600 hover:bg-amber-50 font-bold px-8 py-4 text-lg rounded-full transition-all duration-300"
              >
                Ver Productos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-green-50 to-emerald-50">
              <CardContent className="p-6 text-center">
                <div className="bg-green-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">100% Natural</h3>
                <p className="text-gray-600 text-sm">Sin conservadores artificiales</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-amber-50 to-yellow-50">
              <CardContent className="p-6 text-center">
                <div className="bg-amber-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <Award className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Receta Tradicional</h3>
                <p className="text-gray-600 text-sm">Técnicas ancestrales</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardContent className="p-6 text-center">
                <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <Truck className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Envío Rápido</h3>
                <p className="text-gray-600 text-sm">A todo México</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-purple-50 to-pink-50">
              <CardContent className="p-6 text-center">
                <div className="bg-purple-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <Star className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Calidad Premium</h3>
                <p className="text-gray-600 text-sm">Ingredientes selectos</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="productos" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Nuestros Productos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubre nuestra selección de carnes secas artesanales, cada una con su sabor único y característico
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Producto 1 */}
            <Card className="group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 bg-white overflow-hidden">
              <div className="relative overflow-hidden">
                <div className="aspect-square relative">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-05-29%20at%201.43.37%20PM-H3jrw5964Nl0gOfWbUBMLNNxdY2jLv.jpeg"
                    alt="Carne Seca Sabor Natural"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Clásico
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3">Carne Seca Sabor Natural</h3>
                <p className="text-gray-600 mb-4">
                  100gr. El sabor auténtico de nuestra carne seca tradicional, sin aditivos.
                </p>
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-500">(4.9)</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-bold text-green-600">$150</span>
                    <span className="text-gray-500 ml-1">MXN</span>
                  </div>
                  <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full px-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    Comprar Ahora
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Producto 2 */}
            <Card className="group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 bg-white overflow-hidden">
              <div className="relative overflow-hidden">
                <div className="aspect-square relative">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-05-29%20at%201.43.37%20PM%20%281%29-4IjEUOE5T7RTCCA4SVaa1bWfUCOvhP.jpeg"
                    alt="Carne Sabor Adobada"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Popular
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-red-600">Carne Sabor Adobada</h3>
                <p className="text-gray-600 mb-4">
                  100gr. El delicioso sabor adobado con especias tradicionales mexicanas.
                </p>
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-500">(4.8)</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-bold text-red-600">$160</span>
                    <span className="text-gray-500 ml-1">MXN</span>
                  </div>
                  <Button className="bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white rounded-full px-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    Comprar Ahora
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Producto 3 */}
            <Card className="group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 bg-gradient-to-br from-yellow-50 to-amber-50 overflow-hidden relative">
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-amber-400 text-black font-bold py-2 px-6 rounded-full transform rotate-12 shadow-lg z-10">
                ¡NUEVO!
              </div>
              <div className="relative overflow-hidden">
                <div className="aspect-square relative">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-05-29%20at%201.43.37%20PM-H3jrw5964Nl0gOfWbUBMLNNxdY2jLv.jpeg"
                    alt="Carne Seca Sabor Lemon Pepper"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute top-4 left-4 bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-medium">
                  Innovación
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-amber-600">Carne Seca Sabor Lemon Pepper</h3>
                <p className="text-gray-600 mb-4">
                  100gr. Nuestra nueva creación con un toque cítrico y pimienta negra.
                </p>
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-500">(5.0)</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-bold text-amber-600">$175</span>
                    <span className="text-gray-500 ml-1">MXN</span>
                  </div>
                  <Button className="bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-black font-bold rounded-full px-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    Reservar Compra
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="nosotros" className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Nuestra Historia
              </h2>
            </div>
            <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                      <Award className="h-4 w-4" />
                      Desde 2019
                    </div>
                    <p className="text-lg mb-6 text-gray-700 leading-relaxed">
                      Somos una empresa duranguense dedicada a la producción artesanal de carne seca orgánica gourmet,
                      donde la calidad, la tradición y la innovación se unen para ofrecer productos excepcionales.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Desde nuestro inicio en 2019, hemos combinado el conocimiento profundo del sector ganadero con
                      técnicas ancestrales para crear sabores únicos que respetan lo natural.
                    </p>
                  </div>
                  <div className="relative">
                    <div className="aspect-square relative rounded-2xl overflow-hidden shadow-xl">
                      <Image src="/assets/logo2.png" alt="Los Colorines" fill className="object-contain p-8" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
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
          <form 
            className="space-y-6"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;

              const nombre = (form.elements.namedItem("nombre") as HTMLInputElement).value;
              const correo = (form.elements.namedItem("correo") as HTMLInputElement).value;
              const celular = (form.elements.namedItem("celular") as HTMLInputElement).value;

              try {
                const res = await fetch("http://localhost:5000/api/contacto", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({ nombre, correo, celular }),
                });

                const data = await res.json();

                if (res.ok) {
                  alert("✅ Mensaje enviado con éxito");
                  form.reset();
                } else {
                  alert("❌ Error al enviar: " + data.message);
                }
              } catch (err) {
                console.error(err);
                alert("❌ Error de conexión");
              }
            }}
          >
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

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/assets/logo2.png" alt="Los Colorines Logo" width={40} height={40} />
                <h3 className="text-xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                  LOS COLORINES
                </h3>
              </div>
              <p className="text-gray-400 text-sm">
                Carne seca artesanal gourmet, elaborada con técnicas tradicionales y los mejores ingredientes.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Productos</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Carne Seca Natural</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Carne Adobada</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Lemon Pepper</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Paquetes Especiales</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Enlaces</h4>
              <ul className="space-y-2">
                <li><Link href="#nosotros" className="text-gray-400 hover:text-amber-400 transition-colors">Sobre Nosotros</Link></li>
                <li><Link href="#productos" className="text-gray-400 hover:text-amber-400 transition-colors">Productos</Link></li>
                <li><Link href="#contacto" className="text-gray-400 hover:text-amber-400 transition-colors">Contacto</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-amber-400 transition-colors">Términos y Condiciones</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>618 119 8356</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>Durango, México</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Los Colorines. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}