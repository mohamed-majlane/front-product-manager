<template>
  <div class="flex justify-between bg-tw-card gap-4 p-4 my-5 rounded-lg shadow-sm flex-col items-start sm:flex-row sm:items-end">
    <div class="flex items-center space-x-2">
      <div class="text-primary text-3xl">
        <BxSolidDashboard class="text-5xl"></BxSolidDashboard>
      </div>
      <div>
        <h2 class="text-xl font-semibold">{{ title }}</h2>
        <nav class="text-sm">
            <span>
              <span>Dashboard</span>
              <span> &gt; </span>
            </span>
            <span>
                <span class="text-primary">{{ title }}</span>
            </span>
        </nav>
      </div>
    </div>

    <ui-button
        class="flex items-center space-x-2 font-medium [&_svg]:size-6 [&_svg]:text-primary [&_svg]:animate-pulse text-sm cursor-pointer self-end"
        variant="ghost"
        size="2xl"
        @click="openModal"
        :prefix-icon="AnFilledPlayCircle"
    >
      <span>Welcome to COD Network</span>
    </ui-button>

  </div>
</template>

<script lang="ts">
// @ts-ignore
import { BxSolidDashboard, AnFilledPlayCircle } from '@kalimahapps/vue-icons';
import { Modal, asset, UiButton } from '@cod-network/ui-kit';
import { useAuthStore, type User } from "@cod-network/ui-core";

export default {
  name: 'DashboardHeader',
  components: {
    AnFilledPlayCircle,
    BxSolidDashboard,
    Modal,
    UiButton
  },
  props: {
    title: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      showModal: false,
      authStore: useAuthStore(),
      AnFilledPlayCircle,
    };
  },
  methods: {
    asset,
    openModal() {
      this.showModal = true;
    },
    handleModalClose() {
      this.showModal = false;
    }
  },
  mounted() {
    if(this.authStore.user) {
      this.showModal = (this.authStore.user as User).hasWelcomePopUpEnabled();
    }
  }
};
</script>