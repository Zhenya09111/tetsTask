<template>
  <div>
    <swiper
        :slides-per-view="4"
        :space-between="20"
        @swiper="mySwiper=$event"
        @slideChange="onSlideChange"
        :modules="modules"
        :touchRatio="1"
        :touchAngle="45"
        :touchStartPreventDefault="false"
        :simulateTouch="true"
        :mousewheel="{
        enabled: true,
        forceToAxis: true,
        sensitivity: 1.2,
        thresholdDelta: 5,
        thresholdTime: 150
      }"
        :speed="700"
    >
      <swiper-slide v-for="item in products" :key="item.id">
        <viewProductCard :="item"/>
      </swiper-slide>

    </swiper>
  </div>
</template>

<script setup lang="ts">
import {Swiper, SwiperSlide} from 'swiper/vue';
import {Navigation, Mousewheel} from 'swiper/modules';
import 'swiper/css';
import {ref} from "vue";
import ViewProductCard from "./ViewProductCard.vue";
import type {IMockData} from "~~/types/typeMockData";

const mySwiper = ref(null);
defineProps<{
  products: IMockData[],
  modelValue: number
}>();
const modules = [Navigation, Mousewheel]
const emit = defineEmits(['update:modelValue'])

const nextSlide = () => {
  if (mySwiper.value) {
    mySwiper.value.slideNext();
  }
};

const prevSlide = () => {
  if (mySwiper.value) {
    mySwiper.value.slidePrev();
  }
};

const onSlideChange = () => {
  console.log('slide change');
  emit('update:modelValue', mySwiper.value?.activeIndex);
};

defineExpose({
  nextSlide,
  prevSlide
})

</script>

<style scoped>
</style>