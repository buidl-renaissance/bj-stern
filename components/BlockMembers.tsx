"use client";

import styled from "styled-components";
import type { BlockMember } from "@/lib/members";

export default function BlockMembers({
  blockName,
  members,
}: {
  blockName: string;
  members: BlockMember[];
}) {
  return (
    <Block>
      <Title>{blockName}</Title>
      <Kicker>Block Members</Kicker>
      {members.length > 0 ? (
        <Row aria-label="Block Members">
          {members.map((member) => (
            <Tile key={member.slug} href={member.websiteUrl}>
              <Icon aria-hidden="true">
                <img src={member.logoUrl} alt="" width={66} height={66} />
              </Icon>
              <Name>{member.name}</Name>
            </Tile>
          ))}
        </Row>
      ) : (
        <Empty>Block members could not be loaded.</Empty>
      )}
    </Block>
  );
}

const Block = styled.section`
  width: 100%;
  padding: 36px 0 8px;
  text-align: center;
`;

const Title = styled.h2`
  margin: 0;
  font-family: var(--font-serif), "Times New Roman", serif;
  font-weight: 500;
  font-size: clamp(1.55rem, 3vw, 2.05rem);
  letter-spacing: -0.03em;
  color: #221816;
`;

const Kicker = styled.span`
  display: block;
  margin-top: 10px;
  color: #8d2c28;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.72rem;
  font-weight: 650;
`;

const Row = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px 28px;
  margin-top: 18px;
`;

const Tile = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 104px;
  text-decoration: none;
  color: #221816;

  &:hover span:first-of-type {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid #8d2c28;
    outline-offset: 4px;
    border-radius: 16px;
  }
`;

const Icon = styled.span`
  display: block;
  width: 66px;
  height: 66px;
  margin-bottom: 6px;
  border-radius: 14px;
  border: 1px solid #8d2c28;
  overflow: hidden;
  transition: transform 0.15s ease;
  background: #fff;

  img {
    display: block;
    width: 66px;
    height: 66px;
    object-fit: cover;
  }
`;

const Name = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
`;

const Empty = styled.p`
  margin: 18px 0 0;
  color: #6f655c;
  font-size: 0.9rem;
`;
