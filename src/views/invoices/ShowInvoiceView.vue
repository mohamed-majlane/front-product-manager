<template>
  <content-block
      title="Invoice Details"
      :icon="FaFileInvoiceDollar"
      :breadcrumbs="[
            { text: 'Invoices'},
            { text: 'Invoice Details'},
          ]"
  >
        <template #button>
          <ActionMenu
            :buttons="[
              {
                type: 'button',
                label: 'Download PDF',
                icon: 'AkDownload',
                class: 'bg-success items-center text-white border text-sm p-3',
                onClick: () => downloadPDF()
              }
            ]"
            buttonClass="bg-blue-900 text-white font-semibold rounded-md"
          />
        </template>

        <template #data-content>
          <div v-if="loading" class="flex justify-center items-center h-64">
            Loading...
          </div>

          <div v-else class="p-6 rounded-lg shadow">
            <!-- Invoice Header -->
            <div class="bg-amber-50 p-4 rounded mb-6">
              <p class="text-yellow-600">
                Details invoice Client : {{ authStore.user?.name }} for the period {{ invoice?.start_at }} - {{ invoice?.end_at }}
              </p>
            </div>

            <!-- Invoice Table -->
            <div class="overflow-x-auto">
              <table class="min-w-full">
                <thead class="bg-gray-100">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">#</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Description</th>
                  <th class="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Quantity</th>
                  <th class="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Price USD</th>
                  <th class="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Total USD</th>
                </tr>
                </thead>
                <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                <tr v-for="(item, index) in invoiceItems" :key="index" class="text-tw-forground">
                  <td></td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm">{{ item.description }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-right">
                    <ui-button variant='link' class="font-semibold" v-if="item.filters" @click="redirectToListOrders(item.filters, item.redirect_to)">{{ item.quantity }}</ui-button>
                    <p v-else>{{ item.quantity ?? '-' }}</p>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-right">{{ formatNumber(item.price) }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-right">{{ formatNumber(item.total) }}</td>
                </tr>
                </tbody>
              </table>
            </div>

            <!-- Totals Section -->
            <div class="mt-8 mr-8 border-t pt-4" v-if="invoice">
              <div class="flex justify-end">
                <div class="w-80">
                  <div class="flex justify-between py-2">
                    <span class="font-medium">Subtotal: Total to pay by client</span>
                    <span>{{ invoice.sub_total }}</span>
                  </div>
                  <div class="flex justify-between py-2 border-t border-gray-200">
                    <span class="font-bold">Total:</span>
                    <span class="font-bold">{{ invoice.profits }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
  </content-block>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { ContentBlock } from '@cod-network/ui-theme-bo';
import { invoiceService, mediaService, alertService } from '@cod-network/ui-core';
import { IInvoice, IInvoiceDetails, IInvoiceDetailsData, IShippedFreeAgentItems, IShippedItems } from '@cod-network/ui-core';
import { ProductTypes, FeeType, OrderStatus, PaymentMode, NationalType, DateType, IncludeExcludeFields, DateFields } from '@cod-network/ui-core'
import { FaFileInvoiceDollar } from '@kalimahapps/vue-icons';
import { useAuthStore } from "@cod-network/ui-core";
import {emitError} from "@cod-network/ui-kit";
import {ActionMenu} from "@cod-network/ui-kit";

interface IInvoiceItem {
  description: string;
  quantity?: number;
  price?: number|string;
  total?: number|string;
  filters?: Object;
  redirect_to?: string;
}

export default defineComponent({
  name: 'ShowInvoiceView',
  components: {
    ActionMenu,
    ContentBlock,
    FaFileInvoiceDollar
  },
  props: {
    id: {
      type: String,
      required: true
    }
  },
  setup() {
    const authStore = useAuthStore();

    return {
      authStore,
      FaFileInvoiceDollar,
    };
  },
  data() {
    return {
      loading: true,
      invoice: null as IInvoice | null,
    };
  },
  computed: {
    invoiceItems(): IInvoiceItem[] {
      if (!this.invoice) {
        return [];
      }

      const invoiceDetailsData = this.invoice?.details as IInvoiceDetailsData;
      const invoiceDetails = invoiceDetailsData.data as IInvoiceDetails;

      return [
        {
          description: "Leads Entered",
          quantity: invoiceDetails.entered?.count,
          price: invoiceDetails.entered?.price,
          total: invoiceDetails.entered?.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.CreatedAt },
          redirect_to: 'leads',
        },
        {
          description: "Orders Confirmed (Gadget)",
          quantity: invoiceDetails.confirmed_gadget?.count,
          price: invoiceDetails.confirmed_gadget?.price,
          total: invoiceDetails.confirmed_gadget?.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.CreatedAt, product_type : ProductTypes.Gadget }
        },
        {
          description: "Orders Confirmed (Cosmetic)",
          quantity: invoiceDetails.confirmed_cosmetic.count,
          price: invoiceDetails.confirmed_cosmetic.price,
          total: invoiceDetails.confirmed_cosmetic.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.CreatedAt, product_type : ProductTypes.Cosmetic }
        },
        {
          description: "Orders Confirmed UpDownCrossSell (Gadget)",
          quantity: invoiceDetails.up_sell_gadget?.count,
          price: invoiceDetails.up_sell_gadget?.price,
          total: invoiceDetails.up_sell_gadget?.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.CreatedAt, product_type : ProductTypes.Gadget, fee_type: FeeType.UpDownCrossSell }
        },
        {
          description: "Orders Confirmed UpDownCrossSell (Cosmetic)",
          quantity: invoiceDetails.up_sell_gadget_cosmetic?.count,
          price: invoiceDetails.up_sell_gadget_cosmetic?.price,
          total: invoiceDetails.up_sell_gadget_cosmetic?.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.CreatedAt, product_type : ProductTypes.Cosmetic, fee_type: FeeType.UpDownCrossSell }
        },
        {
          description: "Orders Delivered (Gadget)",
          quantity: invoiceDetails.delivered_gadget?.count,
          price: invoiceDetails.delivered_gadget?.price,
          total: invoiceDetails.delivered_gadget?.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.DeliveredAt, product_type : ProductTypes.Gadget, status: OrderStatus.Delivered, whereNotNulls: ['lead_id'] }
        },
        {
          description: "Product cost (COD Drop)",
          quantity: invoiceDetails.product_cost.count,
          price: invoiceDetails.product_cost.price,
          total: invoiceDetails.product_cost.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.DeliveredAt, status: OrderStatus.Delivered, whereNotNulls: ['lead_id'], client_id: invoiceDetails.client_id, isMpProduct: true}
        },
        {
          description: "Transactions",
          quantity: invoiceDetails.transactions.count,
          total: invoiceDetails.transactions.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.CreatedAt, pay_mode: PaymentMode.Prepaid  },
          redirect_to: 'leads',
        },
        {
          description: "Orders Delivered (Cosmetic)",
          quantity: invoiceDetails.delivered_cosmetic.count,
          price: invoiceDetails.delivered_cosmetic.price,
          total: invoiceDetails.delivered_cosmetic.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.DeliveredAt, product_type : ProductTypes.Cosmetic, status: OrderStatus.Delivered, whereNotNulls: ['lead_id']  }
        },
        {
          description: "Orders Delivery Fees",
          quantity: invoiceDetails.delivered_fees?.count,
          price: invoiceDetails.delivered_fees?.price,
          total: invoiceDetails.delivered_fees?.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.DeliveredAt, status: OrderStatus.Delivered, whereNotNulls: ['lead_id'] }
        },
        {
          description: "Duty & Clearance Charges (orders shipped International to KW)",
          quantity: invoiceDetails.duty_clearance_kw?.count,
          price: invoiceDetails.duty_clearance_kw.price,
          total: invoiceDetails.duty_clearance_kw?.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.ShippedAt, country_to: invoiceDetails.duty_clearance_kw.to_country_id, national_type: NationalType.International  }
        },
        {
          description: "COD Fees: 5.00% of total orders delivered (International and National)",
          quantity: invoiceDetails.cod?.count,
          price: invoiceDetails.cod?.price,
          total: invoiceDetails.cod?.total,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.DeliveredAt, status: OrderStatus.Delivered }
        },
        {
          description: "COD Amount: total price of orders delivered",
          quantity: invoiceDetails.cod?.count,
          price: invoiceDetails.cod?.price,
          total: invoiceDetails.cod?.price,
          filters: { [DateFields.from]: invoiceDetails.started_at, [DateFields.to]: invoiceDetails.finished_at, [DateFields.type]: DateType.DeliveredAt, status: OrderStatus.Delivered, client_id: invoiceDetails.client_id }
        },
        {
          description: "Subscription Call Center (Subtotal + Subscription Call Center)",
          quantity: 1, // Assuming subscription is a single item
          price: invoiceDetails.subscription,
          total: invoiceDetails.subscription
        },
        {
          description: "Prepayment (Subtotal + Prepayment)",
          price: invoiceDetails.prepayment,
          total: invoiceDetails.prepayment
        },
        {
          description: "Discount (Subtotal - Discount)",
          price: invoiceDetails.discount,
          total: invoiceDetails.discount
        },
        ...(invoiceDetails.shipped_free_agent_items?.map((item: IShippedFreeAgentItems) => ({
          description: item.description,
          quantity: item.count,
          price: item.price,
          total: item.total,
          filters: {
            [DateFields.from]: invoiceDetails.started_at,
            [DateFields.to]: invoiceDetails.finished_at,
            [DateFields.type]: DateType.ShippedAt,
            country_to: item.to.id,
            national_type: NationalType.International
          }
        })) || []),

        ...(invoiceDetails.shipped_items.map((item: IShippedItems) => ({
          description: item.description,
          quantity: item.count,
          price: item.price,
          total: item.total,
          filters: {
            [DateFields.from]: invoiceDetails.started_at,
            [DateFields.to]: invoiceDetails.finished_at,
            [DateFields.type]: DateType.ShippedAt,
            country_to: item.to.id,
            national_type: NationalType.International,
            weight_start: item.weight
          }
        })) || []),
      ];
    }
  },
  methods: {
    async loadInvoice() {
      try {
        this.invoice = await invoiceService.find(Number(this.id), [IncludeExcludeFields.invoice_details]);
      } catch (error) {
        emitError(error);
      } finally {
        this.loading = false;
      }
    },
    async downloadPDF() {
      if(this.invoice?.invoice_pdf) {
        await mediaService.download(this.invoice.invoice_pdf);

        return true;
      }

      await alertService.showError("No PDF link detected");
    },
    redirectToListOrders(filters = {}, redirectTo = 'orders') {
      const formattedFilters = Object.fromEntries(
        Object.entries(filters).map(([key, value]) => {
          if ((key.includes(DateFields.from) || key.includes(DateFields.to)) && value) {
            return [key, this.formatDateForUrl(value)];
          }
          return [key, value];
        })
      );

      const basePath = this.$router.resolve({ name: redirectTo }).href;
      const queryString = new URLSearchParams(formattedFilters).toString().replace(/%2B/g, '+');

      window.open(`${basePath}?${queryString}`, '_blank');
    },
    formatDateForUrl(date: any) {
      const dateValue = date instanceof Date ? date : new Date(date);
      const pad = num => String(num).padStart(2, '0');
      
      return `${dateValue.getFullYear()}-${pad(dateValue.getMonth() + 1)}-${pad(dateValue.getDate())}+${pad(dateValue.getHours())}:${pad(dateValue.getMinutes())}:${pad(dateValue.getSeconds())}`;
    },
    formatNumber(value?: string | number) {
      const result = Number(value);

      return isNaN(result) ? '--' : result.toFixed(2);
    }
  },
  async mounted() {
    await this.loadInvoice();
  }
});
</script>

<style scoped>
.invoice-table th,
.invoice-table td {
  @apply px-6 py-4 text-sm;
}

.invoice-table th {
  @apply font-medium text-gray-500 uppercase tracking-wider;
}

.invoice-table td {
  @apply text-gray-900;
}
</style>