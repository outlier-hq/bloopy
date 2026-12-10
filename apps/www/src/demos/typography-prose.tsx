import { Prose } from "@/components/ui/typography";

/* Stands in for HTML that a Markdown renderer or a CMS returns. */
export const Demo = () => (
  <Prose asChild className="w-full max-w-xl">
    <article>
      <h2>Saying hello in French</h2>
      <p>
        French has two ways to say hello. Use <strong>bonjour</strong> during
        the day and <strong>bonsoir</strong> in the evening. Read more in{" "}
        <a href="#prose-greetings">the greetings guide</a>.
      </p>
      <h3 id="prose-greetings">Formal or casual</h3>
      <ul>
        <li>
          <code>bonjour</code> works with anyone.
        </li>
        <li>
          <code>salut</code> is for friends.
          <ul>
            <li>Never use it with your teacher.</li>
          </ul>
        </li>
      </ul>
      <ol>
        <li>Smile.</li>
        <li>Say the greeting.</li>
        <li>Add the person&apos;s name.</li>
      </ol>
      <blockquote>
        <p>Bonjour, Madame Dubois !</p>
      </blockquote>
      <pre>
        <code>{`greet("bonjour", { formal: true })`}</code>
      </pre>
      <table>
        <thead>
          <tr>
            <th>Time</th>
            <th>Greeting</th>
            <th>Reply</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Morning</td>
            <td>Bonjour</td>
            <td>Bonjour</td>
          </tr>
          <tr>
            <td>Evening</td>
            <td>Bonsoir</td>
            <td>Bonsoir</td>
          </tr>
        </tbody>
      </table>
      <hr />
      <p>
        Next up: <mark>saying goodbye</mark>.
      </p>
    </article>
  </Prose>
);
