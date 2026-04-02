export interface IMockData  {
    name: string,
    description: string,
    characteristic: string,
    article: string,
    image: string,
    price: number,
    minPrice: number,
    maxPrice: number,
    id: string,
    minPriceCurrency: number,
    maxPriceCurrency: number,
}

export interface ISwiperProps {
    products: IMockData[],
    modelValue: number
}