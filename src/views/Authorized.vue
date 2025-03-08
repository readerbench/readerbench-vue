<template>
  <div class="body page-header min-vh-100">
    <div class="container">
      <div class="row d-flex justify-content-around">
        <h3 style="text-align: center" class="p-5">
          Synchronizing the neural networks... hold on!
        </h3>

        <div class="col-4 card loading-prompt">
          <div class="card card-plain loading-prompt-card">
            <div class="card-body">
              <div class="d-flex justify-content-center align-items-center">
                <img
                  class="w-80 h-80"
                  src="../assets/images/readerbench-small.svg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.body {
  background-color: #f8f9fa;
}

.loading-prompt {
  background-color: #f8f9fa;
  overflow: hidden;
  box-shadow: none;
  padding: 0.3rem;
}

.loading-prompt-card {
  position: relative;
  background-color: #fff;
  width: 100%;
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
}

.loading-prompt::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    0deg,
    transparent,
    transparent,
    #4c00ff,
    #7300ff,
    #bf00ff
  );
  animation: animate 5s linear infinite;
  transform-origin: bottom right;
}

@keyframes animate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>

<script>
import auth from "@/services/auth";
import { inject } from "vue";
import { TOAST_SERVICE } from "@/services/toast-service.interface";

export default {
  name: "Authorized",
  data() {
    return {
      toastService: inject(TOAST_SERVICE),
    };
  },
  mounted() {
    // Extract the code from query params
    const code = this.$route.query.code;
    const redirectUri = process.env.VUE_APP_REDIRECT_URI;

    // Proceed to get the access token
    if (code) {
      auth.get_access_token({ code, redirect_uri: redirectUri }, "/", this.onGetTokenSuccess, this.onGetTokenFail);
    } else {
      console.error("Authorization code not found in query parameters.");
    }
  },
  methods: {
    onGetTokenSuccess(response) {
      this.toastService &&
        this.toastService.success("Welcome to ReaderBench!", `Hi, ${response}!`);
    },
    onGetTokenFail(error) {
      console.log(error);
      this.toastService &&
        this.toastService.error(
          error.response.data.error_description,
          "Authorization failed"
        );
      console.error("Get access token failed");
      this.$router.push({ name: "home" });
    },
  },
};
</script>
