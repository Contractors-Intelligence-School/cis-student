import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { IApplicationActionLink } from "./iapplication-action-link";

describe("IApplicationActionLink", () => {
  it("renders a same-tab link for a student-owned action", () => {
    const html = renderToStaticMarkup(
      <IApplicationActionLink
        action={{
          code: "SCHEDULE_EXAMS",
          owner: "STUDENT",
          title: "Schedule the required exams",
          url: "https://apps.contractorsischool.com/?packetId=application-1",
        }}
      />,
    );

    expect(html).toContain(
      'href="https://apps.contractorsischool.com/?packetId=application-1"',
    );
    expect(html).toContain("Continue in AI Forms");
    expect(html).not.toContain('target="_blank"');
  });

  it("does not link CIS-owned work", () => {
    const html = renderToStaticMarkup(
      <IApplicationActionLink
        action={{
          code: "INTERNAL_REVIEW",
          owner: "CIS",
          title: "Application review is in progress",
          url: "https://unexpected.example.test",
        }}
      />,
    );

    expect(html).toBe("");
  });
});
