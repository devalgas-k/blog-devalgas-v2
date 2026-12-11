<template>
  <div class="dv-contact-form">
    <dv-state-message
      v-if="status === 'success'"
      ref="successRef"
      kind="success"
      :title="t$('custom.home.contact.form.successTitle')"
      :message="t$('custom.home.contact.form.successText', { name: sentName })"
      :action-label="t$('custom.home.contact.form.again')"
      @action="reset"
    />
    <form v-else ref="formEl" novalidate :aria-label="t$('custom.home.contact.form.title')" @submit.prevent="submit">
      <dv-state-message v-if="errorMessage" ref="summaryRef" kind="error" :title="errorMessage" />
      <dv-state-message v-else-if="showSummary && v$.$invalid" kind="error" :title="t$('custom.home.contact.form.errorSummary')" />

      <div class="dv-contact-form__row">
        <dv-field
          id="contact-name"
          v-model="form.name"
          :label="t$('custom.home.contact.form.name')"
          autocomplete="name"
          required
          :maxlength="150"
          :error="errorOf('name')"
          @blur="v$.name.$touch()"
        />
        <dv-field
          id="contact-email"
          v-model="form.email"
          type="email"
          :label="t$('custom.home.contact.form.email')"
          autocomplete="email"
          required
          :maxlength="254"
          :error="errorOf('email')"
          @blur="v$.email.$touch()"
        />
      </div>
      <dv-field
        id="contact-subject"
        v-model="form.subject"
        as="select"
        :label="t$('custom.home.contact.form.subject')"
        :placeholder="t$('custom.home.contact.form.subjectPlaceholder')"
        :options="subjectOptions"
        required
        :error="errorOf('subject')"
        @blur="v$.subject.$touch()"
      />
      <dv-field
        id="contact-message"
        v-model="form.message"
        as="textarea"
        :label="t$('custom.home.contact.form.message')"
        :help="t$('custom.home.contact.form.messageHelp')"
        required
        counter
        :maxlength="5000"
        :error="errorOf('message')"
        @blur="v$.message.$touch()"
      />
      <div class="dv-contact-form__trap" aria-hidden="true">
        <label for="contact-website">{{ t$('custom.home.contact.form.honeypot') }}</label>
        <input id="contact-website" v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
      </div>
      <dv-checkbox id="contact-consent" v-model="form.consent" required :error="errorOf('consent')">
        {{ t$('custom.home.contact.form.consent') }}
        <router-link :to="{ name: 'PrivacyExt' }">{{ t$('custom.home.contact.form.privacyLink') }}</router-link>
      </dv-checkbox>
      <dv-button type="submit" variant="primary" class="dv-contact-form__submit" :loading="status === 'submitting'">
        {{ status === 'submitting' ? t$('custom.home.contact.form.sending') : t$('custom.home.contact.form.submit') }}
      </dv-button>
    </form>
  </div>
</template>

<script lang="ts" src="./contact-form-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-contact-form form {
  display: grid;
  gap: var(--space-5);
}

.dv-public .dv-contact-form__row {
  display: grid;
  gap: var(--space-5) var(--gutter);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.dv-public .dv-contact-form__trap {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.dv-public .dv-contact-form__submit {
  justify-self: start;
}
</style>
