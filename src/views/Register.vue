<template>
    <div class="card">
    <div class="card-body pt-7">
            <div class="text-center">
                <h1 class="text-gradient text-primary">Register</h1>
            </div>
            
    <div class="row flex justify-content-center p-fluid mt-3 mb-5">
        <div class="col-md-3 text-center">
        <div class="card d-flex blur justify-content-center p-4 shadow-lg my-sm-0 my-sm-6 mt-8 mb-5">
            <div class="flex justify-content-center p-fluid">
            <div v-focustrap>
                <div class="field">
                    <InputText id="input" v-model="name" type="text" placeholder="Name" autofocus />
                </div>
                <div class="field">
                    <div class="p-input-icon-right">
                        <i class="pi pi-envelope" />
                        <InputText id="email" v-model="email" type="email" placeholder="Email" />
                    </div>
                </div>
                <div class="field">
                    <div class="p-float-label">
                        <Password v-model="password">
                            <template #header>
                                <h6>Pick a password</h6>
                            </template>
                            <template #footer>
                                <Divider />
                                <p class="mt-2">Suggestions</p>
                                <ul class="pl-2 ml-2 mt-0" style="line-height: 1.5">
                                    <li>At least one lowercase</li>
                                    <li>At least one uppercase</li>
                                    <li>At least one numeric</li>
                                    <li>Minimum 8 characters</li>
                                </ul>
                            </template>
                        </Password>
                        <label for="password">Password</label>
                    </div>
                </div>
                <div class="field-checkbox">
                    <label for="accept">
                        <Checkbox id="accept" v-model="accept" name="accept" value="Accept" />
                        I agree to the terms and conditions*
                    </label>
                </div>
                <button class="btn btn-primary mt-3" type="button">Submit</button>
            </div>
        </div>
    </div>
    </div>
    </div>
    </div>
</div>
</template>

<script setup>
import { ref } from 'vue';

const name = ref();
const email = ref();
const password = ref();
const accept = ref();
</script>