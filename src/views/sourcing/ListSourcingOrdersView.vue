<template>
  <content-block
    title="Sourcing orders list"
    :total="totalRecords"
    :icon="FlBoxCheckmark"
    :breadcrumbs="[{ text: 'Sourcing' }, { text: 'Orders List' }]"
  >
    <template #data-content>
      <data-table-custom
        :items="items"
        :filters="filters"
        :headers="headers"
        endpoint="order-requests"
        @dataReceived="handleItems"
        :page-sizes="pageSizes"
      >
        <template #item.image="{ item }">
          <div v-if="item.image" class="p-2">
            <img
              class="w-24 h-24 rounded-lg"
              :src="item.image"
              alt=""
              @error="item.image = null"
            />
          </div>
          <div v-else class="font-bold text-center p-2">
            <img
              :src="asset('images/no-image.png')"
              alt="no image"
              class="w-24 h-24 rounded-lg"
            />
          </div>
        </template>

        <!-- <template #item.source_request_reference="{ item }">
          <router-link
            v-if="item?.source_request_reference?.id"
            :to="showSourceRequest(item?.source_request_reference?.id)"
          >
            {{ item.source_request_reference.reference }}
          </router-link>
          <span v-else></span>
        </template> -->

        <template #item.actions="{ item }">
          <router-link
            :to="{
              name: 'sourcing.order-request.show',
              params: { id: item.id },
            }"
          >
            <el-tooltip effect="dark" content="Show" placement="top">
              <GlEye class="text-lg text-primary"></GlEye>
            </el-tooltip>
          </router-link>
        </template>
        <template #item._orequest_agent_name="{ item }">
          {{ item.source_agent?.data?.name }}
        </template>
        <template #item._orequest_src="{ item }">
          {{ item.source_request?.data?.source_country }}
        </template>
        <template #item._orequest_src_ref="{ item }">
          {{ item.source_request?.data?.reference }}
        </template>
      </data-table-custom>
    </template>
  </content-block>
</template>

<script lang="ts">
  import { ContentBlock, asset } from '@cod-network/ui-theme-bo';
  // @ts-ignore - icon library relies on bundler resolution
  import { FlBoxCheckmark, GlEye } from '@kalimahapps/vue-icons';
  import { descriptorService, OrderRequestFields, SortFields, emitError, IFilter, IOrderRequest, IPaginatorResponse, IColumn, IPageSizes } from '@cod-network/ui-core';
  import { DataTable } from '@cod-network/ui-kit';

  export default {
    components: {
      ContentBlock,
      FlBoxCheckmark,
      GlEye,
      DataTableCustom: DataTable,
    },
  data() {
    return {
      FlBoxCheckmark,
      GlEye,
      headers: [] as IColumn[],
      items: [] as IOrderRequest[],
      filters: [] as IFilter[],
      pageSizes: {} as IPageSizes,
      totalRecords: 0,
      SortFields,
      OrderRequestFields,
    };
  },
  methods: {
    handleItems(response: IPaginatorResponse<IOrderRequest>) {
      this.items = response.data;
      this.totalRecords = response.meta?.pagination?.total || 0;
    },
    showSourceRequest: (id: Number) => ({ name: 'sourcing.show-request', params: { id } }),
    asset
  },
  async created() {
      try {
        const { data } = await descriptorService.getListDescriptor("order-request");
        const { columns, filters, page_sizes } = data;

        this.headers = columns;
        this.headers.push({ title: "Actions", value: "actions", listable: { enabled: true, index: 999 }});
        this.filters = filters;
        this.pageSizes = page_sizes;
      } catch (error) {
        emitError(error);
      }
  }
};
</script>
