'use client';

import Image from "next/image"
import Link from "next/link"
import { Phone, Star, Award, Truck, Shield, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Swal from "sweetalert2";
import { useState } from "react";
import Cart from "@/components/Cart/Cart";
import { Product } from '../components/Products/types';
import Products from "@/components/Products/products";
import Contact from "@/components/Contact/Contact";


interface CartItem extends Product {
  quantity: number
}

const products: Product[] = [
  {
    id: 1,
    name: "Carne Seca Sabor Natural",
    description: "100gr. El sabor auténtico de nuestra carne seca tradicional, sin aditivos.",
    price: 150,
    rating: 4.9,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-05-29%20at%201.43.37%20PM-H3jrw5964Nl0gOfWbUBMLNNxdY2jLv.jpeg",
    category: "Clásico",
    buttonText: "Agregar al carrito",
    buttonColor: "from-green-500 to-emerald-500",
    gradient: "from-green-50 to-emerald-50",
  },
  {
    id: 2,
    name: "Carne Sabor Adobada",
    description: "100gr. El delicioso sabor adobado con especias tradicionales mexicanas.",
    price: 165,
    rating: 4.8,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-05-29%20at%201.43.37%20PM%20%281%29-4IjEUOE5T7RTCCA4SVaa1bWfUCOvhP.jpeg",
    category: "Popular",
    buttonText: "Agregar al carrito",
    buttonColor: "from-red-500 to-rose-500",
    gradient: "from-red-50 to-rose-50",
  },
  {
    id: 3,
    name: "Carne Seca Sabor Lemon Pepper",
    description: "100gr. Nuestra nueva creación con un toque cítrico y pimienta negra.",
    price: 175,
    rating: 5.0,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-05-29%20at%201.43.37%20PM-H3jrw5964Nl0gOfWbUBMLNNxdY2jLv.jpeg",
    category: "Innovación",
    buttonText: "Reservar Compra",
    buttonColor: "from-amber-500 to-orange-500",
    gradient: "from-amber-50 to-orange-50",
  },
]


export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      if (existingItem) {
        return prevCart.map((item) => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
    
    Swal.fire({
      position: 'top-end',
      icon: 'success',
      title: 'Producto agregado',
      showConfirmButton: false,
      timer: 1000,
      background: '#10b981',
      color: 'white',
      width: 300,
    })
  }

  const removeFromCart = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(productId)
    } else {
      setCart((prevCart) => 
        prevCart.map((item) => 
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      )
    }
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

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
          <div className="flex gap-3 items-center">
            <Link
              href="https://www.facebook.com/share/1BM6FZ1iaN/"
              target="_blank"
              aria-label="Facebook"
              className="group relative p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-110  shadow-lg hover:shadow-xl"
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
            
            {/* Carrito de compras */}
           <Cart
              cart={cart}
              isCartOpen={isCartOpen}
              setIsCartOpen={setIsCartOpen}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
              getTotalItems={getTotalItems}
              getTotalPrice={getTotalPrice}
            />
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
      <Products products={products} addToCart={addToCart} />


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
      <Contact />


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