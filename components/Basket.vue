<template>
  <div class="basket">
    <div class="basket-header">
      <h1 class="basket-header-title">
        Ваша корзина
      </h1>
      <span class="basket-header_total-products">{{store.basket.length }} товара</span>
      <a href="#" @click.prevent="store.resetBasket" class="basket-reset">Очистить корзину</a>
    </div>
      <BasketProduct class="basket-product"/>
      <div class="basket-setting-flag">
        <label>
          <input type="checkbox" name="answer" class="visually-hidden" :checked="store.consentToInstallation" @change="store.weAreInstalling">
          <span></span>
        </label>
        <img :src="tool" alt="картинка инструментов" class="tool-image">
        <div class="setting-flag-info">
          <h1 class="setting-flag-info-title">Установка</h1>
          <p class="setting-flag-info-description">
            Отметьте, если Вам необходима консультация профессионала по монтажу выбранных товаров.
          </p>
        </div>
      </div>

    <order-basket class="basket-order"/>
  </div>
</template>

<script setup lang="ts">

import BasketProduct from "~~/components/BasketProduct.vue";
import tool from "~~/assets/icons/tool.svg"
import OrderBasket from "~~/components/OrderBasket.vue";
import {useProductStore} from "~~/stores/productStore";
const store = useProductStore()

</script>

<style lang="scss" scoped>
.basket {
  display: grid;
  grid-template-columns: minmax(auto, 800px) 1fr;
  grid-template-rows: repeat(3, min-content);
  column-gap: 115px;
  margin-block-end: 95px;
}

.basket-order {
  grid-column: 2/3;
  grid-row: 2/3;
  justify-self: end;
  width: 100%;
}


.basket-product {
  grid-column: 1/2;
  grid-row: 2/3;
}

.basket-setting-flag {
  background: #f6f8fa;
  border-radius: 5px;
  padding: 37px 45px 28px 24px;
  display: flex;
  align-items: center;
  gap: 15px;
  grid-column: 1/2;
  grid-row: 3/4;
}

.setting-flag-info-title {
  font-family: var(--font-family), sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 145%;
  color: #1f2432;
  margin-block-end: 0;
  margin-block-start: 0;
}

.setting-flag-info-description {
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  color: #797b86;
  margin-block-end: 0;
  margin-block-start: 0;
  white-space: nowrap;
}


label span {
  display: inline-block;
  width: 20px;
  height: 20px;
  margin-right: 5px;
  vertical-align: middle;
  border: 1px solid black;
  position: relative;
}

input[type='checkbox']:checked + span::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 17px;
  height: 17px;
  background-color: black;
}

.visually-hidden {
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  width: 1px;
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
}

.basket-header {
  display: flex;
  align-items: end;
  margin-block-end: 50px;
  grid-column: 1/2;
  grid-row: 1/2;
}

.basket-header-title {
  font-family: var(--font-family), sans-serif;
  font-weight: 500;
  font-size: 44px;
  line-height: 121%;
  color: #1f2432;
  margin-block-end: 0;
  margin-block-start: 0;
  margin-right: 22px;
}

.basket-header_total-products {
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 18px;
  line-height: 145%;
  color: #797b86;
}

.basket-reset {
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  text-decoration: underline;
  text-decoration-skip-ink: none;
  text-align: right;
  color: #797b86;
  margin-left: auto;
  padding-block-end: 3px;
}
</style>