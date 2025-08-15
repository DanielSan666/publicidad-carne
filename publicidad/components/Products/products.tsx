'use client';

import { Product, CartItem } from '../Products/types';
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import Swal from "sweetalert2";

interface ProductsProps {
  products: Product[];
  addToCart: (product: Product) => void;
}



const renderStars = (rating: number) => {
  return Array(5).fill(0).map((_, i) => (
    <Star
      key={i}
      className={`h-4 w-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
    />
  ));
};

export default function Products({ products, addToCart }: ProductsProps) {
  return (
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
          {products.map((product) => (
            <Card key={product.id} className="group border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 bg-white overflow-hidden">
              <div className="relative overflow-hidden">
                <div className="aspect-square relative">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {product.category}
                </div>
                {product.id === 3 && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                    ¡NUEVO!
                  </div>
                )}
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                <p className="text-gray-600 mb-4">
                  {product.description}
                </p>
                <div className="flex items-center gap-2 mb-4">
                  {renderStars(product.rating)}
                  <span className="text-sm text-gray-500">({product.rating})</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-3xl font-bold text-green-600">${product.price}</span>
                    <span className="text-gray-500 ml-1">MXN</span>
                  </div>
                  {product.id === 3 ? (
                    <Button 
                      onClick={() => {
                        Swal.fire({
                          position: 'top-end',
                          icon: 'success',
                          title: 'Reserva realizada',
                          text: 'Te contactaremos para confirmar tu reserva',
                          showConfirmButton: false,
                          timer: 1500,
                          background: '#f59e0b',
                          color: 'white',
                          width: 300,
                        });
                      }}
                      className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold rounded-full px-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      {product.buttonText}
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => addToCart(product)}
                      className={`bg-gradient-to-r ${product.buttonColor} hover:${product.buttonColor.replace('500', '600')} text-white font-bold rounded-full px-6 shadow-lg hover:shadow-xl transition-all duration-300`}
                    >
                      {product.buttonText}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}