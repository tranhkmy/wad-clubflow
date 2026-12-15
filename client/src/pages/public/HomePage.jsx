import React from 'react';
import { usePublicCampaign } from '../../context/PublicCampaignContext.jsx';

import {
  Arrow,
  Button,
  Container,
  Section,
  StatusIndicator,
  Typography,
} from '../../components/public/Ui.jsx';
import {
  FlowIllustration,
  JourneyIllustration,
} from '../../components/public/FlowIllustration.jsx';
import { CampaignFeedback } from '../../components/public/CampaignFeedback.jsx';
import { ClosingCta } from '../../components/public/ClosingCta.jsx';
export function HomePage() {
  const { campaign, state } = usePublicCampaign();
  return (
    <>
      <Section tone="cream" className="cf-hero">
        <Container>
          <Typography as="h1">
            Find your people.
            <br />
            Find your flow.
          </Typography>
          <p className="cf-lead">
            Big ideas start with a small hello. Find your place in a student
            <br className="cf-desktop-break" /> community that makes room for you.
          </p>
          <Button to="/recruitment">
            Explore opportunities <Arrow />
          </Button>
          <FlowIllustration />
        </Container>
      </Section>
      <Section className="cf-introduction">
        <Container className="cf-reveal">
          <Typography as="h2">
            Good things happen
            <br />
            when we come together.
          </Typography>
          <p className="cf-lead">
            A spark of an idea. A new skill. A friend you haven’t met yet. ClubFlow brings our
            club’s opportunities into one place, so you can spend less time figuring it out and more
            time getting involved.
          </p>
          <Button to="/about" variant="text">
            Get to know us <Arrow />
          </Button>
        </Container>
      </Section>
      <Section tone="peach" className="cf-journey">
        <Container>
          <Typography as="h2">
            A little step.
            <br />A whole new beginning.
          </Typography>
          <div className="cf-journey-grid">
            {[
              [
                'Find your role.',
                'Explore our departments and discover where your interests could take you.',
              ],
              [
                'Apply and interview.',
                'Share your motivation, send your CV, and make time for a conversation.',
              ],
              [
                'Discover your results.',
                'Sign in to follow each application and see your results when they’re published.',
              ],
            ].map(([title, text], i) => (
              <div className="cf-journey-step cf-reveal" key={title}>
                <JourneyIllustration step={i + 1} />
                <p className="cf-step-number">0{i + 1}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section tone="cream">
        <Container className="cf-current cf-reveal">
          <div>
            <Typography as="h2">
              Make room for
              <br />
              something new.
            </Typography>
            <p>
              Your skills, your perspective, your kind of energy. There’s more than one way to
              contribute.
            </p>
          </div>
          <div className="cf-current-detail">
            {state === 'ready' && campaign ? (
              <>
                <StatusIndicator open={campaign.acceptingApplications}>
                  {campaign.acceptingApplications
                    ? 'Applications open'
                    : 'Applications are not currently open'}
                </StatusIndicator>
                <h3>{campaign.name}</h3>
                <p className="cf-prose">{campaign.description}</p>
                <Button to="/recruitment" variant="outline">
                  Meet the opportunities <Arrow />
                </Button>
              </>
            ) : (
              <>
                <CampaignFeedback />
                <Button to="/recruitment" variant="text">
                  Visit recruitment <Arrow />
                </Button>
              </>
            )}
          </div>
        </Container>
      </Section>
      <ClosingCta />
    </>
  );
}
