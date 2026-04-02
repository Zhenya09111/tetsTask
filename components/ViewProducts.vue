<template>
  <div class="products">
    <div class="products-pagination-bar">
      <h1 class="products_title">
        Просмотренные товары
      </h1>
      <div class="products-pagination">
        <button class="products-pagination_btn" @click.prevent="prevSlide">
          <img :src="arrow" alt="указатель маршрута" class="products-pagination_btn_arrow arrow_left">
        </button>
        <div class="wrapper_pag">
        <span class="products-pagination_current">{{currentPage}}</span>
        <span class="products-pagination_total">/</span>
        <span class="products-pagination_total">{{totalPages}}</span>
        </div>
        <button class="products-pagination_btn" @click="nextSlide">
          <img :src="arrow" alt="" class="products-pagination_btn_arrow arrow_right">
        </button>
      </div>
    </div>
    <div class="swiper-wrapper">
      <Swiper class="swiper" ref="sliderRef" v-model="currentSlide"
      :products="store.productsList"/>
    </div>

  </div>
</template>

<script setup lang="ts">
import {useProductStore} from "../stores/productStore";
import {watch, ref} from "vue";
import arrow from "~~/assets/icons/arrow.svg"
import Swiper from "~~/components/Swiper.vue";
const currentSlide = ref(0);
const sliderRef = ref(null);
const store = useProductStore()

const prevSlide = () => {
  sliderRef.value?.prevSlide()
}

const currentPage = computed(() => {
  return Math.floor(currentSlide.value / 4) + 1
})

const totalPages = computed(() => {
  return Math.ceil(store.productsList.length / 4)
})

const nextSlide = () => {
  sliderRef.value?.nextSlide()
}

watch(() => store.productsList, () => {
  console.log(store.productsList)
})


</script>

<style lang="scss" scoped>

.wrapper_pag {
  display: flex;
  align-items: baseline;
  gap: 7px;
}
.products {
  display: flex;
  flex-direction: column;
  gap: 43px;
}

.swiper-wrapper {
  width: 100%;
}

.products-pagination-bar {
  display: flex;
  justify-content: space-between;
}

.products_title {
  font-family: var(--font-family), sans-serif;
  font-weight: 500;
  font-size: 30px;
  line-height: 121%;
  color: #1f2432;
  margin-block-start: 0;
  margin-block-end: 0;
}

.products-pagination {
  height: min-content;
  display: flex;
  align-items: center;
  font-family: var(--font-family), sans-serif;
  line-height: 150%;
  gap: 17px;
}

.products-pagination_current {
  font-weight: 500;
  font-size: 24px;
  color: #212121;
}

.products-pagination_total {
  font-weight: 400;
  font-size: 18px;
  color: #797b86;
}

.arrow_right {
  transform: rotate(180deg);
}

.products-pagination_btn {
  border: none;
  background: none;
  padding: 0;
}

.products-pagination_btn_arrow {
  width: 50px;
}

</style>