<template>
    <div class="container mt-7 text-center">
      <h1>User Profile</h1>
    </div>
    <div class="container">
      <form>
        <div class="mb-3">
          <label for="firstName" class="form-label">First Name</label>
          <textarea
            v-model="user.firstName"
            class="form-control"
            id="firstName"
            rows="1"
          ></textarea>
        </div>
        <div class="mb-3">
          <label for="lastName" class="form-label">Last Name</label>
          <textarea
            v-model="user.lastName"
            class="form-control"
            id="lastName"
            rows="1"
          ></textarea>
        </div>
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <textarea
            v-model="user.email"
            class="form-control"
            id="email"
            rows="1"
            readonly
          ></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Save</button>
      </form>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        user: {
          firstName: "",
          lastName: "",
          email: "user@readerbench.com", // Replace with the actual user's email
        },
      };
    },
  };
  </script>
  
  <style>
  /* Add any custom styles here if needed */
  </style>
  