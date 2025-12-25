<template>
    <content-block
      title="Sourcing orders tracking"
      :icon="MdSharpContentPasteSearch"
      :breadcrumbs="[
          { text: 'Sourcing'},
          { text: 'Orders tracking'},
      ]"
    >
      <template #data-content>
        <validation-errors :errors="validationErrors"/>
        <div class="rounded-lg">
          <div class="flex flex-col md:flex-row gap-4 items-end">
            <div class="flex-1 min-w-0 w-full">
              <label class="block text-sm font-medium mb-2">
                Order Reference
              </label>
              <el-input
                v-model="reference"
                placeholder="Enter your order reference (e.g., ORD-123456)"
                size="large"
                class="w-full"
                clearable
                @keyup.enter="getStatus"
              >
                <template #prefix>
                  <el-icon class="text-gray-400">
                    <MdSharpContentPasteSearch />
                  </el-icon>
                </template>
              </el-input>
            </div>
            
            <div class="w-full md:w-auto">
              <ui-button
                variant="primary"
                size="2xl"
                class="w-full md:w-auto"
                :prefix-icon="MdSharpContentPasteSearch"
                @click="getStatus"
                :loading="isLoading"
              >
                Get status
              </ui-button>
            </div>
          </div>
        </div>
        <div v-if="orderRequest" class="p-9">
            <div class="tracking-boxes grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <el-card
                v-for="(status, index) in orderRequestStatusHistories"
                :key="index"
                shadow="hover"
                class="tracking-box p-4 bg-white"
              >
                <div class="flex justify-center">
                  <el-image
                    :src="status.icon"
                    alt="Status Icon"
                    style="width: 48px; height: 48px;"
                    fit="contain"
                  />
                </div>
        
                <div class="tracking-status text-center mt-3">
                  <p class="font-medium text-lg">
                    {{ status.name }}
                    <el-icon v-if="status.details" class="text-success ml-2">
                      <BsCheckLg />
                    </el-icon>
                    <el-icon v-else-if="orderRequest.status?.code === Number(OrderRequestStatusesFields.cancel.key)" class="text-danger ml-2">
                      <ClCloseMd />
                    </el-icon>
                    <el-icon v-else class="text-warning ml-2">
                      <FaSpinner/>
                    </el-icon>
                  </p>
                  <p v-if="status.details" class="tracking-date text-sm text-gray-600">
                    at {{ status.details.date }}
                  </p>
                </div>
              </el-card>
            </div>
          </div>
      </template>
    </content-block>
</template>

<script lang="ts">
import { ContentBlock } from '@cod-network/ui-theme-bo';
import { ValidationErrors, UiButton } from '@cod-network/ui-kit';
import { MdSharpContentPasteSearch, FaSpinner, BsCheckLg, ClCloseMd  } from '@kalimahapps/vue-icons';
import { orderRequestService, validationService, OrderRequestStatusesFields, IOrderRequest, IOrderRequestStatusHistory, emitError } from '@cod-network/ui-core';

export default {
    components: {
        ContentBlock,
        ValidationErrors,
        MdSharpContentPasteSearch,
        BsCheckLg,
        ClCloseMd,
        FaSpinner,
        UiButton
    },
    data() {
      return {
        MdSharpContentPasteSearch,
        BsCheckLg,
        ClCloseMd,
        FaSpinner,
        reference: "",
        orderRequestStatusHistories: null as IOrderRequestStatusHistory[] | null,
        orderRequest: null as IOrderRequest | null,
        validationErrors: {},
        OrderRequestStatusesFields,
        isLoading: false,
      };
    },
    methods: {
        async getStatus() {
            try {
                this.isLoading = true;
                this.validationErrors = {};

                if (! this.reference) {
                  this.orderRequest = null;

                  return;
                }

                const response = await orderRequestService.getOrderTracking({
                    reference: this.reference,
                });

                if (response.status == 'success') {
                  response.data.forEach((orderRequest: IOrderRequest) => {
                      this.orderRequest = orderRequest;
                      this.orderRequestStatusHistories = orderRequest.status_histories;
                  });
                }
            } catch (error) {
                this.orderRequest = null;
                this.validationErrors = await validationService.handleError(error);
                emitError(error);
            } finally {
                this.isLoading = false;
            }
        }
    }
}
</script>
