import { TextLink } from "@/components/ui/TextLink";
import { siteConfig } from "@/config/site";

export function ContactLinks() {
  const { links } = siteConfig;

  return (
    <nav aria-label="Contact">
      <p>
        Text me on{" "}
        <TextLink external href={links.instagram}>
          Instagram
        </TextLink>
        , <TextLink href={`mailto:${links.email}`}>mail me</TextLink> or see my
        work on{" "}
        <TextLink external href={links.github}>
          GitHub
        </TextLink>
      </p>
    </nav>
  );
}
