<template>
  <div>
    <validation-errors :errors="validationErrors" />
    <div class="flex gap-4 items-center">
      <div class="relative w-full">
        <input type="file" ref="fileInput" class="hidden" @change="handleFileChange" accept=".xls,.xlsx" />
        <div class="flex items-center border border-gray-300 rounded px-3 py-2 cursor-pointer" @click="triggerFileInput">
          <ui-button variant="outline">
            Choose File
          </ui-button>
          <span class="ml-2 text-gray-600 truncate">
            {{ selectedFileName || "No file chosen" }}
          </span>
        </div>
      </div>
      <ui-button variant="primary" @click="handleConfirmImport">
        Import
      </ui-button>
    </div>
  </div>
</template>

<script>
import { alertService, leadService, validationService } from "@cod-network/ui-core";
import { UiButton, emitError } from "@cod-network/ui-kit";

export default {
  components: {
    UiButton
  },
  data() {
    return {
      selectedFile: null,
      selectedFileName: "",
      validationErrors: {}
    };
  },
  methods: {
    triggerFileInput() {
      this.$refs.fileInput.click();
    },
    handleFileChange(event) {
      const file = event.target.files[0];
      if (file) {
        this.selectedFile = file;
        this.selectedFileName = file.name;
      }
    },
    async handleConfirmImport() {
      try {
        this.validationErrors = {};

        if (!this.selectedFile) {
          await alertService.showError("Please select a file before submitting.");
          return;
        }

        const response = await leadService.import(
              { lead_import_file: this.selectedFile },
              { 'Content-Type': 'multipart/form-data' }
          );
        
        if (response.status === "success") {
          await alertService.showSuccess("Importing is in process, you will receive a notification when finished.");
          this.$emit('close');
          this.$emit('import-success');
          this.$refs.dataTableCustom?.fetchItems();
        }
      } catch (error) {
        this.validationErrors = await validationService.handleError(error);
        emitError(error);
      }
    }
  }
};
</script>
