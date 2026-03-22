export type EntryType = "income" | "expense";

export type Category =
  | "Продукты"
  | "Медицина"
  | "Авто"
  | "Дом"
  | "Коммунальные"
  | "Транспорт"
  | "Развлечения"
  | "Семья"
  | "Подписки"
  | "Другое";

export type FinanceEntry = {
  id: string;
  type: EntryType;
  category: Category;
  amount: number;
  note: string;
  date: string;
  createdAt?: string;
};

export type EntryFormState = {
  type: EntryType;
  category: Category;
  amount: string;
  note: string;
  date: string;
};
