export type TTheme = 'light' | 'dark';

export type TCategory = 'tea' | 'coffee' | 'juice';

export type TSideBarCategory = 'all' | TCategory

export interface ICard {
    name: string,
    category: TCategory,
    description: string,
    src: string;
}