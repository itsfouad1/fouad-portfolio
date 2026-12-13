## Instagram episode synchronization

Vercel runs the synchronization daily at 06:00 UTC. Add a caption title and
#فكر_فيها to an Instagram Reel on @itsfouad1. For bilingual titles, place the
Arabic and English title on separate lines before the description. Synced
episodes appear in the public portfolio. A manually managed episode with the
same Reel link takes precedence.

Use a professional Instagram account and Meta's Instagram API with Instagram
Login. Authorize @itsfouad1 for your Meta app with instagram_business_basic and
use a long-lived Instagram user access token. In the Vercel project's Production
environment, add INSTAGRAM_ACCESS_TOKEN and a random CRON_SECRET (32 or more
characters), then deploy. Leave the existing Supabase variables and the
portfolio-media bucket in place. Keep credentials in Vercel's secret store.
Refresh or replace the Meta token before it expires and redeploy after changing
the variable.

Check the scheduled invocation in Vercel's Cron Jobs and Logs. The route returns
counts for newly added episodes and optional cover results. Credentials are not
required to run the local unit tests.
