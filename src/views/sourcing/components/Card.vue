<template>
    <div class="bg-tw-card w-100 rounded-lg p-4 flex justify-between items-center shadow-sm">
      <div>
        <h3 class="text-tw-foreground mb-6 text-sm font-medium">{{ title }}</h3>
        <div class="text-2xl font-semibold text-tw-foreground" v-if="loading">
          <img :src="asset('images/loading.gif')" width="30">
        </div>
        <div class="text-2xl font-semibold text-tw-foreground" v-else>{{ total }}</div>
      </div>
      <div class="flex flex-col align-end">
        <div v-if="rate !== null" class="text-green-500 mb-6 font-medium text-2xl">
            {{ rate }}%
          </div>
          <div class="border shadow-md p-2 rounded-lg">
            <component :is="icon" class="text-3xl text-primary"></component>
          </div>
      </div>
    </div>
  </template>
  
  <script>
  import { asset } from '@cod-network/ui-theme-bo';
  export default {
    data() {
      return {
        asset
      };
    },
    props: {
      title: {
        type: String,
        required: true,
      },
      loading: {
        type: Boolean,
        required: false,
        default: false
      },
      total: {
        type: Number,
        required: true,
      },
      icon: {
        type: [String, Object, Function],
        required: true,
      },
      rate: {
        type: Number,
        default: null,
      },
    },
  };
  </script>
