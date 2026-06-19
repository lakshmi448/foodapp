export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  prepTime: string;
  tags: string[];
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: 'placed' | 'preparing' | 'on_the_way' | 'delivered';
  etaMinutes: number;
  createdAt: string;
  deliveryAddress: string;
}

export interface FoodEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  attendeesCount: number;
  capacity: number;
  coverImage: string;
  tag: string;
  isRegistered: boolean;
}

export interface UploadedAsset {
  id: string;
  name: string;
  size: string;
  type: string;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  role: string; // 'feedback_sketch' | 'menu_spreadsheet' | 'wireframe' | 'screenshot'
  timestamp: string;
}

export interface UserState {
  username: string;
  email: string;
  isLoggedIn: boolean;
}
