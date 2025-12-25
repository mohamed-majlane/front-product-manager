<template>
  <div class="flex flex-col items-center">
    <Header class="w-full" title="Sourcing Dashboard"/>

    <Filters
        :filters="filters"
        default-period="today"
        @update:filters="handleFiltersUpdate"
        :searchBarEnabled="true"
        :searchOptions="{ 
          fields: [ProductFields.name, ProductFields.sku],
          
         }"
        :pageSizesEnabled="false"
    >
    </Filters>

    <div class="flex items-center w-full p-4 my-4 text-warning bg-warning/10 border-l-4 border-warning">
      <i class="ri-error-warning-line me-3 text-xl"></i>
      <span><strong>Note:</strong> Dashboard stats are refreshed every 30 minutes.</span>
    </div>

    <!-- Source Request Statistics -->
    <div class="w-full mt-6">
      <h2 class="text-xl font-semibold text-primary mb-4">Source request Statistics</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full">
        <Card
          v-for="(stat, index) in sourceRequestCards"
          :key="'source-' + index"
          :title="stat.title"
          :total="stat.total"
          :icon="stat.icon"
          :loading="loading"
          class="transition-transform duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg"
        />
      </div>
    </div>

    <!-- Order Request Statistics -->
    <div class="w-full mt-8">
      <h2 class="text-xl font-semibold text-primary mb-4">Order request Statistics</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full">
        <Card
          v-for="(stat, index) in orderRequestCards"
          :key="'order-' + index"
          :title="stat.title"
          :total="stat.total"
          :icon="stat.icon"
          :loading="loading"
          class="transition-transform duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg"
        />
      </div>
    </div>

    <hr class="border-t border-border my-8 w-full">
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { ContentBlock } from '@cod-network/ui-theme-bo';
// @ts-ignore
import { 
  AkStar, 
  BxLoaderCircle, 
  GlCancel, 
  HiCurrencyDollar,
  HiClipboardDocumentList,
  HiCheckCircle,
  HiTruck,
  HiGlobeAlt,
  HiArchiveBox,
  HiXCircle,
  HiCalculator
} from '@kalimahapps/vue-icons';
import { useAuthStore, emitError, apiService, ProductFields } from '@cod-network/ui-core';
import { type IFilter, type ISelectedFilterRecord, filterService, CountryFields } from '@cod-network/ui-core';
import { Filters, asset } from '@cod-network/ui-kit';
import Card from './components/Card.vue';
import Header from './components/Header.vue';
import ManagerInformation from './components/ManagerInformation.vue';

interface SourceRequestStats {
  new: number;
  processing: number;
  cancel: number;
  paid: number;
  total: number;
}

interface OrderRequestStats {
  paid: number;
  ready: number;
  shipped: number;
  inTransit: number;
  customsClearance: number;
  delivered: number;
  cancel: number;
  total: number;
}

export default defineComponent({
  name: 'SourcingDashboardView',
  components: {
    Card,
    Header,
    Filters,
    ManagerInformation,
    ContentBlock
  },
  setup() {
    const authStore = useAuthStore();

    return {
      // Icons for Source Request
      AkStar,
      BxLoaderCircle,
      GlCancel,
      HiCurrencyDollar,
      HiClipboardDocumentList,
      // Icons for Order Request
      HiCheckCircle,
      HiTruck,
      HiGlobeAlt,
      HiArchiveBox,
      HiXCircle,
      HiCalculator,
      authStore,
      ProductFields
    };
  },
  data() {
    return {
      filters: [] as IFilter[],
      activeFilters: {} as Record<string, any>,
      loading: false,
      
      // Source Request Statistics
      sourceRequestData: {
        new: 0,
        processing: 0,
        cancel: 0,
        paid: 0,
        total: 0,
      } as SourceRequestStats,
      
      // Order Request Statistics
      orderRequestData: {
        paid: 0,
        ready: 0,
        shipped: 0,
        inTransit: 0,
        customsClearance: 0,
        delivered: 0,
        cancel: 0,
        total: 0,
      } as OrderRequestStats,
    };
  },
  computed: {
    sourceRequestCards() {
      return [
        { title: 'New', total: this.sourceRequestData.new, icon: this.AkStar },
        { title: 'Processing', total: this.sourceRequestData.processing, icon: this.BxLoaderCircle },
        { title: 'Cancel', total: this.sourceRequestData.cancel, icon: this.GlCancel },
        { title: 'Paid', total: this.sourceRequestData.paid, icon: this.HiCurrencyDollar },
        { title: 'Total', total: this.sourceRequestData.total, icon: this.HiClipboardDocumentList },
      ];
    },
    orderRequestCards() {
      return [
        { title: 'Paid', total: this.orderRequestData.paid, icon: this.HiCurrencyDollar },
        { title: 'Ready', total: this.orderRequestData.ready, icon: this.HiCheckCircle },
        { title: 'Shipped', total: this.orderRequestData.shipped, icon: this.HiTruck },
        { title: 'In Transit', total: this.orderRequestData.inTransit, icon: this.HiGlobeAlt },
        { title: 'Customs Clearance', total: this.orderRequestData.customsClearance, icon: this.HiArchiveBox },
        { title: 'Delivered', total: this.orderRequestData.delivered, icon: this.HiCheckCircle },
        { title: 'Cancel', total: this.orderRequestData.cancel, icon: this.HiXCircle },
        { title: 'Total', total: this.orderRequestData.total, icon: this.HiCalculator },
      ];
    },
  },
  methods: {
    asset,
    
    async fetchSourceRequestStats() {
      try {
        const { data } = await apiService.get('source-requests/stats', this.activeFilters);
        this.sourceRequestData = data;
      } catch (error) {
        emitError(error);
      }
    },
    
    async fetchOrderRequestStats() {
      try {
        const { data } = await apiService.get('order-requests/stats', this.activeFilters);
        this.orderRequestData = data;
      } catch (error) {
        emitError(error);
      }
    },
    
    async addFilters() {
      const sellers = filterService.getSellers();
      const managers = filterService.getManagers();

      this.filters = [
        sellers,
        managers
      ];
    },

    async handleFiltersUpdate(_: ISelectedFilterRecord[], params: Record<string, any>, refreshRequestNeeded: boolean = true) {
      try {
        this.activeFilters = params;

        if (refreshRequestNeeded) {
          this.loading = true;
          await Promise.all([
            this.fetchSourceRequestStats(),
            this.fetchOrderRequestStats(),
          ]);
          this.loading = false;
        }
      } catch (error) {
        this.loading = false;
        emitError(error);
      }
    },
  },
  async mounted() {
    this.loading = true;
    await Promise.all([
      this.fetchSourceRequestStats(),
      this.fetchOrderRequestStats(),
      this.addFilters()
    ]);
    this.loading = false;
  }
});
</script>