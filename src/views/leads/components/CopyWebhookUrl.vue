<template>
    <div class="flex items-center mb-6">
        <ui-button size="xl" variant="outline" class="rounded-r-none transition duration-300" @click="copyWebhookUrl">
            <BsCopy />
        </ui-button>
        <input type="text" readonly :value="webhookUrl" class="flex-1 border border-gray-300 p-2 rounded-r-lg focus:ring focus:ring-blue-200 focus:outline-none"/>
    </div>

    <div class="flex justify-end space-x-2">
        <ui-button variant="primary" @click="copyWebhookUrl">Copy</ui-button>
    </div>
</template>
  
<script>
    import { BsCopy } from '@kalimahapps/vue-icons';
    import { alertService } from '@cod-network/ui-core';
    import { UiButton } from "@cod-network/ui-kit";

    export default {
    components: {
        BsCopy,
        UiButton
    },
    props: {
        webhookUrl: {
            type: String,
            required: true,
        },
    },
    data() {
        return {
            BsCopy
        }
    },
    methods: {
        copyWebhookUrl() {
            navigator.clipboard.writeText(this.webhookUrl);
            alertService.showSuccess('Webhook url copied !')
        },
    },
    }
</script>
