<template>
  <div class="p-6">
    <validation-errors :errors="validationErrors"/>

    <div v-for="utm in UTMS" :key="utm.id" class="mb-4">
      <auto-complete-select
          v-model="filters[utm.query_param]"
          :filter="getUtmFilter(utm)"
      />
    </div>

    <div class="flex justify-end gap-2 mt-6">
      <ui-button
          variant="danger"
          shape="round"
          @click="resetFilters"
          size="lg"
          class="mr-2"
      >
        Reset
      </ui-button>
      <ui-button
          variant="primary"
          shape="round"
          @click="confirmFilters"
          size="lg"
      >
        Confirm
      </ui-button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { filterService } from '@cod-network/ui-core';
import { IUtmFilter, IUtmQueryParam, UTMS } from '@cod-network/ui-core';
import { AutoCompleteSelect, ValidationErrors, UiButton } from '@cod-network/ui-kit';

// Create a flag to track if UTMs have been restored from URL
const hasRestoredUtmsFlag = {
  value: false
};

export default defineComponent({
  name: 'UtmFilter',
  components: {
    AutoCompleteSelect,
    ValidationErrors,
    UiButton
  },

  props: {
    initialFilters: {
      type: Object as () => IUtmFilter,
      default: () => ({})
    }
  },

  data() {
    return {
      loading: false,
      error: null as string | null,
      filters: {} as IUtmFilter,
      validationErrors: {},
      UTMS
    };
  },

  emits: [
    'update-selected-utms',
    'close',
  ],

  computed: {
    getUtmCount(): number {
      let count = 0;
      for (const key in this.filters) {
        if (this.filters[key] && this.filters[key].length > 0) {
          count += this.filters[key].length;
        }
      }

      return count;
    }
  },

  methods: {
    getUtmFilter(utm: typeof UTMS[0]) {
      return filterService.getUtm(utm.id, utm.label, utm.query_param);
    },

    confirmFilters(): void {
      const queryParams = this.buildQueryParams();
      this.$emit('update-selected-utms', this.filters, queryParams, this.getUtmCount);
      this.$emit('close');
    },

    buildQueryParams(): IUtmQueryParam {
      const queryParams: IUtmQueryParam = {};

      Object.entries(this.filters).forEach(([key, values]) => {
        if (values && values.length > 0) {
          queryParams[`${key}[]`] = values.join(',');
        }
      });

      return queryParams;
    },

    resetFilters(): void {
      Object.keys(this.filters).forEach(key => {
        this.filters[key] = [];
      });
    },

    isUtmFilter(key: string): boolean {
      return key.startsWith('utm_');
    },

    restoreFiltersFromQuery(): void {
      if (hasRestoredUtmsFlag.value) {
        return;
      }

      type QueryValue = string | string[] | null | undefined;
      type RouteQuery = Record<string, QueryValue>;

      const queryParams = this.$route.query as RouteQuery;
      const utmFilters: IUtmFilter = {};
      let hasUtmParams = false;

      for (const [key, value] of Object.entries(queryParams)) {
        if (! value) {
          continue;
        }

        const cleanKey = key.endsWith('[]') ? key.slice(0, -2) : key;

        if (!this.isUtmFilter(cleanKey)) {
          continue;
        }

        hasUtmParams = true;

        let utmValues: string[];
        if (Array.isArray(value)) {
          utmValues = value;
        } else if (typeof value === 'string' && value.includes(',')) {
          utmValues = value.split(',');
        } else {
          utmValues = [String(value)];
        }

        utmFilters[cleanKey] = utmValues;
      }

      if (hasUtmParams) {
        hasRestoredUtmsFlag.value = true;
      }

      this.filters = {
        ...this.filters,
        ...utmFilters
      };

      this.$emit('update-selected-utms', this.filters, this.buildQueryParams(), this.getUtmCount);
    },

    initializeFilters() {
      // Initialize empty arrays for each UTM
      UTMS.forEach(utm => {
        if (!this.filters[utm.query_param]) {
          this.filters[utm.query_param] = [];
        }
      });

      // Merge with initial filters if provided
      this.filters = {
        ...this.filters,
        ...this.initialFilters
      };

      this.restoreFiltersFromQuery();
    }
  },

  mounted() {
    this.initializeFilters();
  },
  beforeUnmount() {
    this.confirmFilters();
  }
});
</script>

<style scoped>
.utm-filter {
  max-width: 600px;
  margin: 0 auto;
}
</style>