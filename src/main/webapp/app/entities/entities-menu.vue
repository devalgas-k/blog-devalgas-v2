<template>
  <div>
    <b-dropdown-item to="/skill">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.skill') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/technology">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.technology') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/expertise">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.expertise') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/service-offering">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.serviceOffering') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/project">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.project') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/category">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.category') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/tag">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.tag') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/article">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.article') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/contact-message">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.contactMessage') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/newsletter-subscription">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.newsletterSubscription') }}</span>
    </b-dropdown-item>
    <b-dropdown-item to="/cookie-consent">
      <font-awesome-icon icon="asterisk" />
      <span>{{ t$('global.menu.entities.cookieConsent') }}</span>
    </b-dropdown-item>
    <!-- jhipster-needle-add-entity-to-menu - JHipster will add entities to the menu here -->
  </div>
</template>

<script lang="ts" src="./entities-menu.component.ts"></script>
