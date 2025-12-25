<template>
    <div>
      <!-- Comments list -->
      <ul v-if="filteredHistories.length > 0" class="space-y-3">
        <li v-for="(history, index) in filteredHistories" :key="index" class="flex items-start gap-3 p-3 bg-tw-background">
          <LaCommentsSolid class="text-tw-primary text-xl mt-0.5 flex-shrink-0"></LaCommentsSolid>
          <span class="text-gray-700 dark:text-gray-300 leading-relaxed">{{ history.comment }}</span>
        </li>
      </ul>

      <!-- Empty state -->
      <div v-else class="flex flex-col items-center justify-center py-8 px-4 text-center">
        <div class="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <LaCommentsSolid class="text-gray-400 dark:text-gray-500 text-2xl"></LaCommentsSolid>
        </div>
        <h3 class="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">No Comments Yet</h3>
        <p class="text-gray-500 dark:text-gray-400 text-sm max-w-sm">
          There are no comments available for this item. Comments will appear here when they are added.
        </p>
      </div>
    </div>
  </template>

<script lang="ts">
import {LaCommentsSolid} from '@kalimahapps/vue-icons';
import { PropType } from 'vue';
import {ILeadHistory} from "@/interfaces";

export default{
    components: {
      LaCommentsSolid
    },
    props: {
        histories: {
            type: Array as PropType<ILeadHistory>,
            required: true
        }
    },
    computed: {
        filteredHistories() {
            return this.histories?.filter((h) => !!h.comment); // Filter out empty comments
        }
    },
    data() {
        return {
          LaCommentsSolid
        }
    }
}
</script>
