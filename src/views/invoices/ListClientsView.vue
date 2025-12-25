<template>
  <content-block
      title="List Clients"
      :total="totalRecords"
      :icon="FaUsers"
      :breadcrumbs="[
                    { text: 'Invoices'},
                    { text: 'Clients List'},
                ]"
  >
        <template #data-content>
          <data-table-custom
              :items="items"
              :filters="filters"
              :headers="headers"
              endpoint="sellers?include=manager"
              @dataReceived="handleItems"
              :page-sizes="pageSizes"
              :searchBarEnabled="false"
          >
            <template #item.name="{ item }">
              {{ item.name }}
            </template>
            
            <template #item.store_name="{ item }">
              {{ item.store_name || '-' }}
            </template>
            
            <template #item.email="{ item }">
              {{ item.email }}
            </template>
            
            <template #item.manager="{ item }">
              {{ item.manager?.data?.name || '-' }}
            </template>
            
            <template #item.unpaid_client_invoices="{ item }">
              {{ item.unpaid_client_invoices }}
            </template>
            
            <template #item.paid_client_invoices="{ item }">
              {{ item.paid_client_invoices }}
            </template>
          </data-table-custom>
        </template>
  </content-block>
</template>

<script lang="ts">
import { ContentBlock } from '@cod-network/ui-theme-bo';
// @ts-ignore
import { FaUsers } from '@kalimahapps/vue-icons';
import { IFilter, IPaginatorResponse, IColumn, IPageSizes } from '@cod-network/ui-core'
import { DataTable } from "@cod-network/ui-kit";

interface IManager {
  id: number;
  email: string;
  name: string;
  calling_code: string;
  phone: string;
}

interface IClient {
  id: number;
  email: string;
  name: string;
  calling_code: string | null;
  phone: string | null;
  has_2fa_enabled: boolean;
  type_verification: number;
  has_verified_email: boolean;
  store_name: string | null;
  unpaid_client_invoices: number;
  paid_client_invoices: number;
  manager: {
    data: IManager | null;
  };
}

export default {
  components: {
    ContentBlock,
    FaUsers,
    DataTableCustom: DataTable
  },
  data() {
    return {
      FaUsers,
      items: [] as IClient[],
      headers: [
        { title: "Client Full Name", value: "name" },
        { title: "Store Name", value: "store_name" },
        { title: "Client Email", value: "email" },
        { title: "Manager Name", value: "manager" },
        { title: "Total UnPaid", value: "unpaid_client_invoices" },
        { title: "Total Paid", value: "paid_client_invoices" }
      ] as IColumn[],
      filters: [] as IFilter[],
      pageSizes: {
        default_value: 10,
        values: [10, 25, 50, 100]
      } as IPageSizes,
      totalRecords: 0,
    };
  },
  methods: {
    handleItems(response: IPaginatorResponse<IClient>) {
      this.items = response.data;
      this.totalRecords = response.meta?.pagination?.total || 0;
    },
  }
}
</script>