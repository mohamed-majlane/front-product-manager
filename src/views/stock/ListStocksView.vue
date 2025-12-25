<template>
    <content-block
        title="Stocks List"
        :total="totalRecords"
        :icon="MdRoundWarehouse"
        :breadcrumbs="[
            { text: 'Stocks'},
          ]"
    >
        <template #button>
          <ActionMenu
            :buttons="[
                {
                  type: 'export',
                  datatableRef: 'dataTableCustom'
                }
              ]"
            buttonClass="bg-blue-900 text-white font-semibold rounded-md"
          />
        </template>
          <template #data-content>
            <data-table-custom ref="dataTableCustom" :items="items" :filters="filters" :headers="headers" endpoint="stocks" @dataReceived="handleItems" :page-sizes="pageSizes" :searchBarEnabled="false">
              <template #item._stock_project_name="{ item }">
                <p>{{item.project?.data.name}}</p>
              </template>
              <template #item._stock_product_name="{ item }">
                <p>{{item.product?.data.name}}</p>
              </template>
              <template #item._stock_product_sku="{ item }">
                <p>{{item.product?.data.sku}}</p>
              </template>
              <!-- <template #item.actions="{ item }">
                <div class="flex justify-between text-orange-400 text-xl">
                  <router-link :to="{ name: 'stock.histories', params: { id: item.id } }">
                    <el-tooltip placement="top">
                      <template #content>
                        <div class="whitespace-normal">
                          History
                        </div>
                      </template>
                      <AkHistory></AkHistory>
                    </el-tooltip>
                  </router-link>
                  <router-link v-if="item.can_request_push" :to="{ name: 'stock.marketplace-push', params: { id: item.id } }">
                    <el-tooltip placement="top">
                      <template #content>
                        <div class="whitespace-normal">
                          Push to marketplace
                        </div>
                      </template>
                      <AkCircleTriangleUp></AkCircleTriangleUp>
                    </el-tooltip>
                  </router-link>
                  <router-link v-if="item.pushed_marketplace_product?.data?.id" :to="{ name: 'show-marketplace-product', params: { id: item.pushed_marketplace_product?.data?.id } }">
                    <el-tooltip placement="top">
                      <template #content>
                        <div class="whitespace-normal">
                          Show product in the marketplace
                        </div>
                      </template>
                      <AkEyeOpen></AkEyeOpen>
                    </el-tooltip>
                  </router-link>
                </div>
              </template> -->
              <template #item.marketplace_status="{ item }">
                <template v-if="item.can_request_push">
                  <el-tooltip
                    effect="dark"
                    content="You can push this stock to the marketplace by pressing the push to marketplace button"
                    placement="top"
                  >
                    <span class="p-0 w-auto mb-0 cursor-default">
                      <span style="color: #fa9e2f">
                        Can push
                      </span>
                    </span>
                  </el-tooltip>
                </template>
                <template v-else>
                  <el-tooltip
                    effect="dark"
                    :content="item.push_request_accepted
                      ? 'This stock was already pushed to the marketplace'
                      : 'Stock push request was created and is pending response'"
                    placement="top"
                  >
                      <span class="p-0 w-auto mb-0 cursor-default">
                      <span
                          :style="{
                          color: item.push_request_accepted ? '#13c56b' : '#FBC154',
                        }"
                      >
                        {{ item.push_request_accepted ? 'Pushed to MP' : 'Pending...' }}
                      </span>
                    </span>
                    </el-tooltip>
                  </template>
              </template>

            </data-table-custom>
          </template>
    </content-block>
</template>
  
  <script lang="ts">
  import { ContentBlock } from '@cod-network/ui-theme-bo';
  import { MdRoundWarehouse, AkHistory, AkCircleTriangleUp, AkEyeOpen } from '@kalimahapps/vue-icons';
  import { descriptorService, IFilter, IStock, IPaginatorResponse, IColumn, IPageSizes } from '@cod-network/ui-core';
  import { emitError, ActionMenu, DataTable } from '@cod-network/ui-kit';
  
  export default {
    name: 'MyStocksView',
    components: {
      ContentBlock,
      MdRoundWarehouse,
      AkHistory,
      AkCircleTriangleUp,
      AkEyeOpen,
      ActionMenu,
      DataTableCustom: DataTable
    },
    data() {
      return {
        MdRoundWarehouse,
        AkHistory,
        AkCircleTriangleUp,
        AkEyeOpen,
        items: [] as IStock[],
        headers: [] as IColumn[],
        filters: [] as IFilter[],
        pageSizes: {} as IPageSizes,
        totalRecords: 0
      };
    },
    methods: {
      handleItems(response: IPaginatorResponse<IStock>) {
        this.items = response.data;
        this.totalRecords = response.meta?.pagination?.total || 0;
      }
    },
    async created() {
      try {
        const { data } = await descriptorService.getListDescriptor("stock");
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