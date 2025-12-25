<template>
    <content-block
        title="Show Order request"
        :icon="MiTickets"
        :breadcrumbs="[
                { text: 'Sourcing tickets'},
                { text: 'Show Source request'},
            ]">
                <template #data-content>
                    <div class="card-body p-5">
                        <div class="grid grid-cols-1 md:grid-cols-5 mt-4 gap-6">
                            <div class="md:col-span-3">
                                <informations title="Details" :data="orderRequestInformation"></informations>
                            </div>
                            <div class="md:col-span-2" v-if="orderRequestData.path_image" >
                                <img :src="orderRequestData.path_image" class="px-2 rounded-xl" alt="">
                            </div>
                        </div>
                      </div>
                </template>
    </content-block>
</template>

<script lang="ts">
    import { ContentBlock, asset } from '@cod-network/ui-theme-bo';
    import { MiTickets, CgDollar, ReWeightFill, PhFillMoneyWavy } from "@kalimahapps/vue-icons";
    import { Informations, emitError } from '@cod-network/ui-kit';
    import { orderRequestService, IOrderRequest } from "@cod-network/ui-core";

    export default {
        components: {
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
                orderRequestData : {} as IOrderRequest,
                orderRequestInformation: {} as Record<string, any>,
            };
        },
        props: {
            id : {
              type: String,
              Required: true
            },
        },
        methods:{
            asset,
            async find() {
                if (! this.id) {
                    throw new Error("ID is required");
                }

                const orderRequest = await orderRequestService.find(this.id);

                return orderRequest.data;
            },
            fillOrderRequestInformation() {
              if (Object.keys(this.orderRequestData).length) {
                this.orderRequestInformation = {
                    'Reference': this.orderRequestData.reference || "-",
                    'Status': this.orderRequestData.status?.label || "-"
                }

                if(this.orderRequestData.data) {
                    Object.entries(this.orderRequestData.data).forEach(([key, value]) => {
                      this.orderRequestInformation[key] = value || "-";
                    });
                }

                if (this.orderRequestData.old_product_name && this.orderRequestData.old_product_sku) {
                    this.orderRequestInformation['Old Product'] = `${this.orderRequestData.old_product_name} (${this.orderRequestData.old_product_sku})`
                }

                if (this.orderRequestData.product_name && this.orderRequestData.product_sku) {
                    this.orderRequestInformation ['Product'] = `${this.orderRequestData.product_name} (${this.orderRequestData.product_sku})`
                }
              }
            },
        },
        mounted() {
            this.find().then((data) => {
                if (Object.keys(data).length) {
                    this.orderRequestData = data;
                    this.fillOrderRequestInformation();
                }
            }).catch(error => {
              emitError(error);
            });
        }
    }
</script>
