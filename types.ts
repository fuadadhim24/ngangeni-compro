export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'makanan' | 'minuman' | 'snack' | 'frozen';
  image: string;
  isPopular?: boolean;
  spicyLevel?: number; // 0-5
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum SECTION_ID {
  HOME = 'home',
  MENU = 'menu',
  FROZEN = 'frozen',
  ABOUT = 'about',
  LOCATION = 'location',
}