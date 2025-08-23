export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  buttonText: string;
  buttonColor: string;
  gradient: string;
}

export interface CartItem extends Product {
  quantity: number;
}