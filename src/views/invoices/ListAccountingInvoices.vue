<template>
  <content-block
      title="List Accounting Invoices"
      :total="totalRecords"
      :icon="FaFileInvoiceDollar"
      :breadcrumbs="[
                    { text: 'Accounting Invoices'},
                    { text: 'Accounting Invoices List'},
                ]"
  >
        <template #data-content>
          <data-table-custom
              :items="items"
              :filters="filters"
              :headers="headers"
              endpoint="invoice-accountings"
              @dataReceived="handleItems"
              :page-sizes="pageSizes"
              :searchBarEnabled="false"
          >
            <template #item.actions="{ item }">
              <router-link :to="{ name: 'show-invoice', params: { id: item.id }}" class="text-lg text-primary">
                <GlEye></GlEye>
              </router-link>
            </template>
          </data-table-custom>
        </template>
  </content-block>
</template>

<script lang="ts">
import { ContentBlock } from '@cod-network/ui-theme-bo';
import { FaFileInvoiceDollar, GlEye } from '@kalimahapps/vue-icons';
import { descriptorService, IFilter, IInvoice, IPaginatorResponse, IColumn, IPageSizes,InvoiceFields, SortFields } from '@cod-network/ui-core'
import {DataTable, emitError} from "@cod-network/ui-kit";

export default {
  components: {
    ContentBlock,
    FaFileInvoiceDollar,
    GlEye,
    DataTableCustom: DataTable
  },
  data() {
    return {
      FaFileInvoiceDollar,
      GlEye,
      items: [] as IInvoice[],
      headers: [] as IColumn[],
      filters: [] as IFilter[],
      pageSizes: {} as IPageSizes,
      totalRecords: 0,
      InvoiceFields,
      SortFields,
    };
  },
  methods: {
    handleItems(response: IPaginatorResponse<IInvoice>) {
      this.items = response.data;
      this.totalRecords = response.meta?.pagination?.total || 0;
    },
  },
  async created() {
      try {
        const { data } = await descriptorService.getListDescriptor("invoice-accounting");
        const { columns, filters, page_sizes } = data;

        this.headers = columns;
        this.headers.push({ title: "Actions", value: "actions",  listable: { enabled: true, index: 999 }});
        this.filters = filters;
        this.pageSizes = page_sizes;
      } catch (error) {
        emitError(error);
      }
  }
}
</script>