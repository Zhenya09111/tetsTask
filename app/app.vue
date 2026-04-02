<template>
  <div class="page" v-if="store.productsList.length">
    <Header/>
    <nav class="page-navigationBar">
      <a
          href="#"
          class="page-navigationBar_item"
          @click.prevent="goToHome">
        Главная
      </a>
      <img
          :src="vector"
          alt="указатель ссылки"
          class="linkIndex"
          :class="{rotated: isOpen === 'home'}">
      <a
          href="#"
          class="page-navigationBar_item"
          @click.prevent="goToBasket"
          :style="{color: isOpen === 'basket' ? '#797b86' : '#33374e'}">
        Корзина
      </a>
    </nav>
    <Basket />
    <viewProducts />
  </div>
  <div v-else class="spinner-container">
  <div class="spinner"></div>
  </div>


</template>

<script setup lang="ts">
import Header from "~~/components/Header.vue";
import vector from "~~/assets/icons/Vector.svg";
import viewProducts from '~~/components/ViewProducts.vue'
import {useProductStore} from "~~/stores/productStore";
import Basket from '~~/components/Basket.vue'
import { useFetch} from "nuxt/app";

const isOpen = ref('basket')

const store = useProductStore()
onMounted(() => {
  store.getProductsList()
})

const goToHome = () => {
  isOpen.value = 'home'
}

const goToBasket = () => {
  isOpen.value = 'basket'
}
</script>

<style scoped lang="scss">


.page {
  width: 100%;
  box-sizing: border-box;
  background-color: var(--color);
  padding: 0 70px 0 72px;
}

.page-navigationBar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-block-end: 60px;
}

.page-navigationBar_item {
  font-family: var(--font-family), sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 150%;
  color: #33374e;
  text-decoration: none;
  letter-spacing: -5%;
}

.linkIndex {
  width: 5px;
  height: 8px;
  transform: rotate(0deg);
  transition: transform 0.3s ease;
}

.linkIndex.rotated{
  transform: rotate(180deg);
}

.spinner-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255, 255, 255, 0.9);
}


.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #797b86;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

</style>