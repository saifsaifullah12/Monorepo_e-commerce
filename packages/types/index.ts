export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  status: number;
}
