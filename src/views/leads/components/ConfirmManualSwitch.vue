<template>
    <div class="bg-white border rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
        <div class="mb-6">
            <iframe v-if="videoLink"
            class="w-full rounded-lg"
            height="315"
            :src="videoLink"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share"
            title="YouTube video player"
            allowfullscreen
            ></iframe>
        </div>
        
        <div class="flex justify-center">
            <ui-button
            variant="success"
            shape="round"
            :prefix-icon="OcArrowSwitch"
            @click="switchToManualConnection(applicationKey)"
            >
            Confirm the switch to manual connection
            </ui-button>
        </div>
    </div>
</template>

<script lang="ts">
    import { OcArrowSwitch } from '@kalimahapps/vue-icons';
    import { applicationService, alertService } from '@cod-network/ui-core';
    import {emitError} from "@cod-network/ui-kit";
    import { UiButton } from "@cod-network/ui-kit";

    export default {
    components: {
        UiButton
    },
    setup(){
        return {
            OcArrowSwitch
        };
    },
    props: {
        applicationKey: {
            type: String,
            required: true,
        },
        videoLink: {
            type: String,
            default: null
        },
    },
    methods: {
        async switchToManualConnection(applicationId: Number) {
            try {
                const response = await applicationService.switchToManualConnection(applicationId);

                if (response.status == 'success') {
                    await alertService.showSuccess('successfully switched to manually connection');
                    this.$emit('refresh-datatable');
                    this.$emit('close');
                }
            } catch (error) {
              emitError(error);
            }
        }
    },
    }
</script>