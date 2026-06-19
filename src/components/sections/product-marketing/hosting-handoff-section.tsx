import { Container } from "../../layout/container";
import { cn } from "../../../lib/cn";
import type {
  HostingHandoffFile,
} from "./product-marketing.types";

export type HostingHandoffSectionProps = {
  kicker?: string;
  title: string;
  /** When set, renders an explicit line break between the two strings (mirrors HTML `<br />`). */
  titleLines?: readonly [string, string];
  description?: string;
  packageFiles: HostingHandoffFile[];
  id?: string;
  className?: string;
};

/** Ownership / host-elsewhere block with example export-ready file list. */
export function HostingHandoffSection({
  kicker,
  title,
  titleLines,
  description,
  packageFiles,
  id = "hosting-handoff",
  className,
}: HostingHandoffSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      className={cn("af-marketing-section bg-background", className)}
      id={id}
      aria-labelledby={titleId}
    >
      <Container size="marketing" className="af-marketing-container-centered">
        <div className="af-marketing-ownership">
          <div className="af-marketing-ownership-copy">
            {kicker ? (
              <p className="af-marketing-ownership-kicker">{kicker}</p>
            ) : null}
            <h2 id={titleId} className="af-marketing-ownership-title">
              {titleLines ? (
                <>
                  <span className="af-marketing-ownership-title-line">
                    {titleLines[0]}
                  </span>
                  <span className="af-marketing-ownership-title-line">
                    {titleLines[1]}
                  </span>
                </>
              ) : (
                title
              )}
            </h2>
            {description ? (
              <p className="af-marketing-ownership-description">{description}</p>
            ) : null}
          </div>

          <div
            className="af-marketing-code-pack"
            aria-label="Hosting handoff file pack"
          >
            {packageFiles.map((file) => (
              <div key={file.name} className="af-marketing-code-file">
                <strong>{file.name}</strong>
                <span>{file.description}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
