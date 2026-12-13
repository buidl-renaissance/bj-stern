"use client";

import styled, { createGlobalStyle } from "styled-components";
import BlockMembers from "@/components/BlockMembers";
import type { BlockMember } from "@/lib/members";
import { ARTIST, BIOGRAPHY, PROFILE, WORKS, type Work } from "@/lib/published";

export default function Site({
  blockName,
  members,
}: {
  blockName: string;
  members: BlockMember[];
}) {
  return (
    <>
      <GlobalStyle />
      <Page>
        <Header>
          <Wordmark href="#top">
            {ARTIST}
            <Role>Fine Artist</Role>
          </Wordmark>
          <Nav aria-label="On this page">
            <a href="#works">Works</a>
            <a href="#biography">Biography</a>
            <a href="#studio">Studio</a>
          </Nav>
        </Header>

        <Main id="top">
          <Hero>
            <Eyebrow>Russell Industrial Center</Eyebrow>
            <HeroTitle>{ARTIST}</HeroTitle>
            <HeroRole>Fine Artist</HeroRole>
            <StudioLine>
              {PROFILE.building}, unit {PROFILE.unit}
              <span>{PROFILE.address}</span>
            </StudioLine>
          </Hero>

          <Section id="works">
            <SectionLabel>Works</SectionLabel>
            <SectionNote>Published on Arte Laguna World.</SectionNote>
            {WORKS.map((work, index) => (
              <WorkBlock key={work.id} work={work} index={index} />
            ))}
          </Section>

          <Bio id="biography">
            <SectionLabel>Biography</SectionLabel>
            <BioGrid>
              <figure>
                <img
                  src={PROFILE.image}
                  alt="BJ Stern profile image"
                  width={PROFILE.imageWidth}
                  height={PROFILE.imageHeight}
                />
                <figcaption>Profile image published on Arte Laguna World.</figcaption>
              </figure>
              <div>
                {BIOGRAPHY.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
                <Facts>
                  <div>
                    <dt>Lives and works</dt>
                    <dd>{PROFILE.livesAndWorks}</dd>
                  </div>
                  <div>
                    <dt>Born</dt>
                    <dd>
                      {PROFILE.bornIn}
                      <span>{PROFILE.dateOfBirth}</span>
                    </dd>
                  </div>
                </Facts>
                <Source href={PROFILE.biographyUrl}>Published biography on Arte Laguna World</Source>
              </div>
            </BioGrid>
          </Bio>

          <Studio id="studio">
            <SectionLabel>Studio</SectionLabel>
            <StudioName>{PROFILE.directoryName}</StudioName>
            <address>
              {PROFILE.place}
              <br />
              {PROFILE.building}, unit {PROFILE.unit}
              <br />
              {PROFILE.address}
            </address>
          </Studio>
        </Main>

        <Footer>
          <BlockMembers blockName={blockName} members={members} />
          <Colophon>
            {ARTIST}. Portraits and statements are the published record on Arte Laguna World. The
            studio line is the Russell Industrial Center directory listing.
          </Colophon>
        </Footer>
      </Page>
    </>
  );
}

function WorkBlock({ work, index }: { work: Work; index: number }) {
  return (
    <Piece id={work.id} $wide={work.wide}>
      <Figure>
        <img src={work.image} alt={work.alt} width={work.imageWidth} height={work.imageHeight} />
      </Figure>
      <Copy>
        <Index>0{index + 1}</Index>
        <h3>{work.title}</h3>
        {work.concept ? <Concept>{work.concept}</Concept> : null}
        <Meta>
          <span>{work.year}</span>
          <span>{work.technique}</span>
          <span>{work.material}</span>
          <span>{work.dimensions}</span>
          <span>{work.price}</span>
        </Meta>
        {work.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
        <Source href={work.sourceUrl}>Published on {work.sourceLabel}</Source>
      </Copy>
    </Piece>
  );
}

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background: #f6f1e8;
    color: #221816;
    font-family: var(--font-sans), "Avenir Next", "Segoe UI", sans-serif;
    font-size: 17px;
    line-height: 1.6;
  }
  img { max-width: 100%; height: auto; }
  a { color: inherit; }
  ::selection { background: #8d2c28; color: #f6f1e8; }
`;

const Page = styled.div`
  min-height: 100vh;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  padding: 14px 22px;
  background: rgba(246, 241, 232, 0.92);
  border-bottom: 1px solid rgba(141, 44, 40, 0.35);
  backdrop-filter: blur(10px);

  @media (max-width: 720px) {
    flex-wrap: wrap;
    padding: 12px 16px;
  }
`;

const Wordmark = styled.a`
  display: flex;
  align-items: baseline;
  gap: 10px;
  text-decoration: none;
  font-family: var(--font-serif), Georgia, serif;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  white-space: nowrap;
`;

const Role = styled.span`
  font-family: var(--font-sans), sans-serif;
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8d2c28;
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 14px 18px;

  @media (max-width: 720px) {
    width: 100%;
  }

  a {
    font-size: 0.78rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    text-decoration: none;
  }

  a:hover { color: #8d2c28; }

  a:focus-visible {
    outline: 2px solid #8d2c28;
    outline-offset: 4px;
  }
`;

const Main = styled.main`
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;

  @media (max-width: 720px) {
    width: min(1120px, calc(100% - 32px));
  }
`;

const Hero = styled.header`
  padding: 72px 0 28px;
  border-bottom: 1px solid rgba(34, 24, 22, 0.12);
`;

const Eyebrow = styled.p`
  margin: 0 0 18px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.72rem;
  color: #8d2c28;
`;

const HeroTitle = styled.h1`
  margin: 0;
  font-family: var(--font-serif), Georgia, serif;
  font-weight: 450;
  font-size: clamp(4.2rem, 12vw, 8.4rem);
  line-height: 0.86;
  letter-spacing: -0.045em;
`;

const HeroRole = styled.p`
  margin: 14px 0 0;
  font-size: 1.05rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const StudioLine = styled.p`
  margin: 22px 0 0;
  color: #6f655c;
  font-size: 0.95rem;

  span { display: block; }
`;

const Section = styled.section`
  padding: 64px 0 12px;
  scroll-margin-top: 88px;
`;

const SectionLabel = styled.h2`
  margin: 0;
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #8d2c28;
  font-weight: 650;
`;

const SectionNote = styled.p`
  margin: 10px 0 8px;
  color: #6f655c;
`;

const Piece = styled.article<{ $wide?: boolean }>`
  display: grid;
  gap: 28px;
  padding: 42px 0;
  scroll-margin-top: 88px;
  border-top: 1px solid rgba(34, 24, 22, 0.12);

  @media (min-width: 860px) {
    grid-template-columns: ${(p) => (p.$wide ? "1fr" : "minmax(0, 1.05fr) minmax(280px, 0.95fr)")};
    gap: 48px;
    align-items: start;
  }
`;

const Figure = styled.figure`
  margin: 0;
  background: #fff;
  border: 1px solid rgba(34, 24, 22, 0.08);

  img { display: block; width: 100%; }
`;

const Copy = styled.div`
  h3 {
    margin: 6px 0 0;
    font-family: var(--font-serif), Georgia, serif;
    font-weight: 500;
    font-size: clamp(2rem, 4vw, 3rem);
    letter-spacing: -0.03em;
    line-height: 1;
  }

  p {
    margin: 0 0 14px;
    max-width: 66ch;
  }
`;

const Index = styled.span`
  display: block;
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  color: #8d2c28;
`;

const Concept = styled.p`
  margin: 12px 0 0 !important;
  font-family: var(--font-serif), Georgia, serif;
  font-style: italic;
  font-size: 1.2rem;
`;

const Meta = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  margin: 16px 0 18px !important;
  color: #6f655c;
  font-size: 0.86rem;
  letter-spacing: 0.02em;

  span:not(:last-child)::after {
    content: "·";
    margin-left: 14px;
    color: #8d2c28;
  }
`;

const Source = styled.a`
  display: inline-block;
  margin-top: 6px;
  color: #8d2c28;
  font-size: 0.86rem;
  text-underline-offset: 3px;
`;

const Bio = styled.section`
  padding: 28px 0 10px;
  scroll-margin-top: 88px;
  border-top: 1px solid rgba(34, 24, 22, 0.12);
`;

const BioGrid = styled.div`
  display: grid;
  gap: 32px;
  margin-top: 22px;

  figure { margin: 0; }
  figcaption {
    margin-top: 8px;
    color: #6f655c;
    font-size: 0.82rem;
  }
  img {
    display: block;
    width: 100%;
    background: #fff;
  }
  p { margin: 0 0 16px; }

  @media (min-width: 860px) {
    grid-template-columns: 0.72fr 1.28fr;
    gap: 48px;
    align-items: start;
  }
`;

const Facts = styled.dl`
  display: grid;
  gap: 14px;
  margin: 8px 0 18px;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }

  div { margin: 0; }
  dt {
    font-size: 0.7rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #8d2c28;
  }
  dd {
    margin: 4px 0 0;
  }
  span { display: block; color: #6f655c; }
`;

const Studio = styled.section`
  padding: 36px 0 48px;
  scroll-margin-top: 88px;

  address {
    margin-top: 12px;
    font-style: normal;
    font-size: 1.15rem;
    line-height: 1.45;
  }
`;

const StudioName = styled.p`
  margin: 14px 0 0;
  font-family: var(--font-serif), Georgia, serif;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  letter-spacing: -0.03em;
`;

const Footer = styled.footer`
  border-top: 1px solid rgba(141, 44, 40, 0.35);
  padding: 8px 22px 36px;
`;

const Colophon = styled.p`
  max-width: 70ch;
  margin: 28px auto 0;
  text-align: center;
  color: #6f655c;
  font-size: 0.82rem;
`;
