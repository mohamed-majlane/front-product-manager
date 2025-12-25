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
        src="https://www.youtube.com/embed/VxKpotkYpI8?rel=0&enablejsapi=1"
        title="YouTube video player"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share"
        allowfullscreen
      ></iframe>
    </div>
    <v-form>
      <v-container>
        <v-row>
          <v-col cols="12">
            <custom-input 
              v-model="wc_store_url"
              placeholder="Your store URL"
              labelTitle="Store URL" 
              name="wc_store_url"
              :rules="[v => !!v || 'store URL is required']"
            >
            <template #prefixIcon>
              <AkLinkOn class="text-xl" />
            </template>
            </custom-input>
          </v-col>

          <v-col cols="12" class="d-flex justify-end">
            <ui-button
              variant="primary"
              size="xl"
              shape="round"
              :prefix-icon="BxLinkAlt"
              class="button"
              @click="redirect"
              :loading="loading"
              :disabled="!isFormValid"
            >
              Connect
            </ui-button>
          </v-col>
        </v-row>
      </v-container>
    </v-form>
  </div>
</template>

<script lang="ts">
import { applicationService, ApplicationProviders } from '@cod-network/ui-core';
import { CustomInput, emitError } from '@cod-network/ui-kit';
import { BxStore, BxKey, BxLinkAlt, AnFilledEye, AnFilledEyeInvisible, LaInfoSolid, AkLinkOn } from '@kalimahapps/vue-icons';
import { defineComponent } from 'vue';
import { UiButton } from "@cod-network/ui-kit";

export default defineComponent({
  components: {
    BxStore,
    BxKey,
    BxLinkAlt,
    AnFilledEye,
    AnFilledEyeInvisible,
    LaInfoSolid,
    CustomInput,
    AkLinkOn,
    UiButton
  },
  data() {
    return {
      wc_store_url: '',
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
      return this.wc_store_url.length > 0
    }
  },
  methods: {
    async redirect() {
      if (!this.isFormValid) return;

      try {
        this.loading = true;
        const {status, data} = await applicationService.getRedirectUrl(ApplicationProviders.woocommerce, {
          wc_store_url: this.wc_store_url,
        });

        if (status === 'success' && data.redirect_url) {
          window.open(data.redirect_url, '_blank');
        }
      } catch (error: any) {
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