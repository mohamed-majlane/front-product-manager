<template>
  <content-block
      title="Lead Information"
      :icon="FlFilledPeopleTeam"
      :breadcrumbs="[
                { text: 'Leads'},
                { text: 'Lead Information'},
            ]">
        <template #data-content>
          <div class="card-body p-5">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="md:col-span-1">
                <div v-for="(leadItem, index) in leadData.items?.data " :key="index">
                  <img class="mb-3 w-full" :src="leadItem.product?.data?.path_image" alt="">
                </div>
              </div>
              <div class="md:col-span-2">
                <informations class="mb-4" title="Lead" :data="leadInformations"></informations>
                <informations class="mb-4" title="Lead Inputs" :data="leadInputs"></informations>
                <Table class="mb-4" title="Products" :header="productsHeader" :data="productsData"></Table>
                <Table class="mb-4" title="Items" :header="itemsHeader" :data="dropProductsData"></Table>
                <timeline
                  v-if="leadData.history"
                  title="History"
                  :events="leadData.history.data"
                  :display-fields="['status_from', 'comment']"
                  timestampKey="created_at"
                  :custom-display="{
                    status_from: (value, event) => `<strong>Status Cycle:</strong> ${value} → ${event.status_to}`,
                  }"
                />
              </div>
            </div>
          </div>
        </template>
  </content-block>
</template>

<script lang="ts">
import { ContentBlock } from '@cod-network/ui-theme-bo';
import { FlFilledPeopleTeam } from '@kalimahapps/vue-icons';
import { Informations, Table, Timeline,emitError } from '@cod-network/ui-kit';
import { leadService, LeadFields, IncludeExcludeFields, ILead, ILeadDropItem, ILeadDropItemsData, ILeadItem, ILeadItemsData } from '@cod-network/ui-core';


export default {
  components: {
    ContentBlock,
    Informations,
    Table,
    FlFilledPeopleTeam,
    Timeline
  },
  data() {
    return {
      FlFilledPeopleTeam,
      leadData: {} as ILead,
      leadInformations: {},
      leadInputs: {},
      productsHeader: [
        { title: "SKU", value: LeadFields.sku },
        { title: "Name", value: LeadFields.name },
        { title: "Price", value: LeadFields.price },
        { title: "Quantity", value: LeadFields.quantity },
      ],
      productsData: [],
      dropProductsData: [],
      itemsHeader: [
        { title: "SKU", value: "sku" },
        { title: "Name", value: "name" },
        { title: "Price", value: "price" },
        { title: "Quantity", value: "quantity" },
      ]
    };
  },
  props: {
    id: {
      type: Number,
      required: true
    },
  },
  methods: {
    handleData() {
      const items = this.leadData.items as ILeadItemsData;
      const dropItems = this.leadData.drop_items as ILeadDropItemsData;

      this.productsData = items.data.map((data: ILeadItem) => ({
        [LeadFields.sku]: data.product.data.sku,
        [LeadFields.name]: data.product.data.name,
        [LeadFields.price]: data.price,
        [LeadFields.quantity]: data.quantity,
      }));
      
      this.dropProductsData = dropItems.data.map((data: ILeadDropItem) => ({
        [LeadFields.sku]: data.drop_product.data.sku,
        [LeadFields.name]: data.drop_product.data.name,
        [LeadFields.price]: data.price,
        [LeadFields.quantity]: data.quantity,
      }));
      
    },
    async find() {
      try {
        const lead = await leadService.find(this.id, [IncludeExcludeFields.history, IncludeExcludeFields.items, IncludeExcludeFields.drop_items]);

        return lead.data;
      } catch (error) {
        emitError(error);

        throw error;
      }
    },
    fillLeadInformations() {
      if (Object.keys(this.leadData).length) {
        this.leadInformations = {
          'Id': this.leadData.id || "-",
          'Count Calls': this.leadData.calls || 0,
          'Call At': this.leadData.call_at || "-",
          'Status': this.leadData.status.label || "-",
          'Phone Customer': this.leadData.phone || "-",
          'Created At': this.leadData.created_at || "-",
        };
      }
    }
  },
  mounted() {
    this.find().then((lead) => {
      this.leadData = lead;
      this.leadInputs = JSON.parse(this.leadData.original_payload);
      this.fillLeadInformations();
      this.handleData();
    }).catch(error => {
      emitError(error);
    });
  }
}
</script>