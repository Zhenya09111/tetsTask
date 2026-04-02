import {ref} from "vue";
import type {IMockData} from "~~/types/typeMockData";

export const useProductStore = defineStore("TestStore", () => {
    const productsList: Ref<Array<IMockData>> = ref([]);
    const basket: Ref<Array<IMockData>> = ref([]);
    const consentToInstallation: Ref<boolean> = ref(false);

    const getProductsList = async () => {
        await new Promise(resolve => {
            setTimeout(resolve, 2000);
        })
        const data = await $fetch('/api/products')
        if (Array.isArray(data)) {
            productsList.value = [...data]
        }
    }

    const decreaseTotal = (id: string) => {
        if (basket.value.find(item => item.id === id).total === 1) {
            basket.value.splice(basket.value.findIndex(item => item.id === id), 1);
        }
        basket.value.find(item => item.id === id).total--
    }

    const increaseTotal = (id: string) => {
        basket.value.find(item => item.id === id).total++
    }

    const weAreInstalling = () => {
        consentToInstallation.value = !consentToInstallation.value;
    }

    const addProduct = (id: string) => {
        const product: IMockData | undefined = productsList.value.find(item => item.id === id);
        if (basket.value.some(it => it.id === id)) {
            basket.value.find(it => it.id === id).total++
        } else {
            basket.value.push({...product, total: 1});
        }
    }

    const totalPrice = computed(() => basket.value.reduce((acc, item) => acc + item.price, 0));

    const totalProducts = computed(() => productsList.value.length);

    const resetBasket = () => {
        basket.value = [];
    }

    return {
        getProductsList,
        addProduct,
        totalProducts,
        productsList,
        basket,
        totalPrice,
        weAreInstalling,
        consentToInstallation,
        decreaseTotal,
        increaseTotal,
        resetBasket
    };
})



