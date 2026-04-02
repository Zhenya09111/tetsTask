<template>
  <header class="header">
    <div class="header-count">
      <button class="header-count_btn_basket">
      <img
          :src="basket"
          alt="корзина"
          class="header-count_img">
      </button>
      <div class="header-count_wrapper">
        <span class="header-count_info_title">Ваша корзина</span>
        <span class="header-count_total_product">{{store.basket.length}} товара</span>
        <span class="header-count_total_price">{{ store.totalPrice ? store.totalPrice.toLocaleString('ru-RU') : '0' }}
          <span :style="{fontFamily: 'var(--second-family)'}">₽</span>
        </span>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import basket from "../assets/icons/basket.svg";
import {useProductStore} from "~~/stores/productStore";

const store = useProductStore();

</script>

<style lang="scss" scoped>
  .header {
    margin: 45px 0 30px 31px;
    display: flex;
    justify-content: end;
    align-items: center;
    padding: 19px 0 25px 0;
  }
  .header-count {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .header-count_btn_basket {
    border: none;
    background: none;
    display: flex;
    align-items: center;
    padding-block: 0;
    padding-inline: 0;
  }

  .header-count_img {
    width: 32px;
    height: 32px;
    padding-block-start: 10px;
  }


  .header-count_wrapper {
    display: flex;
    flex-direction: column;
  }

  .header-count_info_title {
    font-family: var(--font-family), sans-serif;
    font-weight: 400;
    font-size: 14px;
    line-height: 150%;
    color: #1f2432;
  }
.header-count_total_product{
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 110%;
  color: #797b86;
}

.header-count_total_price{
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 145%;
  color: #1f2432;
}


</style>