<template>
    <content-block
        class="mt-0"
        :title="updateMainCardTitle()"
        :icon="MiTickets"
        :total="totalRecords"
        :breadcrumbs="[
                  { text: 'Requests'},
                  { text: 'Requests List'},
              ]"
    >
    <!-- <template #button>
      <router-link :to="{ name: 'support'}" >
        <ui-button
            class="bg-cyan-500 !font-bold text-white"
            :prefixIcon="BxSupport"
        >
          Support
        </ui-button>
      </router-link>
    </template> -->
      <template #data-content>
        <data-table-custom
          ref="dataTableCustom"
          :items="items"
          :filters="filters"
          :headers="headers"
          endpoint="source-requests"
          @dataReceived="handleItems"
          :page-sizes="pageSizes"
        >
          <template #item.actions="{ item }">
            <div class="flex gap-3">
              <router-link :to="{ name: 'sourcing.tickets.show', params: { id: item[SourceRequestFields.id] } }">
                <GlEye class="text-lg text-blue"></GlEye>
              </router-link>
              <!-- <router-link :to="{ name: 'sourcing.chat', query: { query: item[SourceRequestFields.ref] } }">
              <LaCommentsSolid class="text-lg text-green"></LaCommentsSolid>
              </router-link> -->
            </div>
          </template>
          <template #item._srequest_agent_name="{ item }">
            <p>{{item.agent?.data?.name}}</p>
          </template>
        </data-table-custom>
      </template>
    </content-block>
</template>

<script lang="ts">
import { ContentBlock } from '@cod-network/ui-theme-bo';
import { MiTickets, GlEye, LaCommentsSolid, LuCalendarPlus, BxSolidCalendarAlt, LuCalendarCheck2, LuCalendarX2, BxSupport } from '@kalimahapps/vue-icons';
import { DataTable, UiButton } from '@cod-network/ui-kit';
import { emitError, SourceRequestFields, descriptorService,  ISourceRequest, IPaginatorResponse, IColumn, IPageSizes,} from "@cod-network/ui-core";

export default {
  setup() {
    return {SourceRequestFields};
  },
  components: {
    ContentBlock,
    MiTickets,
    GlEye,
    LaCommentsSolid,
    LuCalendarPlus,
    BxSolidCalendarAlt,
    LuCalendarCheck2,
    LuCalendarX2,
    BxSupport,
    DataTableCustom: DataTable,
    UiButton
  },
  data() {
    return {
      MiTickets,
      GlEye,
      LaCommentsSolid,
      BxSupport,
      LuCalendarPlus,
      BxSolidCalendarAlt,
      LuCalendarCheck2,
      LuCalendarX2,
      items: [] as ISourceRequest[],
      headers: [] as IColumn[],
      filters: [] as IFilter[],
      pageSizes: {} as IPageSizes,
      selectedStatus: 'new',
      totalRecords: 0,
      hasInitialFetchTriggered: false,
    };
  },
  methods: {
    handleItems(response: IPaginatorResponse<ISourceRequest>) {
      this.items = response.data;
      this.totalRecords = response.meta?.pagination?.total || 0;
    },
    updateRequestStatus(status: string) {
      this.selectedStatus = status;

      if (this.$refs.dataTableCustom) {
        const filtersComponent = (this.$refs.dataTableCustom as any).$refs.filtersComponent;
        filtersComponent?.addExtraFilters([{
          key: "status",
          value: status,
          group: 'status'
        }]);

        filtersComponent.applyFilters();
      }
    },
    updateMainCardTitle() {
      switch (this.selectedStatus) {
        case 'processing':
          return 'Processing Requests'
        case 'closed':
          return 'Processed Requests'
        case 'cancel':
          return 'Cancelled Requests'
        default:
          return 'New Requests'
      }
    }
  },
  async created() {
    try {
      const { data } = await descriptorService.getListDescriptor("source-request");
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