<template>
  <content-block
    title="Show Source request"
    :icon="MiTickets"
    :breadcrumbs="[
      { text: 'Sourcing tickets' },
      { text: 'Show Source request' },
    ]"
  >
    <template #data-content>
      <div class="card-body p-5">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          <div class="md:col-span-1">
            <Image
              :url="requestData.picture"
              alt="source request picture"
            ></Image>
          </div>
          <div class="md:col-span-2">
            <informations
              title="Details"
              :data="sourceRequestInformations"
            ></informations>
          </div>
        </div>
      </div>
    </template>
  </content-block>
</template>

<script lang="ts">
import { ContentBlock } from "@cod-network/ui-theme-bo";

import {
  MiTickets,
  CgDollar,
  ReWeightFill,
  PhFillMoneyWavy,
  // @ts-ignore - icon library relies on bundler resolution
} from "@kalimahapps/vue-icons";
import { Informations, Image, emitError } from "@cod-network/ui-kit";
import { sourceRequestService, ISourceRequest } from "@cod-network/ui-core";

export default {
  components: {
    Image,
    ContentBlock,
    Informations,
    MiTickets,
    CgDollar,
    ReWeightFill,
    PhFillMoneyWavy,
  },
  data() {
    return {
      MiTickets,
      CgDollar,
      ReWeightFill,
      PhFillMoneyWavy,
      requestData: {} as ISourceRequest,
      sourceRequestInformations: {},
    };
  },
  props: {
    id: {
      type: Number,
      Required: true,
    },
  },
  methods: {
    async find() {
      try {
        if (!this.id) {
          return {};
        }

        const sourceRequest = await sourceRequestService.find(this.id);

        return sourceRequest.data;
      } catch (error) {
        emitError(error);

        return {};
      }
    },
    fillSourceRequestInformations() {
      if (Object.keys(this.requestData).length) {
        this.sourceRequestInformations = {
          Reference: this.requestData.reference || "-",
          Status: this.requestData.status?.label || "-",
          Name: this.requestData.data?.name || "-",
          Link: this.requestData.data?.link || "-",
          Picture: this.requestData.data?.picture || "-",
          "Special Request": this.requestData.data?.special_request || "-",
          Destination: this.requestData.data?.destination || "-",
          Quantity: this.requestData.data?.quantity || "-",
          Source: this.requestData.data["source-country"] || "-",
          Description: this.requestData.description || "-",
        };
      }
    },
  },
  mounted() {
    this.find()
      .then((data) => {
        if (Object.keys(data).length) {
          this.requestData = data;
          this.fillSourceRequestInformations();
        }
      })
      .catch((error) => {
        emitError(error);
      });
  },
};
</script>
