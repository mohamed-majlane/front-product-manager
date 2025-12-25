<template>
    <content-block
        title=""
        :breadcrumbs="[
                { text: 'Products'},
                { text: 'Product'},
            ]">
                <template #data-content>
                  <div class="card-body p-5 text-tw-foreground">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <Carousel
                        :items="mediaItems"
                        :alt-prefix="`${productData.name ?? 'Product'} image`"
                        empty-text="No media available"
                      />
                      <div>
                        <div class="mb-2">
                          <p class="text-xl font-bold">{{ productData.name }}</p>
                        </div>
                        <div class="flex flex-wrap justify-start gap-5 my-2">
                          <div class="border-dashed border rounded-lg p-4 flex items-center space-x-4">
                            <div class="w-8 h-8 bg-green-500 flex justify-center items-center rounded-full">
                              <CgDollar class="text-white text-lg"></CgDollar>
                            </div>
                            <div>
                              <p class="text-tw-foreground/65 text-sm font-medium">Price (Per Unit) :</p>
                              <p class="text-lg font-semibold">{{ productData.price }}</p>
                            </div>
                          </div>
                          <div class="border-dashed border rounded-lg p-4 flex items-center space-x-4">
                            <div class="w-8 h-8 bg-green-500 flex justify-center items-center rounded-full">
                              <BsBoxSeam class="text-white text-lg"></BsBoxSeam>
                            </div>
                            <div>
                              <p class="text-tw-foreground/65 text-sm font-medium">Currency :</p>
                              <p class="text-lg font-semibold">{{ productData.currency }}</p>
                            </div>
                          </div>
                          <div class="border-dashed border rounded-lg p-4 flex items-center space-x-4">
                            <div class="w-8 h-8 bg-green-500 flex justify-center items-center rounded-full">
                              <AkLocation class="text-white text-lg"></AkLocation>
                            </div>
                            <div>
                              <p class="text-tw-foreground/65 text-sm font-medium">Country :</p>
                              <p class="text-lg font-semibold">{{ productData?.country?.data?.name }}</p>
                            </div>
                          </div>
                        </div>
                        <div class="my-2">
                          <span class="font-semibold">Description:</span>
                          <p class="text-l text-grey" v-html="productData.description"></p>
                        </div>
                        <informations class="mb-5" title="Details" :data="productInformations"></informations>
                      </div>
                    </div>
                  </div>
                </template>
    </content-block>
</template>

<script lang="ts">
  import { ContentBlock } from '@cod-network/ui-theme-bo';
  // @ts-ignore - icon library types rely on bundler resolution
  import { CgDollar, BsBoxSeam, AkLocation } from "@kalimahapps/vue-icons";
  import { Informations, Carousel, emitError } from '@cod-network/ui-kit';
  import { IProduct, productService } from '@cod-network/ui-core';

  type ProductMediaItem = {
    id?: number;
    url?: string;
  };

  type ProductWithRelations = Omit<IProduct, 'country'> & {
    country?: { data?: { id?: number; name?: string } } | null;
    media?: { data?: ProductMediaItem[] } | null;
  };

  export default {
    components: {
      Carousel,
      ContentBlock,
      Informations,
      CgDollar,
      BsBoxSeam,
      AkLocation,
    },
    data() {
      return {
        productData: {} as ProductWithRelations,
        productInformations: {} as Record<string, string>,
      };
    },
    props: {
      id: {
        type: Number,
        required: true,
      },
    },
    computed: {
      mediaItems(): Array<{ id?: number; url: string }> {
        const media = this.productData?.media?.data ?? [];
        const mediaArray = Array.isArray(media)
          ? media
              .filter((item): item is ProductMediaItem & { url: string } => typeof item?.url === 'string' && item.url.length > 0)
              .map(item => ({ id: item.id, url: item.url }))
          : [];
        
        // Add path_image if it exists and not already in media
        const pathImage = this.productData?.path_image;
        if (pathImage && typeof pathImage === 'string' && pathImage.length > 0) {
          const imageExists = mediaArray.some(item => item.url === pathImage);
          if (!imageExists) {
            mediaArray.unshift({ url: pathImage, id: Date.now() });
          }
        }
        
        return mediaArray;
      },
    },
    methods: {
      fillProductInformations() {
        const product = this.productData;
        const productLink = product?.url ?? '';

        this.productInformations = {
          'Name': product?.name ?? '--',
          'Name Arabic': product?.name_arabic ?? '--',
          'Url': productLink
            ? `<a href="${productLink}" target="_blank" class="text-blue-600 underline">${productLink}</a>`
            : '--',
          'Sku': product?.sku ?? '--',
          'Status': product?.status?.label ?? '--',
          'Invoice Weight': product?.weight ?? '--',
          'Weight Net': product?.weight_net?.toString() ?? '--',
          'Price': product?.price?.toString() ?? '--',
          'Currency': product?.currency ?? '--',
          'Type': product?.type?.label ?? '--',
          'Description': product?.description ?? '--',
          'Client': product?.client_name ?? '--',
          'Store Name': product?.client_store_name ?? '--',
          'Manager': product?.manager_name ?? '--',
          'Updated At': product?.updated_at ?? '--',
          'Created At': product?.created_at ?? '--',
          'Stocks': product?.stocks?.toString() ?? '--',
        };
      },
      async find() {
        try {
          const product = await productService.find(Number(this.id));

          return product.data;
        } catch (error) {
          emitError(error);
        }
      },
    },
    mounted() {
      this.find()
        .then((data) => {
          if (data && Object.keys(data).length) {
            this.productData = data as ProductWithRelations;
            this.fillProductInformations();
          }
        })
        .catch(error => {
          emitError(error);
        });
    },
  };
</script>

