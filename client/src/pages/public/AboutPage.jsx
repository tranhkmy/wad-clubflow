import React from 'react';
import { usePublicCampaign } from '../../context/PublicCampaignContext.jsx';

import {
  Accordion,
  Arrow,
  Button,
  Container,
  Section,
  Typography,
} from '../../components/public/Ui.jsx';
import {
  FlowIllustration,
  JourneyIllustration,
} from '../../components/public/FlowIllustration.jsx';
import { CampaignFeedback } from '../../components/public/CampaignFeedback.jsx';
import { ClosingCta } from '../../components/public/ClosingCta.jsx';
export function AboutPage() {
  const { campaign, state } = usePublicCampaign();
  return (
    <>
      <Section tone="lilac" className="cf-page-hero cf-about-hero">
        <Container>
          <Typography as="h1">
            Different people.
            <br />
            Shared possibilities.
          </Typography>
          <p className="cf-lead">
            A place to try things, make things,
            <br />
            and find your people along the way.
          </p>
          <FlowIllustration variant="about" />
        </Container>
      </Section>
      <Section>
        <Container className="cf-story cf-reveal">
          <Typography as="h2">
            Every community
            <br />
            starts with connection.
          </Typography>
          <div>
            <h3>Our story</h3>
            <p>
              Student life is full of things you haven’t tried yet. Our club is a space to turn that
              curiosity into something shared: a story, a design, a project, a conversation.
            </p>
            <p>
              ClubFlow makes joining that community a little easier. Explore the work our
              departments do, find a role that speaks to you, and take your first step.
            </p>
          </div>
        </Container>
      </Section>
      <Section tone="yellow">
        <Container className="cf-values">
          <Typography as="h2">
            Room to learn.
            <br />
            Space to be yourself.
          </Typography>
          <p className="cf-lead">
            Our mission is simple: bring students together to learn by doing and create something
            meaningful, together.
          </p>
          <div className="cf-values-list">
            {[
              [
                'Stay curious.',
                'Ask the question. Try the new thing. There’s always room to learn.',
              ],
              [
                'Create together.',
                'Share what you know, listen to another perspective, and make the idea better.',
              ],
              [
                'Show up for each other.',
                'Make space for different strengths. A community grows through the care we bring.',
              ],
            ].map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section tone="cream">
        <Container className="cf-community cf-reveal">
          <div>
            <JourneyIllustration step={3} />
          </div>
          <div>
            <Typography as="h2">
              You don’t need to
              <br />
              have it all figured out.
            </Typography>
            <p className="cf-lead">
              Our community starts with a willingness to get involved. Bring the skills you have and
              the things you want to learn. We’ll take the next step together.
            </p>
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="cf-about-departments">
          <Typography as="h2">
            Find your corner
            <br />
            of the community.
          </Typography>
          <p className="cf-lead">
            Our departments bring different strengths to the same shared work. Explore the teams in
            our published recruitment campaign.
          </p>
          {state === 'ready' && campaign ? (
            <>
              {!campaign.departments?.length && (
                <p>Department introductions will be available when roles are published.</p>
              )}
              {(campaign.departments || []).map((dept) => (
                <Accordion key={dept.id} title={dept.name}>
                  <p>
                    {dept.positions?.length
                      ? `Explore ${dept.positions.map((p) => p.title).join(', ')}.`
                      : 'No positions are currently listed.'}
                  </p>
                  {dept.positions?.map((position) => (
                    <p key={position.id}>
                      <strong>{position.title}.</strong> {position.description}
                    </p>
                  ))}
                  <Button variant="text" to="/recruitment">
                    Explore department roles <Arrow />
                  </Button>
                </Accordion>
              ))}
            </>
          ) : (
            <CampaignFeedback />
          )}
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}
