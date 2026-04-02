<template>
  <div class="order">
    <h1 class="order-title">Итого</h1>
    <div class="order-info-wrapper">
      <div class="order-info">
        <span class="order-info-title">Сумма заказа</span>
        <span class="order-info-result">{{ store.totalPrice ? store.totalPrice.toLocaleString('ru-RU') : '0' }} ₽</span>
      </div>
      <div class="order-info">
        <span class="order-info-title">Количество</span>
        <span class="order-info-result">{{ store.basket.length }} шт</span>
      </div>
      <div class="order-info">
        <span class="order-info-title">Установка</span>
        <span class="order-info-result">{{ store.consentToInstallation ? 'Да' : 'Нет' }}</span>
      </div>
    </div>
    <div class="sepacrator"></div>
    <div class="order-info">
      <span class="price-products">Стоимость товаров</span>
      <span class="price-products-result">{{
          store.totalPrice ? store.totalPrice.toLocaleString('ru-RU') : '0'
        }} ₽</span>
    </div>
    <button class="order_btn btn" @click.prevent="handlerOrder">Оформить заказ</button>
    <button class="buy-in-click btn">Купить в 1 клик</button>
  </div>
</template>

<script setup lang="ts">

import {useProductStore} from "~~/stores/productStore";

const store = useProductStore()

const handlerOrder = async () => {
  const data = await $fetch('/api/order', {
    method: 'post',
    body: {
      total: store.totalPrice,
      products: store.basket
    }
  })
  store.resetBasket()
  console.log(data)
}

</script>

<style lang="scss" scoped>
.sepacrator {
  width: 100%;
  height: 1px;
  background: black;
  margin-block-end: 10px;
}

.order {
  display: flex;
  flex-direction: column;
  padding: 20px 30px;
  background: #f6f8fa;
  border-radius: 5px;
}

.order-info {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.order-title {
  font-family: var(--font-family), sans-serif;
  font-weight: 600;
  font-size: 24px;
  line-height: 121%;
  color: #1f2432;
  margin-block-start: 0;
  margin-block-end: 31px;
}

.order-info-wrapper {
  display: flex;
  flex-direction: column;
  gap: 17px;
  margin-block-end: 30px;
}


.order-info-title {
  font-family: var(--font-family), sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 145%;
  color: #1f2432;
}

.order-info-result {
  font-family: var(--second-family), sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 145%;
  text-align: right;
  color: #1f2432;
}

.price-products {
  font-family: var(--font-family), sans-serif;
  font-weight: 500;
  font-size: 18px;
  line-height: 145%;
  color: #1f2432;
}

.price-products-result {
  font-family: var(--second-family), sans-serif;
  font-weight: 700;
  font-size: 26px;
  line-height: 130%;
  letter-spacing: 0.01em;
  color: #1f2432;
  padding-inline-end: 3px;
}

.btn {
  border-radius: 4px;
  padding: 14px 40px;
  font-family: var(--font-family), sans-serif;
  font-weight: 600;
  font-size: 18px;
  line-height: 145%;
}

.order_btn {
  background: #0069b4;
  color: #fff;
  margin-block-start: 24px;
  margin-block-end: 10px;
  border: none;
}

.buy-in-click {
  border: 1px solid #0069b4;
  color: #0069b4;
  background: #fff;
}

</style>