<template>
  <footer class="dv-footer">
    <div class="dv-container">
      <div class="dv-footer__columns">
        <nav class="dv-footer__column" :aria-labelledby="'dv-footer-nav'">
          <h2 id="dv-footer-nav" class="dv-footer__title">{{ t$('custom.footer.navigation') }}</h2>
          <ul>
            <li v-for="section in sections" :key="section.id">
              <router-link :to="section.to">{{ t$(`custom.nav.${section.id}`) }}</router-link>
            </li>
            <li>
              <router-link :to="{ name: 'BlogExt' }">{{ t$('custom.nav.blog') }}</router-link>
            </li>
          </ul>
        </nav>
        <nav class="dv-footer__column" :aria-labelledby="'dv-footer-legal'">
          <h2 id="dv-footer-legal" class="dv-footer__title">{{ t$('custom.footer.legal') }}</h2>
          <ul>
            <li>
              <router-link :to="{ name: 'LegalNoticeExt' }">{{ t$('custom.footer.legalNotice') }}</router-link>
            </li>
            <li>
              <router-link :to="{ name: 'PrivacyExt' }">{{ t$('custom.footer.privacy') }}</router-link>
            </li>
            <li>
              <router-link :to="{ name: 'CookiePolicyExt' }">{{ t$('custom.footer.cookiePolicy') }}</router-link>
            </li>
            <li>
              <dv-button variant="link" class="dv-footer__inline" @click="openPreferences">{{
                t$('custom.footer.manageCookies')
              }}</dv-button>
            </li>
          </ul>
        </nav>
        <div class="dv-footer__column">
          <h2 class="dv-footer__title">{{ t$('custom.footer.contact') }}</h2>
          <ul>
            <li>
              <router-link :to="{ name: 'Home', hash: '#contact' }">{{ t$('custom.footer.contactLink') }}</router-link>
            </li>
            <li class="dv-footer__text">{{ t$('custom.home.contact.location') }}</li>
          </ul>
        </div>
      </div>

      <div class="dv-footer__mast" aria-hidden="true">
        <img
          src="/content/images/logo-app-64.png"
          srcset="/content/images/logo-app-64.png 1x, /content/images/logo-app.png 3x"
          width="64"
          height="64"
          alt=""
        />
        <p class="dv-footer__wordmark">Devalgas</p>
      </div>

      <div class="dv-footer__base">
        <p class="dv-num">© {{ year }} {{ t$('custom.footer.rights') }}</p>
        <router-link v-if="authenticated" to="/article" class="dv-footer__admin">{{ t$('custom.footer.admin') }}</router-link>
        <dv-button v-else variant="link" class="dv-footer__admin" @click="showLogin">{{ t$('custom.footer.admin') }}</dv-button>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" src="./site-footer-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-footer {
  margin-top: var(--space-section);
  padding-block: var(--space-8) var(--space-5);
  border-top: var(--rule-hair) solid var(--color-ink-2);
  background: var(--color-paper);
  overflow: clip;

  a {
    color: var(--color-ink-2);
    text-decoration: none;
  }

  a:hover {
    color: var(--color-ink);
    text-decoration: underline;
    text-decoration-color: var(--color-accent);
  }
}

.dv-public .dv-footer__columns {
  display: grid;
  gap: var(--space-7);

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  ul {
    display: grid;
    gap: var(--space-1);
    list-style: none;
  }

  li > a,
  li > .dv-button {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
  }
}

.dv-public .dv-footer__title {
  margin-bottom: var(--space-3);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0;
}

.dv-public .dv-footer .dv-footer__inline {
  min-height: 2.75rem;
  color: var(--color-ink-2);
  font-size: inherit;
  font-weight: 400;
  text-decoration: none;

  &:hover {
    color: var(--color-ink);
    text-decoration: underline;
  }
}

.dv-public .dv-footer__text {
  padding-block: var(--space-3);
  max-width: 28ch;
}

.dv-public .dv-footer__mast {
  display: flex;
  align-items: flex-end;
  gap: var(--space-5);
  margin-top: var(--space-9);

  img {
    flex: none;
    width: clamp(2.5rem, 6vw, 4rem);
    height: auto;
    margin-bottom: 0.18em;
  }
}

.dv-public .dv-footer__wordmark {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: clamp(4rem, 17vw, 15rem);
  letter-spacing: -0.035em;
  line-height: 0.82;
  white-space: nowrap;
  padding-bottom: 0.22em; /* room for the descender of the g */
}

.dv-public .dv-footer__base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  margin-top: var(--space-6);
  padding-top: var(--space-4);
  border-top: var(--rule-hair) solid var(--color-rule);
  font-size: var(--text-sm);
}

.dv-public .dv-footer .dv-footer__admin {
  min-height: 2.75rem;
  color: var(--color-ink-2);
  font-size: var(--text-sm);
}
</style>
