
export enum DocType {
  QUOTE = 'DEVIS',
  ORDER = 'COMMANDE',
  DELIVERY = 'BON DE LIVRAISON',
  INVOICE = 'FACTURE',
  PURCHASE = 'FACTURE ACHAT'
}

export interface Product {
  id: string;
  name: string;
  code: string;
  category: string;
  priceHT: number;
  stock: number;
  minStock: number;
  tvaRate: number;
}

export interface Contact {
  id: string;
  type: 'client' | 'supplier';
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  matriculeFiscale?: string;
}

export interface LineItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  priceHT: number;
  tvaRate: number;
  totalHT: number;
  totalTTC: number;
}

export interface Document {
  id: string;
  type: DocType;
  number: string;
  date: string;
  contactId: string;
  items: LineItem[];
  subTotalHT: number;
  totalTVA: number;
  totalTTC: number;
  status: 'draft' | 'validated' | 'paid' | 'cancelled';
}

export type Page = 'dashboard' | 'products' | 'contacts' | 'documents' | 'stock';
