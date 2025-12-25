<template>
    <content-block
        title=""
        :breadcrumbs="[
                { text: 'COD Drop'},
                { text: 'COD Drop Product Details'},
            ]">
                <template #data-content>
                  <div class="card-body p-5">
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
                              <p class="text-lg font-semibold">{{ productData?.country }}</p>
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
        const media = this.productData?.path_image ? [this.productData?.path_image] : [];
        return media.map((item, index) => ({ id: index, url: item }));
      },
    },
    methods: {
      fillProductInformations() {
        // Mocking additional product information for demonstration
        const productLink = this.productData?.url ?? '';
        const price = this.productData?.price ?? '--';
        const currency = this.productData?.currency ?? '--';

        this.productInformations = {
          'Product Link': productLink
            ? `<a href="${productLink}" target="_blank" class="text-blue-600 underline">${productLink}</a>`
            : '--',
          'Price': price.toString(),
          'Contact Phone': currency,
        };
      },
      async find() {
        try {
          const product = await productService.findMarketplaceProductById(Number(this.id));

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

