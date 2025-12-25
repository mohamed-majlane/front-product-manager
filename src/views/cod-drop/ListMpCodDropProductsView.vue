<template>
  <content-block
      title="COD Drop"
      :total="totalRecords"
      :icon="HeFilledMarketStall"
      :breadcrumbs="[{ text: 'Cod Drop'}]"
  >
        <template #button>
          <div class="flex gap-2">
            <ui-button 
              @click="viewMode = 'grid'" 
              :variant="viewMode === 'list' ? 'default' : 'outline'"
              size="icon"
              class="[&_svg]:size-5"
            >
              <AkGrid />
            </ui-button>
            <ui-button 
              @click="viewMode = 'list'" 
              :variant="viewMode === 'grid' ? 'default' : 'outline'"
              size="icon"
              class="[&_svg]:size-5"
            >
              <BsListUl />
            </ui-button>
          </div>
        </template>
        <template #data-content>
          <!-- Grid View -->
          <list-card-grid
              v-if="viewMode === 'grid'"
              ref="listCardGridComponent"
              :items="products"
              :endpoint="`marketplace-products`"
              :includes="[IncludeExcludeFields.related_products, IncludeExcludeFields.categories, IncludeExcludeFields.stocks_project]"
              :showFilters="true"
              :filters="filters"
              :searchOptions="searchOptions"
              :page-sizes="pageSizes"
              :datesFilterEnabled="false"
              :activeFilters="activeFilters"
              @filters-updated="onFiltersUpdated"
          >
            <template #item="{ item }">
              <product-card
                  :productData="item"
                  :key="item.id"
                  :product-route="{ name: 'show-marketplace-product', params: { id: item.id } }"
              ></product-card>
            </template>
          </list-card-grid>

          <!-- List View -->
          <data-table-custom 
              v-else
              ref="dataTableCustom" 
              :items="items" 
              :filters="filters" 
              :headers="headers" 
              endpoint="marketplace-products" 
              @dataReceived="handleItems" 
              :page-sizes="dataTablePageSizes"
              :datesFilterEnabled="false"
          >
            <template #item.actions="{ item }">
              <div class="flex justify-evenly items-center text-xl">
                <el-tooltip placement="top">
                  <template #content>
                    <div class="whitespace-normal">
                      Show product
                    </div>
                  </template>
                  <router-link :to="{ name: 'show-marketplace-product', params: { id: item.id } }" class="text-lg">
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
import { defineComponent } from 'vue';
import { ContentBlock, ProductCard } from '@cod-network/ui-theme-bo';
import { ListCardGrid, emitError, DataTable, UiButton } from '@cod-network/ui-kit';
import { HeFilledMarketStall, GlEye, AkGrid, BsListUl } from '@kalimahapps/vue-icons';
import { IFilter, IProduct, ISearchOptions, IPageSizes, IColumn, IPaginatorResponse, MarketPlaceProductFields, IncludeExcludeFields, SortFields, FilterKeysFields, filterService, descriptorService } from '@cod-network/ui-core';

export default defineComponent({
  name: 'CodDropView',
  setup() {
    return {IncludeExcludeFields, MarketPlaceProductFields};
  },
  components: {
    ContentBlock,
    HeFilledMarketStall,
    ProductCard,
    ListCardGrid,
    DataTableCustom: DataTable,
    UiButton,
    GlEye,
    AkGrid,
    BsListUl
  },
  data() {
    return {
      HeFilledMarketStall,
      currentPage: 1,
      viewMode: 'grid' as 'grid' | 'list',
      products: [] as IProduct[],
      items: [] as any[],
      headers: [] as IColumn[],
      filters: [] as IFilter[],
      totalRecords: 0,
      activeFilters: {} as Record<string, any>,
      pageSizes: {
        default_value: 20,
        values: [20, 50, 100]
      } as IPageSizes,
      dataTablePageSizes: {} as IPageSizes,
      searchOptions: {
        fields: [MarketPlaceProductFields.sku, MarketPlaceProductFields.name],
      } as ISearchOptions,
      sortBy: null,
    };
  },
  methods: {
    onFiltersUpdated(params: Record<string, any>) {
      // let sortBy = null;

      // if (sortBy) {
      //   (this.$refs.listCardGridComponent as any)?.setSortBy(sortBy);
      // }
    },
    handleItems(response: IPaginatorResponse) {
      this.items = response.data;
      this.totalRecords = response.meta?.pagination?.total || 0;
    },
    async loadTableDescriptor() {
      try {
        const { data } = await descriptorService.getListDescriptor("marketplace-product");
        const { columns, filters, page_sizes } = data;

        this.headers = columns;
        this.filters = filters;
        this.headers.push({ title: "Actions", value: "actions",  listable: { enabled: true, index: 999 }});
        this.dataTablePageSizes = page_sizes;
      } catch (error) {
        emitError(error);
      }
    }
  },
  async created() {
    try {
      await this.loadTableDescriptor();
    } catch (error) {
      emitError(error);
    }
  }
});
</script>