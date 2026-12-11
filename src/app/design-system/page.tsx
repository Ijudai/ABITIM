import type { Metadata } from "next";
import { ArrowRight, Menu, Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconButton } from "@/components/ui/IconButton";
import { Input } from "@/components/ui/Input";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
  openGraph: { images: [] },
};

function Block({
  id,
  title,
  description,
  children,
}: {
  id?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-8 flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-subheading">{title}</h2>
        {description ? (
          <p className="max-w-prose text-small text-ink-muted">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xs border border-line bg-white p-6">{children}</div>
  );
}

export default function DesignSystemPage() {
  return (
    <>
      <div className="border-b border-line bg-surface py-section-sm">
        <Container className="flex flex-col gap-4">
          <Eyebrow>Internal · temporary</Eyebrow>
          <h1 className="max-w-prose text-page">Component library</h1>
          <p className="max-w-prose text-body text-ink-muted">
            Showcase for the reusable UI components in src/components/ui. This
            route is not linked from public navigation and will be removed once
            real pages consume the components. No business content appears here.
          </p>
        </Container>
      </div>

      <div className="py-section-sm">
        <Container className="flex flex-col gap-14">
          <Block
            id="buttons"
            title="Buttons"
            description="Primary, secondary, accent, inverse and text variants with three sizes, icons, loading and disabled states. The inverse variant is for charcoal surfaces. Href renders a navigation link; no href renders a native button."
          >
            <Panel>
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="accent">Accent</Button>
                  <Button variant="inverse">Inverse</Button>
                  <Button variant="text">Text button</Button>
                </div>

                <div className="flex flex-wrap items-center gap-3 rounded-xs bg-charcoal p-4">
                  <Button variant="inverse">Inverse on charcoal</Button>
                  <p className="text-small text-sand">Ivory action for dark surfaces</p>
                </div>

                <Divider />

                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                  <Button variant="text">Text</Button>
                </div>

                <Divider />

                <div className="flex flex-wrap items-center gap-3">
                  <Button leadingIcon={<Plus aria-hidden="true" />}>
                    Leading icon
                  </Button>
                  <Button
                    variant="secondary"
                    trailingIcon={<ArrowRight aria-hidden="true" />}
                  >
                    Trailing icon
                  </Button>
                  <Button disabled>Disabled</Button>
                  <Button loading>Loading</Button>
                  <Button variant="secondary" loading>
                    Saving
                  </Button>
                </div>

                <Divider />

                <div className="flex max-w-sm flex-col gap-3">
                  <Button fullWidth>Full width</Button>
                  <Button
                    href="#form-fields"
                    variant="secondary"
                    trailingIcon={<ArrowRight aria-hidden="true" />}
                  >
                    Link button
                  </Button>
                </div>
              </div>
            </Panel>
          </Block>

          <Block
            id="containers"
            title="Containers"
            description="Three max widths share the same responsive gutter. Content (72rem) is the default; wide is 90rem; narrow is 48rem. Below those widths the containers converge on the available page width."
          >
            <div className="flex flex-col gap-4">
              {(["content", "wide", "narrow"] as const).map((width) => (
                <div key={width} className="rounded-xs border border-line bg-white p-2">
                  <Container width={width}>
                    <div className="rounded-xs bg-surface px-4 py-3">
                      <p className="text-label uppercase text-ink-muted">
                        width=&quot;{width}&quot;
                      </p>
                      <p className="text-small text-charcoal">
                        This box is constrained by the container width.
                      </p>
                    </div>
                  </Container>
                </div>
              ))}
            </div>
          </Block>

          <Block
            id="headings"
            title="Section headings"
            description="Eyebrow, title and optional description. Sizes map to the subheading, section and page type tokens; alignment switches to centred."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Panel>
                <SectionHeading
                  as="h3"
                  size="sm"
                  eyebrow="Small"
                  eyebrowTone="muted"
                  title="Small section heading"
                  description="Supporting description sits below the title with muted body colour."
                />
              </Panel>
              <Panel>
                <SectionHeading
                  as="h3"
                  size="md"
                  eyebrow="Centre"
                  title="Centred section heading"
                  description="The title and description centre together within the available space."
                  align="center"
                />
              </Panel>
              <div className="md:col-span-2">
                <Panel>
                  <SectionHeading
                    as="h3"
                    size="lg"
                    eyebrow="Large"
                    title="Large section heading"
                  />
                </Panel>
              </div>
            </div>
          </Block>

          <Block
            id="eyebrow-divider"
            title="Eyebrow and divider"
            description="Eyebrows are uppercase labels in walnut, muted or sand tones. Dividers are hairline separators."
          >
            <Panel>
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-6">
                  <Eyebrow tone="walnut">Walnut eyebrow</Eyebrow>
                  <Eyebrow tone="muted">Muted eyebrow</Eyebrow>
                  <Eyebrow as="span" tone="walnut">
                    Span eyebrow
                  </Eyebrow>
                </div>
                <div className="rounded-xs bg-charcoal px-4 py-3">
                  <Eyebrow tone="sand">Sand eyebrow on charcoal</Eyebrow>
                </div>
                <Divider />
                <div className="flex h-12 items-center gap-4">
                  <span className="text-small">Left</span>
                  <Divider orientation="vertical" />
                  <span className="text-small">Right</span>
                </div>
              </div>
            </Panel>
          </Block>

          <Block
            id="icon-buttons"
            title="Icon buttons"
            description="Icon-only controls require an accessible label. Touch targets are 44 px minimum."
          >
            <Panel>
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  <IconButton
                    label="Open menu"
                    icon={<Menu aria-hidden="true" />}
                  />
                  <IconButton
                    label="Search"
                    variant="solid"
                    icon={<Search aria-hidden="true" />}
                  />
                  <IconButton
                    label="Close"
                    variant="outline"
                    icon={<X aria-hidden="true" />}
                  />
                  <IconButton label="Disabled action" disabled icon={<Plus aria-hidden="true" />} />
                </div>
                <Divider />
                <div className="flex flex-wrap items-center gap-3">
                  <IconButton
                    size="sm"
                    label="Small icon button"
                    icon={<Plus aria-hidden="true" />}
                  />
                  <IconButton
                    size="md"
                    label="Medium icon button"
                    icon={<Plus aria-hidden="true" />}
                  />
                </div>
              </div>
            </Panel>
          </Block>

          <Block
            id="form-fields"
            title="Form fields"
            description="Labels, helper text, errors and required state are associated programmatically. Fields are presentational here — no submission is wired."
          >
            <Panel>
              <div className="grid gap-6 md:grid-cols-2">
                <Input
                  id="demo-name"
                  label="Full name"
                  placeholder="Enter full name"
                  helperText="Helper text appears below the field."
                  required
                />
                <Input
                  id="demo-email"
                  type="email"
                  label="Email address"
                  placeholder="name@example.com"
                  defaultValue="not-an-email"
                  error="Enter a valid email address."
                />
                <Input
                  id="demo-disabled"
                  label="Disabled field"
                  defaultValue="Unavailable"
                  helperText="This field is disabled."
                  disabled
                />
                <Select
                  id="demo-category"
                  label="Category"
                  placeholder="Select a category"
                  helperText="The placeholder option is optional."
                  options={[
                    { value: "option-a", label: "Option A" },
                    { value: "option-b", label: "Option B" },
                    { value: "option-c", label: "Option C", disabled: true },
                  ]}
                />
                <Select
                  id="demo-select-error"
                  label="Required select"
                  placeholder="Choose one"
                  required
                  error="Choose an option to continue."
                  options={[
                    { value: "option-a", label: "Option A" },
                    { value: "option-b", label: "Option B" },
                  ]}
                />
                <Textarea
                  id="demo-notes"
                  label="Notes"
                  placeholder="Enter notes"
                  helperText="Resizes vertically."
                />
                <div className="md:col-span-2">
                  <Textarea
                    id="demo-notes-disabled"
                    label="Disabled textarea"
                    defaultValue="Disabled content"
                    disabled
                  />
                </div>
              </div>
            </Panel>
          </Block>
        </Container>
      </div>

      <div className="border-t border-line py-section-sm">
        <Container>
          <p className="text-small text-ink-muted">
            Design system showcase — internal QA only.
          </p>
        </Container>
      </div>
    </>
  );
}
