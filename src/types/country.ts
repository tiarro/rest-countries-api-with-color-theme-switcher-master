export type Region =
  | 'Africa'
  | 'Americas'
  | 'Asia'
  | 'Europe'
  | 'Oceania';

export interface Country {
  name: {
    common: string;
    official: string;
  };
  population: number;
  region: Region;
  subregion: string;
  capital: string[];
  flags: {
    svg: string;
    png: string;
  };
  tld: string[];
  currencies: Record<string, { name: string; symbol: string }>;
  languages: Record<string, string>;
  borders?: string[];
  cca3: string;
}
