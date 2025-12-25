<template>
  <content-block
      title="MP Items List"
      :total="totalRecords"
      :icon="CgShoppingCart"
      :breadcrumbs="[
          { text: 'MP Items'},
          { text: 'MP Items List'},
        ]"
  >
        <template #button>
          <div class="flex gap-2">
            <ActionMenu
              :buttons="[
                {
                  type: 'export',
                  datatableRef: 'dataTableCustom'
                }
              ]"
              buttonClass="text-white font-semibold rounded-md"
            />
          </div>
        </template>
        <template #data-content>
          <data-table-custom ref="dataTableCustom" :items="items" :filters="filters" :headers="headers" endpoint="drop-products" @dataReceived="handleItems" :page-sizes="pageSizes">
            <template #item.up_sell_and_backup_prices="{ item }">
              <list-items-cell v-if="item.up_sell_and_backup_prices" :items="item.up_sell_and_backup_prices"></list-items-cell>
            </template>
            <template #item.actions="{ item }">
              <div class="flex justify-evenly items-center text-xl">
                <el-tooltip placement="top">
                  <template #content>
                    <div class="whitespace-normal">
                      Show product
                    </div>
                  </template>
                  <router-link :to="{ name: 'show-product', params: { id: item.id } }" class="text-lg">
                    <ui-button variant="ghost" size="icon" shape="round" class="[&_svg]:size-5" >
                      <GlEye class="text-primary"></GlEye>
                    </ui-button>
                  </router-link>
                </el-tooltip>
              </div>
            </template>
          </data-table-custom>
        </template>
  </content-block>
</template>

<script lang="ts">
import { ContentBlock } from '@cod-network/ui-theme-bo';
// @ts-ignore - icon library relies on bundler resolution
import { GlEye, BxAddToQueue, CgShoppingCart, BxEdit } from '@kalimahapps/vue-icons';
import { IFilter, IPaginatorResponse, IColumn, IPageSizes, descriptorService } from '@cod-network/ui-core';
import { Modal, emitError, ActionMenu, DataTable, UiButton } from '@cod-network/ui-kit';
import ListItemsCell from './components/ListItemsCell.vue';

export default {
  name: 'ListProductsView',
  components: {
    ContentBlock,
    CgShoppingCart,
    GlEye,
    BxAddToQueue,
    ListItemsCell,
    BxEdit,
    Modal,
    ActionMenu,
    DataTableCustom: DataTable,
    UiButton
  },
  setup() {
    return {
      GlEye,
      BxAddToQueue,
      CgShoppingCart,
      BxEdit,
    };
  },
  data() {
    return {
      items: [] as any[],
      headers: [] as IColumn[],
      filters: [] as IFilter[],
      pageSizes: {} as IPageSizes,
      totalRecords: 0,
    };
  },
  methods: {
    handleItems(response: IPaginatorResponse) {
      this.items = response.data;
      this.totalRecords = response.meta?.pagination?.total || 0;
    }
  },
  async created() {
    try {
      const { data } = await descriptorService.getListDescriptor("virtual-product");
      const { columns, filters, page_sizes } = data;

      this.headers = columns;
      this.headers.push({ title: "Actions", value: "actions", listable: { enabled: true, index: 999 }});
      this.filters = filters;
      this.pageSizes = page_sizes;
    } catch (error) {
      emitError(error);
    }
  },
}
</script>
