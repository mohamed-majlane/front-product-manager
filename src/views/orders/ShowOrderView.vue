<template>
    <content-block
        title="Order Information"
        :icon="FaBoxesStacked"
        :breadcrumbs="[
                { text: 'Orders'},
                { text: 'Order Informations'},
            ]">
                <template #data-content>
                    <div class="card-body p-5">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <informations title="Order" :data="orderInformation"></informations>
                            </div>
                            <div>
                                <Table title="Products" :data="orderProductData" :header="productsHeader"></Table>
                            </div>
                        </div>
                      </div>
                </template>
    </content-block>
</template>

<script lang="ts">
    import { ContentBlock } from '@cod-network/ui-theme-bo';
    import { FaBoxesStacked, IcFastArrowRight } from '@kalimahapps/vue-icons';
    import { Informations, Table } from '@cod-network/ui-kit';
    import { orderService } from '@cod-network/ui-core';
    import { IOrder, IOrderItem } from "@cod-network/ui-core";
    import {emitError} from "@cod-network/ui-kit";

    interface ProductItem {
      image?: string;
      sku?: string;
      name?: string;
      price?: string | number;
      quantity: number;
    }

    export default {
        components: {
            ContentBlock,
            Informations,
            Table,
            FaBoxesStacked,
            IcFastArrowRight,
        },
        data() {
            return {
                FaBoxesStacked,
                IcFastArrowRight,
                orderData : {} as IOrder,
                orderProductData: [] as ProductItem[],
                orderInformation : {},
                productsHeader : [
                  { title: "Image", value: "image", isImage: true },
                  { title: "SKU", value: "sku" },
                  { title: "Name", value: "name" },
                  { title: "Price", value: "price" },
                  { title: "Qty", value: "quantity" },
                ],
            };
        },
        props: {
            id : {
              type: String,
              Required: true
            },
        },
        methods:{
            async find() {
                try {
                    const order = await orderService.find(Number(this.id), ['items', 'country_from', 'country_to']);

                    return order.data;
                } catch (error) {
                  emitError(error);

                  return {};
                }
            },
            fillOrderInformations(orderData: IOrder) {
              if (Object.keys(orderData).length) {
                this.orderInformation = {
                    'Customer Name': orderData.customer_name || "-",
                    'Customer Phone': orderData.customer_phone || "-",
                    'Customer City': orderData.customer_city || "-",
                    'Customer Address': orderData.customer_address || "-",
                    'Reference': orderData.reference || 0,
                    'Lead ID': orderData.lead_id || "-",
                    'Tracking Number': orderData.tracking_number || "-",
                    'Status': orderData.status?.label || "-",
                    'Action': orderData.action || "-",
                    'Tracking Status': orderData.tracking_status || "-",
                    'Total': orderData.total || "-",
                    'Total Usd': orderData.total_usd || "-",
                    'Date Of Shipped': orderData.shipped_at || "-",
                    'Date Of Delivered': orderData.delivered_at || "-",
                    'Date Of Returned': orderData.returned_at || "-",
                    'Currency': orderData.currency || "-",
                    'Customer Country': orderData.customer_country ? orderData.customer_country?.data?.name : "-",
                    'Country From': orderData.country_from?.data?.name || "-",
                    'Country To': orderData.country_to?.data?.name || "-",
                    'Created At': orderData.created_at || "-",
                };
              }
            },
            handleItems(data: IOrder) {
              if(data.items) {
                this.orderProductData = data.items.data.map((orderProduct: IOrderItem) => ({
                  image: orderProduct.product.data.path_image,
                  sku: orderProduct.product.data.sku,
                  name: orderProduct.product.data.name,
                  price: `${orderProduct.price} ${orderProduct.product.data.currency}`,
                  quantity: orderProduct.quantity,
                }));
              }
            },
        },
        mounted() {
            this.find().then((data: IOrder) => {
                if (Object.keys(data).length) {
                    this.orderData = data;
                    this.fillOrderInformations(data);
                    this.handleItems(data);
                }
            }).catch(error => {
              emitError(error);
            });
        }
    }
</script>
