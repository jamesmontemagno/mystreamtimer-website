import { storeLinks } from "../content/siteContent";

export function PrivacyPage() {
  return (
    <div className="page-stack">
      <section className="section-header" aria-labelledby="privacy-title">
        <p className="eyebrow">Legal</p>
        <h1 id="privacy-title">Privacy policy</h1>
        <p className="muted small">Last updated: December 31, 2026</p>
        <p className="lede">
          Refractored LLC respects your privacy. This policy describes how information is
          handled when using My Stream Timer, the Stream Deck plugin, and this website.
          It supplements the full{" "}
          <a
            href="https://www.refractored.com/about#privacy-policy"
            target="_blank"
            rel="noreferrer"
          >
            Refractored LLC privacy policy
          </a>{" "}
          and{" "}
          <a href="https://www.refractored.com/terms" target="_blank" rel="noreferrer">
            terms of use
          </a>
          .
        </p>
      </section>

      <section className="panel prose">
        <h2>Collected data</h2>
        <p>
          My Stream Timer does not collect personal data from users and does not include
          usage analytics. Timer output files are written only to the folder you choose
          on your own computer.
        </p>

        <h2 id="crash-reporting">Crash reporting</h2>
        <p>
          The Windows and macOS apps use{" "}
          <a href="https://sentry.io" target="_blank" rel="noreferrer">
            Sentry
          </a>{" "}
          to report crashes, hangs, and unexpected errors so we can diagnose and fix
          problems. When one occurs, the app sends a report containing:
        </p>
        <ul>
          <li>a predefined error category and error code</li>
          <li>a stack trace from the app and system frameworks</li>
          <li>the app version, operating system version, and CPU architecture</li>
          <li>fixed diagnostic labels, such as the startup phase or app component</li>
        </ul>
        <p>
          Reports are sanitized on your device before they are sent. They do not include
          raw error messages, timer titles or content, file paths you choose, usernames,
          or usage analytics. The apps also tell Sentry not to attach personal identifiers,
          such as your IP address, to reports. We do not use Sentry to track users or for
          advertising.
        </p>
        <p>
          Crash reporting is on by default. You can turn it off at any time in{" "}
          <strong>Settings › Privacy › Send crash reports</strong>; the change takes
          effect immediately and any queued reports are discarded. Reports are handled
          under{" "}
          <a href="https://sentry.io/privacy/" target="_blank" rel="noreferrer">
            Sentry&apos;s privacy policy
          </a>
          .
        </p>

        <h2>Data shared with third parties</h2>
        <p>
          My Stream Timer does not sell or share personal data with third parties. Apart
          from store purchases (below), the only app data sent off your device is the
          crash reporting described above.
        </p>

        <h2>Purchases</h2>
        <p>
          Pro purchases and subscriptions are processed by Apple or Microsoft through
          their stores. Refractored LLC does not receive your payment details.
        </p>

        <h2>Your consent</h2>
        <p>By using the app or this website, you consent to this privacy policy.</p>

        <h2>Policy updates</h2>
        <p>
          This policy may be updated over time. Continued use after updates implies
          acceptance of the revised policy.
        </p>

        <h2>Full policy and terms</h2>
        <p>
          For the complete policy covering all Refractored LLC apps, including data
          retention, opt-out rights, and children&apos;s privacy, see the{" "}
          <a
            href="https://www.refractored.com/about#privacy-policy"
            target="_blank"
            rel="noreferrer"
          >
            Refractored LLC privacy policy
          </a>
          . Use of the apps is also governed by the{" "}
          <a href="https://www.refractored.com/terms" target="_blank" rel="noreferrer">
            Refractored LLC terms of use
          </a>
          .
        </p>

        <h2>Contact</h2>
        <p>
          Questions about privacy can be sent to{" "}
          <a href={storeLinks.supportEmail}>contact@refractored.com</a>.
        </p>
      </section>
    </div>
  );
}
