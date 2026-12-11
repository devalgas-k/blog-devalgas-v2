<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.contactMessage.home.createOrEditLabel" data-cy="ContactMessageCreateUpdateHeading">
          {{ t$('blogDevalgasApp.contactMessage.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="contactMessage.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="contactMessage.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="contact-message-name">{{ t$('blogDevalgasApp.contactMessage.name') }}</label>
            <input
              type="text"
              class="form-control"
              name="name"
              id="contact-message-name"
              data-cy="name"
              :class="{ valid: !v$.name.$invalid, invalid: v$.name.$invalid }"
              v-model="v$.name.$model"
              required
            />
            <div v-if="v$.name.$anyDirty && v$.name.$invalid">
              <small class="form-text text-danger" v-for="error of v$.name.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="contact-message-email">{{ t$('blogDevalgasApp.contactMessage.email') }}</label>
            <input
              type="text"
              class="form-control"
              name="email"
              id="contact-message-email"
              data-cy="email"
              :class="{ valid: !v$.email.$invalid, invalid: v$.email.$invalid }"
              v-model="v$.email.$model"
              required
            />
            <div v-if="v$.email.$anyDirty && v$.email.$invalid">
              <small class="form-text text-danger" v-for="error of v$.email.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="contact-message-subject">{{ t$('blogDevalgasApp.contactMessage.subject') }}</label>
            <select
              class="form-select"
              name="subject"
              :class="{ valid: !v$.subject.$invalid, invalid: v$.subject.$invalid }"
              v-model="v$.subject.$model"
              id="contact-message-subject"
              data-cy="subject"
              required
            >
              <option
                v-for="contactSubject in contactSubjectValues"
                :key="contactSubject"
                :value="contactSubject"
                :label="t$('blogDevalgasApp.ContactSubject.' + contactSubject)"
              >
                {{ contactSubject }}
              </option>
            </select>
            <div v-if="v$.subject.$anyDirty && v$.subject.$invalid">
              <small class="form-text text-danger" v-for="error of v$.subject.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="contact-message-message">{{ t$('blogDevalgasApp.contactMessage.message') }}</label>
            <textarea
              class="form-control"
              name="message"
              id="contact-message-message"
              data-cy="message"
              :class="{ valid: !v$.message.$invalid, invalid: v$.message.$invalid }"
              v-model="v$.message.$model"
              required
            ></textarea>
            <div v-if="v$.message.$anyDirty && v$.message.$invalid">
              <small class="form-text text-danger" v-for="error of v$.message.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="contact-message-status">{{ t$('blogDevalgasApp.contactMessage.status') }}</label>
            <select
              class="form-select"
              name="status"
              :class="{ valid: !v$.status.$invalid, invalid: v$.status.$invalid }"
              v-model="v$.status.$model"
              id="contact-message-status"
              data-cy="status"
              required
            >
              <option
                v-for="contactMessageStatus in contactMessageStatusValues"
                :key="contactMessageStatus"
                :value="contactMessageStatus"
                :label="t$('blogDevalgasApp.ContactMessageStatus.' + contactMessageStatus)"
              >
                {{ contactMessageStatus }}
              </option>
            </select>
            <div v-if="v$.status.$anyDirty && v$.status.$invalid">
              <small class="form-text text-danger" v-for="error of v$.status.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="contact-message-createdAt">{{ t$('blogDevalgasApp.contactMessage.createdAt') }}</label>
            <div class="d-flex">
              <input
                id="contact-message-createdAt"
                data-cy="createdAt"
                type="datetime-local"
                class="form-control"
                name="createdAt"
                :class="{ valid: !v$.createdAt.$invalid, invalid: v$.createdAt.$invalid }"
                required
                :value="convertDateTimeFromServer(v$.createdAt.$model)"
                @change="updateInstantField('createdAt', $event)"
              />
            </div>
            <div v-if="v$.createdAt.$anyDirty && v$.createdAt.$invalid">
              <small class="form-text text-danger" v-for="error of v$.createdAt.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
        </div>
        <div>
          <button type="button" id="cancel-save" data-cy="entityCreateCancelButton" class="btn btn-info" @click="previousState()">
            <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
          </button>
          <button
            type="submit"
            id="save-entity"
            data-cy="entityCreateSaveButton"
            :disabled="v$.$invalid || isSaving"
            class="btn btn-primary"
          >
            <font-awesome-icon icon="save"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.save') }}</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
<script lang="ts" src="./contact-message-update.component.ts"></script>
