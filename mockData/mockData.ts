import {nanoid} from "nanoid";

const name = [{
    name: 'BXC',
    description: 'Вытяжное устройство для механической системы вентиляции',
    image: `/image/item1.png`
}, {
    name: 'G2H',
    description: 'Многофункциональное вытяжное устройство для естественной и гибридной вентиляции',
    image: `/image/item2.png`
}, {
    name: 'GHN',
    description: 'Вытяжное устройство с датчиком присутствия',
    image: `/image/item3.png`
}, {
    name: 'TDA',
    description: 'Вытяжное устройство с датчиком присутствия',
    image: `/image/item4.png`
},{
    name: 'другой BXC',
    description: 'Вытяжное устройство для механической системы вентиляции',
    image: `/image/item1.png`
}, {
    name: 'другой G2H',
    description: 'Многофункциональное вытяжное устройство для естественной и гибридной вентиляции',
    image: `/image/item2.png`
}, {
    name: 'другой GHN',
    description: 'Вытяжное устройство с датчиком присутствия',
    image: `/image/item3.png`
}, {
    name: 'другой TDA',
    description: 'Вытяжное устройство с датчиком присутствия',
    image: `/image/item4.png`
}]

export const data = name.map((item) => {
    return {
        name: `${item.name}`,
        description: item.description,
        characteristic: '12-72/168 м3/ч / гидрорегулируемый расход / от датчика присутствия',
        article: 'G2H1065',
        image: item.image,
        price: 12644,
        minPrice: 6848,
        maxPrice: 56583,
        id: nanoid(),
        minPriceCurrency: 77.60,
        maxPriceCurrency: 643.86,
    }
});

export const testDataSwiper = Array.from({length: 10}, (item, index) => {
    return {
        id: index,
        name: index
    }
})