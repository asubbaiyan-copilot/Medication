export interface Country {
    id: string;
    name: string;
}

export interface Continent {
    id: string;
    name: string;
    countries: readonly Country[];
}
