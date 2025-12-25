<template>
    <div>
      <el-form label-position="top">
        <el-form-item
          v-for="(utm, index) in utms"
          :key="index"
          :label="utm.label"
        >
          <el-select v-model="selectedUtms[utm.label]" placeholder="Select an option">
            <el-option
              v-for="(utmOption, optionIndex) in utm.options"
              :key="optionIndex"
              :label="utmOption.label"
              :value="utmOption.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <div class="text-end">
          <ui-button variant="primary" @click="confirmFilters()">
            Confirm
          </ui-button>
        </div>
      </el-form>
    </div>
  </template>

  <script>
  import { UiButton } from "@cod-network/ui-kit";
  
  export default {
    components: {
      UiButton
    },
    props: {
      utms: {
        type: Array,
        required: true,
      },
      selectedUtms: {
        type: Array,
        default: {}
      },
    },
    methods: {
      confirmFilters() {
        this.$emit('update-selected-utms', { selectedUtms: this.selectedUtms });
        this.$emit('refresh-datatable');
        this.$emit('close');
      },
    },
  };
  </script>
