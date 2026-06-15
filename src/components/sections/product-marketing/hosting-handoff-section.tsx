import { Container } from "../../layout/container";
import { cn } from "../../../lib/cn";
import { ProductMarketingSectionHead } from "./product-marketing-section-head";
import type {
  HostingHandoffFile,
  ProductMarketingSectionHead as ProductMarketingSectionHeadType,
} from "./product-marketing.types";

export type HostingHandoffSectionProps = ProductMarketingSectionHeadType & {
  packageFiles: HostingHandoffFile[];
  id?: string;
  className?: string;
};

/** Ownership / host-elsewhere block with example export-ready file list. */
export function HostingHandoffSection({
  kicker,
  title,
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
      <Container size="marketing">
        <div className="af-marketing-ownership grid gap-7 p-[clamp(24px,4vw,42px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(340px,1.1fr)] lg:items-stretch">
          <ProductMarketingSectionHead
            kicker={kicker}
            title={title}
            description={description}
            titleId={titleId}
            layout="stack"
          />

          <div
            className="grid gap-3 content-center"
            aria-label="Example export-ready file package"
          >
            {packageFiles.map((file) => (
              <div key={file.name} className="af-marketing-code-file">
                <strong className="text-[15px] tracking-[0.01em]">
                  {file.name}
                </strong>
                <span>{file.description}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
