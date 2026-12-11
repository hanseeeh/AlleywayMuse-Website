export type MenuItem = {
  name: string;
  description: string;
  price: number;
  signature?: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  note: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [];
