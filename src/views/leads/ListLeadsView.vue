<template>
  <content-block
      title="List leads"
      :total="totalRecords"
      :icon="FlFilledPeopleTeam"
      :breadcrumbs="[
            { text: 'Leads'},
            { text: 'Leads List'},
        ]">
    <validation-errors :errors="validationErrors"/>
    <template #button>
      <ActionMenu
          :buttons="[
              {
                type: 'export',
                datatableRef: 'dataTableCustom'
              },
              // {
              //   type: 'route',
              //   label: 'Google sheet',
              //   to: { name: 'account', query: {tab: 'google-sheet'} },
              //   icon: 'AkLinkChain',
              //   class: 'bg-blue text-white px-4 py-2'
              // },
              {
                type: 'button',
                label: 'Import',
                to: { name: 'dashboard.confirmed' },
                icon: 'BxImport',
                variant: 'secondary',
                class: 'font-bold',
                onClick: () => isImportModalOpen = true
              },
            ]"
            buttonClass="font-semibold rounded-md"
        />

      </template>
    <template #data-content>
      <data-table-custom ref="dataTableCustom" :items="items" :filters="filters" :headers="headers"
        endpoint="leads"
        @dataReceived="handleItems" :page-sizes="pageSizes"
      >
        <template #item._lead_product_sku="{ item }">
          <list-items-cell v-if="item.items?.data.length > 0 || item.drop_items?.data.length > 0" :items="item.items?.data" :drop-items="item.drop_items?.data"></list-items-cell>
        </template>
        <template #item.original_payload="{ item }">
          <Button @click="showInputsModal(item)">
            <ClUserCardId class="text-2xl text-red">
            </ClUserCardId>
          </Button>
        </template>
        <template #item._lead_utms="{ item }">
          <Button v-if="item.utms && item.utms.length" class="w-full" @click="showUtmsModal(item)">
            <CoChart class="text-xl text-blue mx-auto">
            </CoChart>
          </Button>
          <p v-else class="font-bold">No Utm</p>
        </template>
        <template #item._lead_history="{ item }">
          <Button @click="showCommentsModal(item)">
            <LaCommentsSolid class="text-2xl text-primary">
            </LaCommentsSolid>
          </Button>
        </template>
        <template #item.actions="{ item }">
          <router-link :to="{ name: 'show-lead', params: { id: item.id } }" class="text-lg text-primary">
            <GlEye></GlEye>
          </router-link>
        </template>

        <template v-slot:custom-filter>
          <utm-filter-button :filters-component="$refs.dataTableCustom?.$refs.filtersComponent" />
        </template>
      </data-table-custom>
    </template>
  </content-block>
  <modal :component="ImportLeadsComponent" v-model="isImportModalOpen" :component-props="importLeadsModalProps" @import-success="refreshDatatable"
         modal-title="Import leads"></modal>
  <modal :component="InputsComponent" v-model="isInputsModalOpen" :component-props="inputsModalProps"
         modal-title="INPUTS"></modal>
  <modal :component="CommentsComponent" v-model="isCommentsModalOpen" :component-props="commentsModalProps"
         modal-title="COMMENTS"></modal>
  <modal :component="UtmsModalComponent" v-model="isUtmsModalOpen" :component-props="utmsModalProps"
         modal-title="UTMs"></modal>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { ContentBlock } from '@cod-network/ui-theme-bo';
import Inputs from './components/Inputs.vue';
import Comments from './components/Comments.vue';
import UtmsModal from './components/UtmsModal.vue';
import { FlFilledPeopleTeam, ClUserCardId, LaCommentsSolid, GlEye, BxSolidBarChartAlt2, BxImport, BxFile, CoChart, AkThreeLineHorizontal } from '@kalimahapps/vue-icons';
import { descriptorService, IFilter, IUtmFilter, ILead, IPaginatorResponse, IColumn, IPageSizes, LeadFields, SortFields } from '@cod-network/ui-core';
import { Modal, UtmFilterButton, ValidationErrors, emitError, ActionMenu, DataTable } from '@cod-network/ui-kit';
import ImportLeads from './components/ImportLeads.vue';
import ListItemsCell from './components/ListItemsCell.vue';

export default defineComponent({
  components: {
    ContentBlock,
    Inputs,
    Comments,
    ImportLeads,
    FlFilledPeopleTeam,
    ClUserCardId,
    LaCommentsSolid,
    GlEye,
    Modal,
    ValidationErrors,
    BxSolidBarChartAlt2,
    BxImport,
    BxFile,
    CoChart,
    UtmFilterButton,
    AkThreeLineHorizontal,
    ActionMenu,
    ListItemsCell,
    DataTableCustom: DataTable
  },
  data() {
    return {
      FlFilledPeopleTeam,
      ClUserCardId,
      LaCommentsSolid,
      GlEye,
      BxSolidBarChartAlt2,
      BxImport,
      BxFile,
      CoChart,
      items: [] as ILead[],
      isInputsModalOpen: false,
      inputsModalProps: {},
      InputsComponent: Inputs,
      isCommentsModalOpen: false,
      isUtmsModalOpen: false,
      commentsModalProps: {},
      utmsModalProps: {},
      CommentsComponent: Comments,
      UtmsModalComponent: UtmsModal,
      ImportLeadsComponent: ImportLeads,
      importLeadsModalProps: {},
      headers: [] as IColumn[],
      filters: [] as IFilter[],
      pageSizes: {} as IPageSizes,
      totalRecords: 0,
      selectedUtms: {} as IUtmFilter[],
      isImportModalOpen: false,
      validationErrors: {},
      SortFields,
      LeadFields,
    };
  },
  methods: {
    refreshDatatable() {
      this.$refs.dataTableCustom?.fetchItems();
    },
    handleItems(response: IPaginatorResponse<ILead>) {
      this.items = response.data;
      this.totalRecords = response.meta?.pagination?.total || 0;
    },
    showInputsModal(lead: ILead) {
      this.isInputsModalOpen = true;
      this.inputsModalProps = {
        item: lead
      };
    },
    showUtmsModal(lead: ILead) {
      this.isUtmsModalOpen = true;

      this.utmsModalProps = {
        utms: lead.utms
      };
    },
    showCommentsModal(lead: ILead) {
      this.isCommentsModalOpen = true;
      this.commentsModalProps = {
        histories: lead.history?.data || []
      };
    }
  },
  async created() {
    try {
      const { data } = await descriptorService.getListDescriptor("lead");
      const { columns, filters, page_sizes } = data;

      this.headers = columns;
      this.headers.push({ title: "Actions", value: "actions",  listable: { enabled: true, index: 999 }});
      this.filters = filters;
      this.pageSizes = page_sizes;
    } catch (error) {
      emitError(error);
    }
  },
});
</script>

<style>
.utm-button {
  height: 58px !important;
}
</style>