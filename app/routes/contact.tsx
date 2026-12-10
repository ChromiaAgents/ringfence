// Who runs Ringfence and how to reach them (also what Meta's business verification looks for).
import { createFileRoute } from '@tanstack/react-router';
import { SiteFooter, TopBar, seo } from '../ui';

export const Route = createFileRoute('/contact')({
  head: () => ({ meta: seo({ title: 'Contact Ringfence', description: 'Ringfence is operated by TAN LI HO.', path: '/contact' }) }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <main className="app pg">
        <TopBar />
        <h1>Contact</h1>
        <p>Ringfence is operated by <b>TAN LI HO</b>, Malaysia.</p>
        <p>Email: <a href="mailto:tan.li.ho@chromaway.com">tan.li.ho@chromaway.com</a></p>
        <p>Website: <a href="https://ringfence.evalengine.ai">ringfence.evalengine.ai</a></p>
        <p><a href="/privacy">Privacy policy</a></p>
      </main>
      <SiteFooter />
    </>
  );
}
