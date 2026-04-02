<template>
  <div class="card">
    <img
        :src="image"
        alt="изображение товара"
        class="card_img">
    <h2 class="card_title">
      {{ name }}
    </h2>
    <p class="card_description">
      {{ description }}
    </p>
    <h2 class="card_price">
      {{ minPrice.toLocaleString('ru-RU') }} <span class="currency">₽</span>
      –
      {{ maxPrice.toLocaleString('ru-RU') }} <span class="currency">₽</span>
    </h2>
    <span class="card_price_currency">
      {{ minPriceCurrency.toFixed(2) }} <span class="currency">€</span>
       –
       {{ maxPriceCurrency.toFixed(2) }} <span class="currency">€</span>
    </span>
    <button class="card-btn" @click.prevent="handlerClick">
      Положить в корзину
    </button>
  </div>
</template>

<script setup lang="ts">
import type {IMockData} from "../types/typeMockData";
import {defineProps} from "vue";
import {useProductStore} from "~~/stores/productStore";
import { watch} from "vue";

const store = useProductStore()

watch(() => store.basket.value, () => {
  console.log(store.basket.value)
})

const handlerClick = () => {
  store.addProduct(prop.id)
}

const prop = defineProps<IMockData>();


</script>

<style lang="scss" scoped>
.card {
  background: #f6f8fa;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-radius: 5px;
  padding: 25px;
  min-height: 563px;
  max-width: 305px;
  box-sizing: border-box;
}

.card_img {
  width: 245px;
  height: 245px;
}

.card_title {
  font-family: var(--bold-family), sans-serif;
  font-weight: 700;
  font-size: 22px;
  line-height: 121%;
  color: #1f2432;
  margin-block-start: 5px;
  margin-block-end: 10px;
}
.card_description{
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 145%;
  color: #1f2432;
  margin-block-start: 0;
  margin-block-end: 0;
}

.card_price{
  font-family: var(--second-family), sans-serif;
  font-weight: 600;
  font-size: 22px;
  line-height: 130%;
  letter-spacing: 0.01em;
  color: #1f2432;
  margin-block-start: auto;
  margin-block-end: 0;
}

.card_price_currency{
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 145%;
  color: #797b86;
  margin-block-end: 22px;
}

.card-btn {
  border-radius: 4px;
  background: #0069b4;
  width: 100%;
  border: none;
  //padding-block: 0;
  //padding-inline: 0;
  padding: 15px 50px;
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 145%;
  text-align: center;
  color: #fff;
}

</style>