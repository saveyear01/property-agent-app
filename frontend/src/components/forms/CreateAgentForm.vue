<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="w-full max-w-lg bg-white rounded-xl shadow-lg p-8">
      <h2 class="text-3xl font-bold text-gray-800 mb-6 text-center">
        Create Agent
      </h2>

      <form @submit.prevent="submit" class="space-y-5">
        <!-- First Name -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">First Name</label>
          <input
            v-model="form.firstName"
            type="text"
            placeholder="Enter first name"
            :class="inputClass(errors.firstName)"
            class="w-full p-3 border rounded-lg focus:outline-none transition"
          />
          <p v-if="errors.firstName" class="text-red-500 text-sm mt-1">{{ errors.firstName }}</p>
        </div>

        <!-- Last Name -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">Last Name</label>
          <input
            v-model="form.lastName"
            type="text"
            placeholder="Enter last name"
            :class="inputClass(errors.lastName)"
            class="w-full p-3 border rounded-lg focus:outline-none transition"
          />
          <p v-if="errors.lastName" class="text-red-500 text-sm mt-1">{{ errors.lastName }}</p>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="Enter email"
            :class="inputClass(errors.email)"
            class="w-full p-3 border rounded-lg focus:outline-none transition"
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
        </div>

        <!-- Mobile Number -->
        <div>
          <label class="block text-gray-700 font-medium mb-1">Mobile Number</label>
          <input
            v-model="form.mobileNumber"
            type="text"
            placeholder="Enter mobile number"
            :class="inputClass(errors.mobileNumber)"
            class="w-full p-3 border rounded-lg focus:outline-none transition"
          />
          <p v-if="errors.mobileNumber" class="text-red-500 text-sm mt-1">{{ errors.mobileNumber }}</p>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-3 rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all font-semibold"
        >
          Create Agent
        </button>
      </form>

      <!-- Success / Error messages -->
      <p v-if="success" class="text-green-600 mt-4 text-center font-medium">{{ success }}</p>
      <p v-if="error" class="text-red-600 mt-4 text-center font-medium">{{ error }}</p>
    </div>
  </div>
</template>

<script lang="ts">
import { reactive, ref } from "vue";
import * as yup from "yup";
import { createAgent } from "@/services/agent.service";

export default {
  setup() {
    const form = reactive({
      firstName: "",
      lastName: "",
      email: "",
      mobileNumber: "",
    });

    const errors = reactive({
      firstName: "",
      lastName: "",
      email: "",
      mobileNumber: "",
    });

    const success = ref("");
    const error = ref("");

    // Yup schema
    const schema = yup.object({
      firstName: yup.string().optional(),
      lastName: yup.string().required("Last name is required"),
      email: yup.string().email("Invalid email").required("Email is required"),
      mobileNumber: yup.string().optional().matches(/^\+?\d{10,15}$/, "Mobile number must be valid, e.g., +639123456789"),
    });

    const inputClass = (fieldError: string) => {
      return fieldError
        ? "border-red-500 focus:ring-red-500"
        : "border-gray-300 focus:ring-blue-500";
    };

    const submit = async () => {
      success.value = "";
      error.value = "";

      // Reset previous errors
      Object.keys(errors).forEach((key) => (errors[key] = ""));

      try {
        // Validate using Yup
        const validatedData = await schema.validate(form, { abortEarly: false });

        // Call backend service
        const result = await createAgent(validatedData);
        success.value = result.message || "Agent created successfully!";

        // Clear form
        Object.keys(form).forEach((key) => (form[key] = ""));
      } catch (err: any) {
        if (err.inner) {
          // Yup validation errors
          err.inner.forEach((e: any) => {
            if (e.path && errors[e.path] !== undefined) {
              errors[e.path] = e.message;
            }
          });
        } else {
            // Backend error
            const fieldErrors = err.response?.data?.data || [];
            error.value = err.response?.data?.message || "Error creating agent";
            
            fieldErrors.forEach((e: any) => {
                if (e.path && errors[e.path] !== undefined) {
                    errors[e.path] = e.msg;
                }
            });
        }
      }
    };

    return { form, errors, submit, success, error, inputClass };
  },
};
</script>
