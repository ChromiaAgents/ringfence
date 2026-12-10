// Privacy policy: what Ringfence keeps, what goes to which provider, and how to have it deleted.
import { createFileRoute } from '@tanstack/react-router';
import { SiteFooter, TopBar, seo } from '../ui';

export const Route = createFileRoute('/privacy')({
  head: () => ({ meta: seo({ title: 'Privacy policy', description: 'What Ringfence, operated by TAN LI HO, keeps and shares.', path: '/privacy' }) }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <main className="app pg">
        <TopBar />
        <h1>Privacy policy</h1>
        <p>Ringfence (ringfence.evalengine.ai) is operated by <b>TAN LI HO</b>, Malaysia. Contact: <a href="mailto:tan.li.ho@chromaway.com">tan.li.ho@chromaway.com</a>.</p>
        <h2>What we keep</h2>
        <p>Your phone number, call transcripts, the actions you ask for and their NEAR transactions. Transactions on NEAR mainnet are public and cannot be deleted.</p>
        <h2>Who processes it</h2>
        <p>Speech-to-text and the AI model run on NEAR AI Cloud. The spoken voice is made by Cartesia. WhatsApp calls and messages go through Meta. We do not sell your data or use it for ads.</p>
        <h2>Deletion</h2>
        <p>Email us from your number's WhatsApp or the address above and we delete your stored number and transcripts within 30 days.</p>
      </main>
      <SiteFooter />
    </>
  );
}
