<template>
  <div class="list-products-cell">
    <!-- Single Item Badge -->
    <span
        v-if="singleItem && totalItems === 1"
        class="badge-gradient-warning text-white font-bold py-1 px-2 rounded-lg">
      Qty: {{ singleItem.quantity }} · Price: {{ formatPrice(singleItem.price) }}
      <template v-if="singleItem.backup_price">
        · Backup: {{ formatPrice(singleItem.backup_price) }}
      </template>
    </span>

    <!-- Toggle Button for Multiple Products -->
    <div v-else-if="hasItems" class="badge-gradient-warning text-white font-bold rounded-lg w-fit" @click="toggleView">
      <ui-button>
        <span>{{ totalItems }} {{ totalItems === 1 ? 'Entry' : 'Entries' }}</span>
        <i :class="['mdi', isTableView ? 'mdi-view-list' : 'mdi-table']"></i>
      </ui-button>
    </div>

    <!-- Table View -->
    <div v-if="isTableView && hasItems" class="mt-3 rounded-lg shadow-sm overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
        <tr>
          <th class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider text-left">Quantity</th>
          <th class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider text-center">Price</th>
          <th class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider text-center">Backup Price</th>
        </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
        <tr v-for="(item, index) in normalizedItems" :key="index" class="hover:bg-gray-50">
          <td class="px-3 py-2 whitespace-nowrap text-sm text-gray-900 text-left">
            {{ item.quantity }}
          </td>
          <td class="px-3 py-2 whitespace-nowrap text-sm font-medium text-gray-900 text-center">
            {{ formatPrice(item.price) }}
          </td>
          <td class="px-3 py-2 whitespace-nowrap text-sm text-gray-500 text-center">
            {{ item.backup_price ? formatPrice(item.backup_price) : '-' }}
          </td>
        </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script lang="ts">
import { UiButton } from '@cod-network/ui-kit';

interface MarketplaceItemRow {
  quantity: string | number;
  price: string | number;
  backup_price?: string | number | null;
}

export default {
  name: 'ListItemsCell',
  components: {
    UiButton
  },
  props: {
    items: {
      type: Array as () => MarketplaceItemRow[],
      required: false,
      default: () => []
    },
    currency: {
      type: String,
      default: 'USD'
    }
  },

  data() {
    return {
      isTableView: false
    }
  },

  computed: {
    normalizedItems(): MarketplaceItemRow[] {
      if (!Array.isArray(this.items)) {
        return [];
      }

      return this.items.map(item => ({
        quantity: item.quantity ?? '-',
        price: item.price ?? '-',
        backup_price: item.backup_price ?? null
      }));
    },

    totalItems(): number {
      return this.normalizedItems.length;
    },

    hasItems(): boolean {
      return this.totalItems > 0;
    },

    singleItem(): MarketplaceItemRow | null {
      if (this.hasItems && this.normalizedItems[0]) {
        return this.normalizedItems[0];
      }

      return null;
    }
  },

  methods: {
    toggleView() {
      this.isTableView = !this.isTableView;
    },

    formatPrice(value: string | number | null | undefined): string {
      if (value === null || value === undefined || value === '') {
        return '-';
      }

      // const numeric = Number(value);
      // if (!Number.isNaN(numeric)) {
      //   return new Intl.NumberFormat(undefined, {
      //     style: 'currency',
      //     currency: this.currency,
      //     currencyDisplay: 'narrowSymbol',
      //     minimumFractionDigits: 0,
      //   }).format(numeric);
      // }

      return String(value);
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
  background-color: #1f2937;
}

.dark .text-gray-500 {
  color: #9ca3af;
}

.dark .text-gray-900 {
  color: #f3f4f6;
}

.dark .divide-gray-200 {
  border-color: #374151;
}

.dark .hover\:bg-gray-50:hover {
  background-color: #1f2937;
}
</style>