<template>
  <div class="basket-products">
    <ul class="basket-products-list">
      <li class="basket-products-list-item" v-for="item of store.basket" :key="item.id">
        <img
            :src="item.image"
            alt="изображение товара"
            class="basket-products-list-item_img">
        <div class="basket-products-list-item_info">
          <h2 class="basket-products-list-item_info_name">
            Вытяжное устройство {{ item.name }}
          </h2>
          <p class="basket-products-list-item_info_description">
            {{ item.characteristic }}
          </p>
          <span class="basket-products-list-item_info_article">
            Артикул: {{ item.article }}
          </span>
        </div>
        <div
            class="basket-products-list-item_counter_wrapper"
            :style="{paddingBlockStart: item.total > 1 ? '23px' : 0}">
          <div class="basket-products-list-item_counter">
            <button
                class="basket-products-list-item_counter_btn_minus btn_wrapper"
                @click.prevent="store.decreaseTotal(item.id)">
              <img
                  :src="minus"
                  alt="кнопка убавления товара"
                  class="basket-products-list-item_counter_btn_minus">
            </button>
            <span class="basket-products-list-item_counter_total btn_wrapper">{{ item.total }}</span>
            <button
                class="basket-products-list-item_counter_btn_plus btn_wrapper"
                @click.prevent="store.increaseTotal(item.id)">
              <img :src="plus" alt="кнопка добавления товара" class="basket-products-list-item_counter_btn_plus">
            </button>
          </div>
          <span
              class="basket-products-list-item_counter_summury"
              v-show="item.total > 1">{{ item.price.toLocaleString('ru-RU') }}₽/шт.</span>
        </div>
        <span class="basket-products-list-item_price">{{ item.price * item.total }}</span>
        <button class="basket-products-list-item_cancel">
          <img :src="cancel" alt="кнопка сброса из корзины" class="basket-products-list-item_cancel_img">
        </button>
      </li>
    </ul>

  </div>
</template>

<script setup lang="ts">
import minus from '~~/assets/icons/minus.svg'
import plus from '~~/assets/icons/plus.svg'
import cancel from '~~/assets/icons/cancel.svg'
import {useProductStore} from "~~/stores/productStore";

const store = useProductStore()

</script>

<style lang="scss" scoped>
.basket-products-list {
  list-style: none;
  margin-bottom: 25px;
  padding-inline-start: 0;
  margin-block-start: 0;
  margin-block-end: 0;
}

.basket-products-list-item {
  display: flex;
  align-items: center;
  border-bottom: 1px solid #c4c4c4;
  padding-left: 15px;
  padding-bottom: 21px;
  margin-block-end: 24px;
}

li:last-of-type {
  border: none;
}

.basket-products-list-item_img {
  margin-right: 30px;
  width: 100px;
  height: 100px;
}

.basket-products-list-item_info {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-right: 84px;
}

.basket-products-list-item_info_name {
  font-family: var(--font-family), sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 145%;
  color: #1f2432;
  margin-block-end: 0;
  margin-block-start: 0;
}

.basket-products-list-item_info_description {
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 150%;
  color: #2c3242;
  margin-block-end: 0;
  margin-block-start: 0;
  width: 260px;
}

.basket-products-list-item_info_article {
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  color: #797b86;
  margin-block-end: 0;
  margin-block-start: 0;
}

.btn_wrapper {
  width: 32px;
  height: 36px;
  background: #f6f8fa;
  border: none;
  display: flex;
  align-items: center;
  padding-block: 0;
  padding-inline: 0;
  justify-content: center;
}

.basket-products-list-item_counter_btn_minus {
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
}

.basket-products-list-item_counter_total {
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  text-align: center;
  color: #1f2432;
}


.basket-products-list-item_counter_btn_plus {
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}

.basket-products-list-item_counter {
  display: flex;
  align-items: center;
  gap: 2px;
}

.basket-products-list-item_counter_wrapper {
  display: flex;
  flex-direction: column;
  //padding-block-start: 23px;
  gap: 8px;
  align-items: center;
  justify-content: center;
  margin-right: 85px;
}

.basket-products-list-item_counter_summury {
  font-family: var(--second-family), sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 145%;
  text-align: center;
  color: #1f2432;
}

.basket-products-list-item_price {
  font-family: var(--second-family), sans-serif;
  font-weight: 500;
  font-size: 18px;
  line-height: 145%;
  text-align: right;
  color: #1f2432;
  margin-right: 30px;
  white-space: nowrap;
}

.basket-products-list-item_cancel {
  margin-bottom: auto;
  background: none;
  border: none;
}

</style>