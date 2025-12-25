<template>
  <div class="pa-4">
    <div class="w-full text-right">
      <ui-button
        variant="outline"
        shape="round"
        size="default"
        @click="toggleVideo"
        :prefix-icon="LaInfoSolid"
      >
        Help
      </ui-button>
    </div>
    <div id="videoContainer" :class="{ hidden: !showVideo }">
      <iframe
        id="youtubeVideo"
        class="w-full h-[315px] my-2"
        src="https://www.youtube.com/embed/sO2KTR0kuoY?rel=0&enablejsapi=1"
        title="YouTube video player"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share"
        allowfullscreen
      ></iframe>
    </div>
    <v-form @submit.prevent="handleCallback">
      <v-container>
        <v-row>
          <v-col cols="12">
            <custom-input
              v-model="store"
              placeholder="Enter your Shopify store name"
              :rules="[v => !!v || 'Store name is required']"
              labelTitle="Store Name" name="store"
            >
              <template #prefixIcon>
                <BxStore class="text-xl" />
              </template>
            </custom-input>
          </v-col>

          <v-col cols="12">
            <custom-input 
              v-model="token"
              placeholder="Enter your Shopify public key"
              labelTitle="Public Key" 
              name="token" type="password" 
              :rules="[v => !!v || 'Public key is required']"
            >
              <template #prefixIcon>
                <BxKey class="text-xl" />
              </template>
            </custom-input>
          </v-col>

          <v-col cols="12" class="d-flex justify-end">
            <ui-button
              variant="primary"
              size="xl"
              shape="round"
              :prefix-icon="BxLinkAlt"
              @click="handleCallback"
              :loading="loading"
              :disabled="!isFormValid"
            >
              Connect Store
            </ui-button>
          </v-col>
        </v-row>
      </v-container>
    </v-form>
  </div>
</template>

<script lang="ts">
import { applicationService, alertService, ApplicationProviders } from '@cod-network/ui-core';
import { CustomInput, emitError } from '@cod-network/ui-kit';
import { BxStore, BxKey, BxLinkAlt, AnFilledEye, AnFilledEyeInvisible, LaInfoSolid } from '@kalimahapps/vue-icons';
import { defineComponent } from 'vue';
import { UiButton } from "@cod-network/ui-kit";

export default defineComponent({
  components: {
    BxStore,
    BxKey,
    BxLinkAlt,
    AnFilledEye,
    AnFilledEyeInvisible,
    CustomInput,
    LaInfoSolid,
    UiButton,
  },
  data() {
    return {
      store: '',
      token: '',
      loading: false,
      showVideo: false,
      LaInfoSolid,
      BxLinkAlt
    }
  },
  props: {
    closeModal: {
      type: Function,
      required: true
    }
  },
  computed: {
    isFormValid(): boolean {
      return this.store.length > 0 && this.token.length > 0;
    }
  },
  methods: {
    async handleCallback() {
      if (!this.isFormValid) return;

      try {
        this.loading = true;
        const response = await applicationService.handleCallback(ApplicationProviders.shopify, {
          store: this.store,
          token: this.token
        });

        if (response.status === 'success') {
          await alertService.showSuccess('Successfully connected !');
          this.closeModal();
          // Wait for 5 seconds before reloading
          setTimeout(() => {
            window.location.reload();
          }, 1000);
        }
      } catch (error) {
        emitError(error);
      } finally {
        this.loading = false;
      }
    },
    toggleVideo() {
      this.showVideo = !this.showVideo;
    }
  }
});
</script>

<style scoped>
.v-form {
  max-width: 500px;
  margin: 0 auto;
}

.button {
  @apply flex items-center gap-2 px-5 text-white
}
</style>