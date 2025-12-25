<template>
  <div v-if="user" class="bg-tw-background shadow rounded mb-5 mt-4">
    <div class="border-b px-4 py-3">
      <h6 class="flex items-center text-lg font-semibold mb-0 gap-2">
        <AnOutlinedUser class="text-primary"></AnOutlinedUser>
        Manager's information
      </h6>
    </div>
    <div class="p-4 text-center">
      <div class="flex gap-5 flex-wrap justify-center">
        <!-- Manager Card -->
        <div class="bg-tw-background rounded-lg p-6 w-full relative border dark:border-gray-700">
          <!-- Copied notification -->
          <div ref="copiedCard" class="absolute top-5 right-5 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg opacity-0 transform -translate-y-2 transition-all duration-300 ease-in-out z-50">
            Copied!
          </div>

          <!-- Desktop horizontal layout -->
          <div class="md:flex md:gap-8 md:items-center">
            <!-- Card Header -->
            <div class="flex-shrink-0 md:w-48 text-center mb-6 md:mb-0 pb-5 md:pb-0 md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 md:pr-6">
              <div class="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full mx-auto mb-3 flex items-center justify-center border-2 border-gray-200 dark:border-gray-600">
                <svg class="w-7 h-7 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-1">{{user.name}}</h2>
              <p class="text-sm text-gray-600 dark:text-gray-300 font-medium mb-1">COD NETWORK</p>
              <p class="text-sm text-gray-600 dark:text-gray-300 font-medium">Manager</p>
            </div>

            <!-- Contact Information -->
            <div class="flex-1 md:pt-2">
              <div class="flex flex-col gap-4">
                <!-- Phone Number -->
                <div v-if="user.phone" class="flex items-center gap-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 border dark:border-gray-600">
                  <svg class="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <div class="flex-1 text-left">
                    <div class="text-xs uppercase tracking-wide font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Phone Number</div>
                    <div class="text-sm text-gray-900 dark:text-white font-medium">{{user.phone || '+212709907778'}}</div>
                  </div>
                  <button @click="copyToClipboard(user.phone || '+212709907778')" class="p-1 text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-500 rounded transition-colors duration-200">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                    </svg>
                  </button>
                </div>

                <!-- Email Address -->
                <div class="flex items-center gap-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 border dark:border-gray-600">
                  <svg class="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <div class="flex-1 text-left">
                    <div class="text-xs uppercase tracking-wide font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Email Address</div>
                    <div class="text-sm text-gray-900 dark:text-white font-medium">{{user.email}}</div>
                  </div>
                  <div class="flex gap-1 md:flex-row flex-col">
                    <a :href="`mailto:${user.email}`" target="_blank" rel="noopener" class="p-1 text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-500 rounded transition-colors duration-200">
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
                      </svg>
                    </a>
                    <button @click="copyToClipboard(user.email)" class="p-1 text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-500 rounded transition-colors duration-200">
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                      </svg>
                    </button>
                  </div>
                </div>

                <!-- WhatsApp -->
                <div v-if="user.phone" class="flex items-center gap-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 border dark:border-gray-600">
                  <svg class="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.951 3.488" />
                  </svg>
                  <div class="flex-1 text-left">
                    <div class="text-xs uppercase tracking-wide font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Chat on WhatsApp</div>
                    <div class="text-sm text-gray-900 dark:text-white font-medium">WhatsApp</div>
                  </div>
                  <button @click="openWhatsApp(user.phone || '+212709907778')" class="p-1 text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-500 rounded transition-colors duration-200">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="bg-tw-background shadow rounded mb-5 mt-4">
    <div class="border-b px-4 py-3 mb-5">
      <h6 class="flex items-center text-lg font-semibold mb-0 gap-2">
        <AnOutlinedUser class="text-primary"></AnOutlinedUser>
        Manager's information
      </h6>
    </div>
    <!-- <div class="py-6 px-20 text-center">
      <p class="text-tw-foreground/70 mb-3">You don't have a manager</p>
      <router-link :to="{name: 'support'}">
        <div class="inline-flex items-center bg-yellow-500 text-white font-medium py-2 px-4 rounded shadow hover:bg-yellow-600">
          <BxSupport class="text-lg mr-2"></BxSupport> Support
        </div>
      </router-link>
    </div> -->
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
// @ts-ignore
import { AnOutlinedUser, BxSupport } from '@kalimahapps/vue-icons';
import { IUser } from '@cod-network/ui-core';
import { asset } from '@cod-network/ui-kit';

export default defineComponent({
  name: 'ManagerInformation',
  components: {
    AnOutlinedUser,
    BxSupport
  },
  props: {
    user: {
      type: Object as PropType<IUser> | undefined,
      required: false,
      default: undefined
    }
  },
  methods: {
    asset,
    copyToClipboard(text: string) {
      navigator.clipboard.writeText(text).then(() => {
        const card = this.$refs.copiedCard as HTMLElement;
        if (card) {
          card.classList.remove("opacity-0", "-translate-y-2");
          card.classList.add("opacity-100", "translate-y-0");
          setTimeout(() => {
            card.classList.remove("opacity-100", "translate-y-0");
            card.classList.add("opacity-0", "-translate-y-2");
          }, 2000);
        }
      });
    },
    openWhatsApp(phone: string) {
      window.open('https://wa.me/' + phone, '_blank');
    }
  }
});
</script>
