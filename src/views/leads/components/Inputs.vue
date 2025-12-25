<template>
  <table class="min-w-full bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden">
    <thead class="bg-gray-100 border-b border-gray-300">
      <tr>
        <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Field</th>
        <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Value</th>
      </tr>
    </thead>

    <tbody v-if="parsedInputs && Object.keys(parsedInputs).length">
      <tr
        v-for="(value, field) in parsedInputs"
        :key="field"
        class="hover:bg-gray-50 border-b"
      >
        <td class="px-6 py-4 text-sm font-medium text-gray-600">{{ field }}</td>
        <td class="px-6 py-4 text-sm text-gray-800">{{ value }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  props: {
    item: {
      type: Object,
      required: true
    }
  },

  computed: {
    parsedInputs() {
      return JSON.parse(this.item.original_payload)
    }
  }
};
</script>
