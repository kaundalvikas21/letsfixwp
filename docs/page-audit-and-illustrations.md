# LetsFixWP page audit and homepage illustration plan

## Decisions before release

| Priority | Where | Evidence and action |
|---|---|---|
| Blocking | Contact, free site check and chat fallback | Booking can produce a ticket to copy with no confirmed recipient. The lead delivery flag is false. Configure the receiving inbox or booking service and complete a test request from an error guide through receipt. |
| High | Homepage and guarantee | The homepage presents a 14-day guarantee while the guarantee configuration explicitly marks the offer as a placeholder. Confirm coverage and the claim process before publishing the promise. |
| High | Terms, privacy, pricing and service promises | The legal routes render pending content with legacy mode off. The release check lists 28 outstanding confirmations, including rates, response times and testimonials. Resolve the items behind each published promise and run the strict production build. |
| Medium | Syntax-error guide | At 390px the document is wider than the viewport. The first symptom contains a long theme file path. Wrap long tokens inside the symptom column and retest at 320px and 390px. |
| Medium | Case studies | The page explains the write-up format and says none are published. Publish one permissioned repair with its initial symptom, intervention and observed result before using this page as proof. |

## How the page families work

- **Emergency triage.** The homepage puts a recognizable symptom before the repair process. The four-panel interaction already supplies names, causes and a booking action. The previous images totalled 11,037,206 source bytes. Each graphic shared space with an opaque caption that could obscure the image's own labels.
- **Guides and services.** Guides separate symptoms, causes and safe checks. Their contextual booking links carry the guide and service forward. Service pages show deliverables and related errors. Keeping the symptom vocabulary identical across the homepage and guides helps visitors recognize their own case.
- **Hubs and cities.** Hub pages narrow a broad problem to a service. City pages lead to project enquiries with local needs and related services. The booking destination in the inventory shows where that context is preserved.
- **Comparisons and pricing.** Comparisons help a reader choose, then lead to general contact. Passing the comparison topic into the enquiry would spare the visitor from restating it. Pricing explains how work is quoted while price data awaits confirmation.
- **About and case studies.** The About page explains the working relationship. Case studies currently describe the evidence a visitor can expect in a future write-up. These pages answer different trust questions.
- **Utility pages.** Preview is a noindex internal chooser. The missing-page view provides a recovery screen. The legal placeholders are release dependencies.

## Illustration plan and implementation

Use one visual cue per symptom, with real HTML for the literal error. Compose for the open panel first. Allocate a separate illustration area above the caption, fit the entire scene into it, and keep the existing icons to identify collapsed panels. All four drawings share a 480 × 224 viewBox and the site's charcoal, warm white and ember palette. There is no text embedded in the paths.

| Panel | Recognition cue | Reason |
|---|---|---|
| White screen | Blank white browser canvas, dark chrome, one cursor | The missing content is itself the symptom. The frame distinguishes it from an unloaded illustration. |
| Critical error | Execution trace ending in an ember stop marker, inactive lines below | Shows a fatal interruption. The visible WordPress message identifies the symptom without asking visitors to read code. |
| Database error | A site and a database cylinder separated by a disconnected cable | Shows the failed connection while leaving its cause open. Credentials, outages and server limits can all produce it. |
| Deceptive site | A warning shield in front of a dimmed web page | Places the interruption at the browser boundary, before the visitor reaches the site. |

## Route inventory

Chromium rendered the 98 prerendered pages and the missing-page view from the webpack build at 1440 × 900 and 390 × 844. The dynamic contact route was also rendered with a critical-error service and syntax-error guide selected, then checked at both widths. Each rendered row checks heading count, meta description, canonical path (except 404), missing image alt attributes, internal page destinations inside main, and document-level horizontal overflow. “Clear” applies to those checks. This is a local artifact audit. It does not establish field performance, delivery, contrast compliance, assistive-technology behavior or live HTTP responses.

| Route | Main heading | Booking context or next destination | Checks |
|---|---|---|---|
| `/` | Broken WordPress? Back online today. | malware-removal | Clear |
| `/about` | About LetsFixWP | General contact | Clear |
| `/audit-missing-route/` | This page is broken | General contact | Clear |
| `/case-studies` | Case studies | General contact | Clear |
| `/compare` | Comparisons | General contact | Clear |
| `/compare/care-plan-vs-pay-as-you-go-support` | Monthly care planvsPay-as-you-go support hours | General contact | Clear |
| `/compare/woocommerce-vs-shopify` | WooCommercevsShopify | General contact | Clear |
| `/compare/wordpress-vs-wix` | WordPressvsWix | General contact | Clear |
| `/free-site-check` | Free WordPress site check | — | Clear |
| `/guides` | Knowledge Base | General contact | Clear |
| `/guides/500-internal-server-error` | Fix the 500 internal server error in WordPress | server-errors + guide retained | Clear |
| `/guides/502-bad-gateway` | Fix the 502 bad gateway error in WordPress | server-errors + guide retained | Clear |
| `/guides/503-service-unavailable` | Fix the 503 service unavailable error in WordPress | server-errors + guide retained | Clear |
| `/guides/core-web-vitals-failing` | Fix failing Core Web Vitals on WordPress | speed-optimization + guide retained | Clear |
| `/guides/critical-error-on-this-website` | Fix "There has been a critical error on this website" | critical-error + guide retained | Clear |
| `/guides/error-establishing-database-connection` | Fix "Error establishing a database connection" in WordPress | database-connection-error + guide retained | Clear |
| `/guides/failed-core-update` | Fix a failed WordPress core update | update-php-errors + guide retained | Clear |
| `/guides/google-deceptive-site-warning` | Remove the Google "Deceptive site ahead" warning | blacklist-removal + guide retained | Clear |
| `/guides/high-server-load` | Fix high server load on a WordPress site | speed-optimization + guide retained | Clear |
| `/guides/http-error-uploading-images` | Fix the HTTP error when uploading images to WordPress | server-errors + guide retained | Clear |
| `/guides/japanese-keyword-spam-hack` | Fix the Japanese keyword spam hack | seo-spam-cleanup + guide retained | Clear |
| `/guides/locked-out-of-wp-admin` | Get back into a locked WordPress admin | login-redirect-issues + guide retained | Clear |
| `/guides/login-redirect-loop` | Fix the WordPress login redirect loop | login-redirect-issues + guide retained | Clear |
| `/guides/memory-exhausted-error` | Fix the WordPress memory exhausted error | critical-error + guide retained | Clear |
| `/guides/migration-failed` | Fix a failed WordPress migration | site-recovery + guide retained | Clear |
| `/guides/mixed-content-ssl-errors` | Fix mixed content and SSL errors on WordPress | hosting-migration + guide retained | Clear |
| `/guides/page-builder-layout-broken` | Fix a broken Elementor, Divi or WPBakery layout | elementor-issues + guide retained | Clear |
| `/guides/password-reset-not-working` | Fix WordPress password reset not working | login-redirect-issues + guide retained | Clear |
| `/guides/payment-gateway-errors` | Fix WooCommerce payment gateway errors | woocommerce-fixes + guide retained | Clear |
| `/guides/php-fatal-error` | Fix a PHP fatal error in WordPress | critical-error + guide retained | Clear |
| `/guides/php-upgrade-broke-site` | Fix a WordPress site broken by a PHP upgrade | update-php-errors + guide retained | Clear |
| `/guides/plugin-conflict` | Fix a broken WordPress plugin or plugin conflict | plugin-theme-conflict + guide retained | Clear |
| `/guides/posts-returning-404` | Fix WordPress posts and pages returning 404 | site-recovery + guide retained | Clear |
| `/guides/redirect-hack` | Fix the WordPress redirect hack | malware-removal + guide retained | Clear |
| `/guides/restore-from-backup` | Restore a WordPress site from backup | site-recovery + guide retained | Clear |
| `/guides/site-down-after-update` | Fix a WordPress site that went down after an update | emergency + guide retained | Clear |
| `/guides/slow-wordpress-site` | Fix a slow WordPress site | speed-optimization + guide retained | Clear |
| `/guides/stuck-in-maintenance-mode` | Fix WordPress stuck in maintenance mode | emergency + guide retained | Clear |
| `/guides/syntax-error` | Fix a WordPress parse or syntax error | critical-error + guide retained | Horizontal overflow at 390px |
| `/guides/theme-broken` | Fix a broken WordPress theme | plugin-theme-conflict + guide retained | Clear |
| `/guides/too-many-redirects` | Fix too many redirects on WordPress | login-redirect-issues + guide retained | Clear |
| `/guides/unknown-admin-users` | Remove unknown admin users from WordPress | malware-removal + guide retained | Clear |
| `/guides/white-screen-of-death` | Fix the WordPress white screen of death | white-screen + guide retained | Clear |
| `/guides/woocommerce-checkout-not-working` | Fix a WooCommerce checkout that is not working | woocommerce-fixes + guide retained | Clear |
| `/guides/woocommerce-emails-not-sending` | Fix WooCommerce emails that are not sending | email-not-sending + guide retained | Clear |
| `/guides/wordpress-hacked` | Fix a hacked WordPress site | malware-removal + guide retained | Clear |
| `/guides/wordpress-not-sending-email` | Fix WordPress not sending email | email-not-sending + guide retained | Clear |
| `/legal/guarantee` | Our 14-day guarantee | General contact | Clear |
| `/legal/privacy` | Privacy Policy | General contact | Clear |
| `/legal/terms` | Terms of Service | General contact | Clear |
| `/preview` | Design variations | — | Clear |
| `/pricing` | Fixed price, agreed before work starts | emergency | Clear |
| `/woocommerce` | WooCommerce | project enquiry, general | Clear |
| `/woocommerce/development` | WooCommerce store development | project enquiry, woocommerce-development | Clear |
| `/woocommerce/fixes` | Fix WooCommerce checkout, payment and order problems | woocommerce-fixes | Clear |
| `/woocommerce/payment-gateway-gst` | Indian payment gateways and GST setup for WooCommerce | project enquiry, payment-gateway-gst | Clear |
| `/woocommerce/shopify-migration` | Move your store from Shopify to WooCommerce | project enquiry, shopify-migration | Clear |
| `/wordpress-development` | WordPress Development | project enquiry, general | Clear |
| `/wordpress-development/cities` | WordPress development by city | project enquiry, general | Clear |
| `/wordpress-development/cities/ahmedabad` | WordPress development in Ahmedabad | project enquiry, woocommerce-development | Clear |
| `/wordpress-development/cities/bengaluru` | WordPress development in Bengaluru | project enquiry, custom-theme | Clear |
| `/wordpress-development/cities/chennai` | WordPress development in Chennai | project enquiry, website-design | Clear |
| `/wordpress-development/cities/delhi-ncr` | WordPress development in Delhi NCR | project enquiry, website-design | Clear |
| `/wordpress-development/cities/hyderabad` | WordPress development in Hyderabad | project enquiry, custom-theme | Clear |
| `/wordpress-development/cities/kolkata` | WordPress development in Kolkata | project enquiry, website-design | Clear |
| `/wordpress-development/cities/mumbai` | WordPress development in Mumbai | project enquiry, woocommerce-development | Clear |
| `/wordpress-development/cities/pune` | WordPress development in Pune | project enquiry, website-design | Clear |
| `/wordpress-development/custom-plugin` | Custom WordPress plugin development | project enquiry, custom-plugin | Clear |
| `/wordpress-development/custom-theme` | Custom WordPress theme development | project enquiry, custom-theme | Clear |
| `/wordpress-development/hire-developer` | Hire a dedicated WordPress developer | project enquiry, hire-developer | Clear |
| `/wordpress-development/redesign` | Redesign your WordPress website without losing traffic | project enquiry, redesign | Clear |
| `/wordpress-development/seo-services` | Technical and on-page SEO for WordPress sites | project enquiry, seo-services | Clear |
| `/wordpress-development/website-design` | WordPress website design for businesses | project enquiry, website-design | Clear |
| `/wordpress-fix` | WordPress Fixes & Error Resolution | General contact | Clear |
| `/wordpress-fix/critical-error` | The WordPress critical error, fixed by an engineer | critical-error | Clear |
| `/wordpress-fix/database-connection-error` | Database connection errors, fixed by an engineer | database-connection-error | Clear |
| `/wordpress-fix/elementor-issues` | Fix Elementor and page builder problems | elementor-issues | Clear |
| `/wordpress-fix/email-not-sending` | Fix WordPress and WooCommerce emails that do not arrive | email-not-sending | Clear |
| `/wordpress-fix/emergency` | Emergency fix for a WordPress site that is down | emergency | Clear |
| `/wordpress-fix/login-redirect-issues` | Fix WordPress login loops, lockouts and redirect errors | login-redirect-issues | Clear |
| `/wordpress-fix/plugin-theme-conflict` | Fix WordPress plugin and theme conflicts | plugin-theme-conflict | Clear |
| `/wordpress-fix/server-errors` | Fix 500, 502 and 503 errors on WordPress | server-errors | Clear |
| `/wordpress-fix/site-recovery` | Recover a broken WordPress site after a failed migration or restore | site-recovery | Clear |
| `/wordpress-fix/update-php-errors` | Fix WordPress after a PHP upgrade or failed core update | update-php-errors | Clear |
| `/wordpress-fix/white-screen` | The WordPress white screen of death, fixed by an engineer | white-screen | Clear |
| `/wordpress-maintenance` | WordPress Maintenance & Care Plans | /wordpress-maintenance/care-plans/ | Clear |
| `/wordpress-maintenance/care-plans` | WordPress care plans that keep your site updated, backed up and watched | /wordpress-maintenance/ | Clear |
| `/wordpress-maintenance/support-hours` | Pay-as-you-go WordPress support hours | /wordpress-maintenance/ | Clear |
| `/wordpress-maintenance/white-label` | White-label WordPress support your agency can put its own name on | project enquiry, white-label | Clear |
| `/wordpress-maintenance/woocommerce` | WooCommerce maintenance for stores that cannot afford a broken checkout | /wordpress-maintenance/ | Clear |
| `/wordpress-performance-migration` | Performance & Migration | project enquiry, general | Clear |
| `/wordpress-performance-migration/hosting-migration` | Move your WordPress site to a new host or server | project enquiry, hosting-migration | Clear |
| `/wordpress-performance-migration/platform-migration` | Move from Wix, Squarespace or Blogger to WordPress | project enquiry, platform-migration | Clear |
| `/wordpress-performance-migration/speed-optimization` | WordPress speed optimization based on measurement, not guesswork | project enquiry, speed-optimization | Clear |
| `/wordpress-security` | WordPress Security | General contact | Clear |
| `/wordpress-security/audit-hardening` | WordPress security audit and hardening | project enquiry, audit-hardening | Clear |
| `/wordpress-security/blacklist-removal` | Remove Google and browser warnings from your WordPress site | blacklist-removal | Clear |
| `/wordpress-security/malware-removal` | Clean up a hacked WordPress site | malware-removal | Clear |
| `/wordpress-security/seo-spam-cleanup` | Clean SEO spam and the Japanese keyword hack from WordPress | seo-spam-cleanup | Clear |
| `/contact/` | Tell us what your site is doing | Fix and project flows accept service, guide and URL parameters | Layout clear. Delivery blocker above. |
