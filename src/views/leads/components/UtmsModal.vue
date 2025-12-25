<template>
  <table class="min-w-full bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden">
    <tbody>
      <tr v-for="(utm, index) in utms" :key="index">
        <td class="px-6 py-4 text-sm font-extrabold text-black text-left">{{ utm.utm_type }}</td>
        <td class="px-6 py-4 text-sm font-bold text-gray-800 text-left">{{ utm.value }}</td>
      </tr>
    </tbody>
  </table>
  </template>

<script lang="ts">
import { IUtmResponse } from '@cod-network/ui-core';

export default{
    props: {
      utms: {
          type: Object as () => IUtmResponse[],
          required: true
      }
    },
    data() {
        return {
        }
    }
}
</script>
