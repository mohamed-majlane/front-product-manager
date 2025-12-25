<template>
    <content-block
        title="List Orders"
        :total="totalRecords"
        :icon="FaBoxesStacked"
        :breadcrumbs="[
              { text: 'Orders'},
              { text: 'Orders List'},
          ]">
          <template #button>
            <ActionMenu
              :buttons="[
                  {
                    type: 'export',
                    datatableRef: 'dataTableCustom'
                  }
                ]"
              buttonClass="text-white font-semibold rounded-md"
            />
          </template>
      <template #data-content>
        <data-table-custom
            ref="dataTableCustom"
            :items="items"
            :filters="filters"
            :headers="columns"
            endpoint="orders"
            @dataReceived="handleItems"
            :page-sizes="pageSizes"
        >
          <template #item._order_items="{ item }">
            <list-items-cell v-if="item.items" :items="item.items.data"></list-items-cell>
          </template>


          <template #item._order_lead_utms="{ item }">
            <Button v-if="item.utms?.length" class="w-full" @click="showUtmsModal(item)">
              <CoChart class="text-xl text-blue mx-auto">
              </CoChart>
            </Button>
            <p v-else class="font-bold">No Utm</p>
          </template>
          <template #item.actions="{ item }">
            <router-link :to="{ name: 'show-order', params: { id: item.id } }" class="text-lg text-primary">
              <GlEye class="text-lg text-primary"></GlEye>
            </router-link >
          </template>
          <template v-slot:custom-filter>
            <utm-filter-button :filters-component="$refs.dataTableCustom?.$refs.filtersComponent" />
          </template>
        </data-table-custom>
      </template>
    </content-block>
</template>

<script lang="ts">
import { ContentBlock } from '@cod-network/ui-theme-bo';
// @ts-ignore - icon library relies on bundler resolution
import { FaBoxesStacked, GlEye, BxSolidBarChartAlt2, CoChart } from '@kalimahapps/vue-icons';
import { UtmFilterButton, ActionMenu, Modal, DataTable } from '@cod-network/ui-kit';
import { descriptorService } from '@cod-network/ui-core';

import type {
  IFilter,
  IOrder,
  IPaginatorResponse,
  IColumn,
  IPageSizes
} from '@cod-network/ui-core';
import { OrderFields, SortFields, emitError } from '@cod-network/ui-core'
import ListItemsCell from './components/ListItemsCell.vue';

export default {
  components: {
    ContentBlock,
    FaBoxesStacked,
    GlEye,
    Modal,
    BxSolidBarChartAlt2,
    CoChart,
    UtmFilterButton,
    ActionMenu,
    DataTableCustom: DataTable,
    ListItemsCell
  },
  data() {
    return {
      FaBoxesStacked,
      GlEye,
      BxSolidBarChartAlt2,
      CoChart,
      items: [] as IOrder[],
      columns: [] as IColumn[],
      utmsModalProps:{},
      filters: [] as IFilter[],
      totalRecords: 0,
      pageSizes:  {} as IPageSizes,
      SortFields,
      OrderFields,
      isUtmsModalOpen: false,
    };
  },
  methods: {
    handleItems(response: IPaginatorResponse<IOrder>) {
      this.items = response.data;
      this.totalRecords = response.meta?.pagination?.total || 0;
    },
    showUtmsModal(order: IOrder) {
      this.isUtmsModalOpen = true;

      this.utmsModalProps = {
        utms: order.utms
      };
    },
  },
  async created() {
    try {
      const { data } = await descriptorService.getListDescriptor("order");
      const { columns, filters, page_sizes } = data;

      this.columns = columns;
      this.columns.push({ title: "Actions", value: "actions", listable: { enabled: true, index: 999 }});
      this.filters = filters;
      this.pageSizes = page_sizes;
    } catch (error) {
      emitError(error);
    }
  }
}
</script>

<style scoped>
.badge-gradient-warning {
  background: linear-gradient(-135deg, #d29c1c 0%, #e8bc52 100%);
}

.utm-button {
  height: 58px !important;
}
</style>