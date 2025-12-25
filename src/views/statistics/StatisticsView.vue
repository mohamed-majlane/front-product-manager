<template>
  <content-block
      title="Statistics"
      :total="handleTotalRecords()"
      :icon="BsGraphUp"
      :breadcrumbs="[
                { text: 'Statistics'},
                { text: 'Statistics List'},
            ]">
        <template #data-content>
          <el-tabs v-model="activeTab" class="rounded-lg custom-tabs">
            <el-tab-pane :name="StatisticsTabsFields.products_tab_name">
              <template #label>
                <HiSolidArchiveBox class="mr-2 text-lg"></HiSolidArchiveBox>List Products
              </template>
              <div>
                <data-table-custom :pageSizes="pageSizes" :items="productsItems" :filters="productsFilters" :headers="productHeaders" endpoint="statistics/product-sales" @dataReceived="handleProductItems" :searchBarEnabled="false" :buildUrlQuery="buildUrlQuery">
                </data-table-custom>
              </div>
            </el-tab-pane>
            <el-tab-pane :name="StatisticsTabsFields.cod_drop_tab_name">
              <template #label>
                <BxStoreAlt class="mr-2 text-lg"></BxStoreAlt>List COD Drop
              </template>
              <div>
                <data-table-custom :pageSizes="pageSizes" :items="codDropItems" :filters="dropProductsFilters" :headers="codDropHeaders" endpoint="statistics/drop-product-sales" @dataReceived="handleCodDropItems" :searchBarEnabled="false" :buildUrlQuery="buildUrlQuery">
                </data-table-custom>
              </div>
            </el-tab-pane>
          </el-tabs>
        </template>
  </content-block>
</template>

<script lang="ts">
import { ContentBlock } from '@cod-network/ui-theme-bo';
import { BsGraphUp, HiSolidArchiveBox, BxStoreAlt } from '@kalimahapps/vue-icons';
import { IPageSizes, IFilter, IPaginatorResponse, IStatistics, IColumn, filterService, DateFields, DateType, LeadFields, OrderFields, LeadStatus, OrderStatus, StatisticsFields, StatisticsTabsFields } from '@cod-network/ui-core';
import { endOfDay } from 'date-fns';
import {DataTable, emitError} from '@cod-network/ui-kit';

export default {
  components: {
    ContentBlock,
    BsGraphUp,
    HiSolidArchiveBox,
    BxStoreAlt,
    DataTableCustom: DataTable
  },
  data() {
    return {
      BsGraphUp,
      HiSolidArchiveBox,
      BxStoreAlt,
      productsItems: [] as IStatistics[],
      codDropItems: [] as IStatistics[],
      activeTab: StatisticsTabsFields.products_tab_name,
      productHeaders: [
        { title: "Products", value: StatisticsFields.product_name },
        { title: "Leads", value: StatisticsFields.total_lead_count, type: 'link' },
        { title: "Leads Confirmed", value: StatisticsFields.confirmed_leads_count, type: 'link' },
        { title: "Leads Delivered", value: StatisticsFields.delivered_leads_count, type: 'link' },
        { title: "% Leads Confirmed Rate %", value: StatisticsFields.confirmed_lead_rate },
        { title: "% Leads Delivered Rate %", value: StatisticsFields.delivered_lead_rate },
        { title: "Orders Shipped", value: StatisticsFields.shipped_orders_count, type: 'link' },
        { title: "Orders Delivered", value: StatisticsFields.delivered_orders_count, type: 'link' },
        { title: "% Orders Delivered Rate %", value: StatisticsFields.delivered_order_rate },
      ],
      codDropHeaders: [
        { title: "COD Drop", value: StatisticsFields.product_name },
        { title: "Leads", value: StatisticsFields.total_lead_count, type: 'link' },
        { title: "Leads Confirmed", value: StatisticsFields.confirmed_leads_count, type: 'link' },
        { title: "Leads Delivered", value: StatisticsFields.delivered_leads_count, type: 'link' },
        { title: "% Leads Confirmed Rate %", value: StatisticsFields.confirmed_lead_rate },
        { title: "% Leads Delivered Rate %", value: StatisticsFields.delivered_lead_rate },
        { title: "Orders Shipped", value: StatisticsFields.shipped_orders_count, type: 'link' },
        { title: "Orders Delivered", value: StatisticsFields.delivered_orders_count, type: 'link' },
        { title: "% Orders Delivered Rate %", value: StatisticsFields.delivered_order_rate },
      ],
      productsFilters: [] as IFilter[],
      dropProductsFilters: [] as IFilter[],
      productsTotalRecords: 0,
      dropProductsTotalRecords: 0,
      StatisticsTabsFields,
      pageSizes: {
        default_value: 25,
        values: [10, 25, 50, 100]
      } as IPageSizes,
    };
  },
  methods: {
    async addProductFilters() {
      const products = filterService.getProducts();

      this.productsFilters = [
        products
      ]
    },
    async addDropProductFilters() {
      const items = filterService.getItems();

      this.dropProductsFilters = [
        items
      ]
    },
    handleProductItems(response: IPaginatorResponse<IStatistics>) {
      this.productsItems = response.data.map((statistic: IStatistics) => ({
        [StatisticsFields.id]: statistic.id,
        [StatisticsFields.product_name]: statistic.name,
        [StatisticsFields.total_lead_count]: statistic.total_lead_count,
        [StatisticsFields.confirmed_leads_count]: statistic.confirmed_leads_count,
        [StatisticsFields.delivered_leads_count]: statistic.delivered_leads_count,
        [StatisticsFields.confirmed_lead_rate]: statistic.confirmed_lead_rate,
        [StatisticsFields.delivered_lead_rate]: statistic.delivered_lead_rate,
        [StatisticsFields.shipped_orders_count]: statistic.shipped_orders_count,
        [StatisticsFields.delivered_orders_count]: statistic.delivered_orders_count,
        [StatisticsFields.delivered_order_rate]: statistic.delivered_order_rate,
      }));

      if (response.meta?.pagination?.total) {
        this.productsTotalRecords = response.meta.pagination.total || 0;
      }
    },
    handleCodDropItems(response: IPaginatorResponse<IStatistics>) {
      this.codDropItems = response.data.map((statistic: IStatistics) => ({
        [StatisticsFields.id]: statistic.id,
        [StatisticsFields.product_name]: statistic.name,
        [StatisticsFields.total_lead_count]: statistic.total_lead_count,
        [StatisticsFields.confirmed_leads_count]: statistic.confirmed_leads_count,
        [StatisticsFields.delivered_leads_count]: statistic.delivered_leads_count,
        [StatisticsFields.confirmed_lead_rate]: statistic.confirmed_lead_rate,
        [StatisticsFields.delivered_lead_rate]: statistic.delivered_lead_rate,
        [StatisticsFields.shipped_orders_count]: statistic.shipped_orders_count,
        [StatisticsFields.delivered_orders_count]: statistic.delivered_orders_count,
        [StatisticsFields.delivered_order_rate]: statistic.delivered_order_rate,
      }));

      if (response.meta?.pagination?.total) {
        this.dropProductsTotalRecords = response.meta.pagination.total || 0;
      }
    },
    handleTotalRecords() {
      if (this.activeTab === StatisticsTabsFields.products_tab_name) {
        return this.productsTotalRecords;
      }

      if (this.activeTab === StatisticsTabsFields.cod_drop_tab_name) {
        return this.dropProductsTotalRecords;
      }
    },
    buildUrlQuery(row: any, header: IColumn): string|null {
      if(! (header.value in StatisticsFields && header.value in row && header.type === "link")) {
        return null;
      }

      let urlConfig = {
        name: '',
        query: {
          [DateFields.from]: new Date(0).toISOString() as string,
          [DateFields.to]: endOfDay(new Date()).toISOString() as string,
        } as any
      };

      if(row.hasOwnProperty(StatisticsFields.id)) {
        urlConfig.query[LeadFields.product_id] = row[StatisticsFields.id] ?? null;
      }

      if(row.hasOwnProperty(StatisticsFields.product_id)) {
        urlConfig.query[LeadFields.product_id] = row[StatisticsFields.product_id] ?? null;
        urlConfig.query[LeadFields.virtual_product_id] = row[StatisticsFields.id] ?? null;
      }

      if(this.$route.query[DateFields.from] && this.$route.query[DateFields.to]) {
        urlConfig.query[DateFields.from]= this.$route.query[DateFields.from];
        urlConfig.query[DateFields.to] = this.$route.query[DateFields.to];
      }

      switch (header.value) {
        case StatisticsFields.total_lead_count:
          urlConfig.name = 'leads';
          break;
        case StatisticsFields.confirmed_leads_count:
          urlConfig.name = 'leads';
          urlConfig.query[LeadFields.status] = LeadStatus.Confirmed;
          break;
        case StatisticsFields.delivered_leads_count:
          urlConfig.name = 'orders';
          urlConfig.query[OrderFields.status] = OrderStatus.Delivered;
          urlConfig.query[OrderFields.has_confirmed_lead] = 1;
          break;
        case StatisticsFields.shipped_orders_count:
          urlConfig.name = 'orders';
          urlConfig.query[DateFields.type] = DateType.ShippedAt;
          break;
        case StatisticsFields.delivered_orders_count:
          urlConfig.name = 'orders';
          urlConfig.query[OrderFields.status] = OrderStatus.Delivered;
          urlConfig.query[DateFields.type] = DateType.ShippedAt;
          break;
      }

      return this.$router.resolve(urlConfig).href
    }
  },
  async created() {
    try {
      await Promise.all([
        this.addProductFilters(),
        this.addDropProductFilters()
      ]);
    } catch (error) {
      emitError(error);
    }
  }
}
</script>
<style>
.el-tabs__item.is-top{padding: 30px!important;}

.custom-tabs .el-tabs__item {
  color: grey !important;
  font-weight: bold;
}

.custom-tabs .el-tabs__item.is-active {
  color: var(--el-color-primary) !important;
}
</style>
