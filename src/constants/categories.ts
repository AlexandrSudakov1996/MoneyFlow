import type { Category } from "../types";

export const expenseCategories: Category[] = [
  "Продукты",
  "Медицина",
  "Авто",
  "Дом",
  "Коммунальные",
  "Транспорт",
  "Развлечения",
  "Семья",
  "Подписки",
  "Другое"
];

export const incomeCategories: Category[] = ["Другое"];

export const allCategoryTabs = ["Все", ...expenseCategories];
