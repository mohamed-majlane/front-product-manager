<template>
  <div class="list-products-cell">
    <!-- Single Product Badge -->
    <span
        v-if="singleItem && totalItems === 1"
        class="badge-gradient-warning text-white font-bold py-1 px-2 py-2 rounded-lg">
      {{ singleItem.name }} / {{ singleItem.sku }} / {{ singleItem.quantity }}
    </span>

    <!-- Toggle Button for Multiple Products -->
    <div v-else-if="hasItems" class="badge-gradient-warning text-white font-bold rounded-lg w-fit" @click="toggleView">
      <ui-button>
        <span>{{ totalItems }} Products</span>
        <i :class="['mdi', isTableView ? 'mdi-view-list' : 'mdi-table']"></i>
      </ui-button>
    </div>

    <!-- Table View -->
    <div v-if="isTableView && hasItems" class="mt-3 rounded-lg shadow-sm overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
        <tr>
          <th class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider text-left">Product</th>
          <th class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider text-center">SKU</th>
          <th class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider text-center">Quantity</th>
          <th class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider text-right">Price</th>
        </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
        <tr v-for="(item, index) in allItems" :key="index" class="hover:bg-gray-50">
          <td class="px-3 py-2 whitespace-nowrap text-sm text-gray-900 text-left">
            {{ item.name }}
          </td>
          <td class="px-3 py-2 whitespace-nowrap text-sm text-gray-500 text-center">
            {{ item.sku }}
          </td>
          <td class="px-3 py-2 whitespace-nowrap text-sm text-gray-500 text-center">
            {{ item.quantity }}
          </td>
          <td class="px-3 py-2 whitespace-nowrap text-sm font-medium text-gray-900 text-right">
            {{ formatPrice(item.price, item.currency) }}
          </td>
        </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script lang="ts">
import { ILeadDropItem, ILeadItem } from '@cod-network/ui-core';
import { UiButton } from '@cod-network/ui-kit';

interface CombinedItem {
  name: string;
  sku: string;
  quantity: number;
  price: number;
  currency: string;
}

export default {
  name: 'ListItemsCell',
  components: {
    UiButton
  },
  props: {
    items: {
      type: Array as () => ILeadItem[],
      required: false,
      default: () => []
    },
    dropItems: {
      type: Array as () => ILeadDropItem[],
      required: false,
      default: () => []
    }
  },

  data() {
    return {
      isTableView: false
    }
  },

  computed: {
    allItems(): CombinedItem[] {
      const combinedItems: CombinedItem[] = [];

      if (this.items && Array.isArray(this.items)) {
        this.items.forEach(item => {
          if (item.product?.data) {
            combinedItems.push({
              name: item.product.data.name,
              sku: item.product.data.sku,
              quantity: item.quantity,
              price: item.price,
              currency: item.product.data.currency
            });
          }
        });
      }

      if (this.dropItems && Array.isArray(this.dropItems)) {
        this.dropItems.forEach(item => {
          if (item.drop_product?.data) {
            combinedItems.push({
              name: item.drop_product.data.name,
              sku: item.drop_product.data.sku,
              quantity: item.quantity,
              price: item.price,
              currency: item.drop_product.data.currency
            });
          }
        });
      }

      return combinedItems;
    },

    totalItems(): number {
      return this.allItems ? this.allItems.length : 0;
    },

    hasItems(): boolean {
      return this.totalItems > 0;
    },

    singleItem(): CombinedItem | null {
      if (this.hasItems && this.allItems[0]) {
        return this.allItems[0];
      }

      return null;
    }
  },

  methods: {
    toggleView() {
      this.isTableView = !this.isTableView;
    },

    formatPrice(price: number, currency: string): string {
      return `${price} ${currency}`;
    }
  }
}
</script>

<style scoped>
.list-products-cell {
  min-width: 200px;
  padding-top: 10px;
  padding-bottom: 10px;
}

.badge-gradient-warning {
  background: linear-gradient(-135deg, #d29c1c 0%, #e8bc52 100%);
}

/* Dark mode support */
.dark .bg-gray-50 {
  @apply bg-gray-800;
}

.dark .text-gray-500 {
  @apply text-gray-400;
}

.dark .text-gray-900 {
  @apply text-gray-100;
}

.dark .divide-gray-200 {
  @apply divide-gray-700;
}

.dark .hover\:bg-gray-50:hover {
  @apply bg-gray-800;
}
</style>