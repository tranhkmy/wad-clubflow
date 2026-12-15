import React from 'react';
import { usePublicCampaign } from '../../context/PublicCampaignContext.jsx';
import { useAuth, homes } from '../../context/AuthContext.jsx';
import { formatDateTime } from '../../components/FeatureUi.jsx';
import {
  Accordion,
  Arrow,
  Button,
  Container,
  Section,
  StatusIndicator,
  Typography,
} from '../../components/public/Ui.jsx';

import { CampaignFeedback } from '../../components/public/CampaignFeedback.jsx';

export function RecruitmentPage() {
  const { campaign, state } = usePublicCampaign();
  const { session } = useAuth();
  return (
    <>
      <Section tone="peach" className="cf-page-hero">
        <Container>
          <Typography as="h1">
            A place for your
            <br />
            kind of possibility.
          </Typography>
          <p className="cf-lead">Explore the roles. Follow your curiosity. Find your flow.</p>
        </Container>
      </Section>
      <Section>
        <Container>
          <CampaignFeedback />
          {state === 'ready' && campaign && (
            <>
              <div className="cf-campaign-heading">
                <div>
                  <StatusIndicator open={campaign.acceptingApplications}>
                    {campaign.acceptingApplications
                      ? 'Applications open'
                      : 'Applications are not currently open'}
                  </StatusIndicator>
                  <Typography as="h2">{campaign.name}</Typography>
                  <p>{campaign.hostClub?.name}</p>
                </div>
                <span className="cf-campaign-spark" aria-hidden="true">
                  ✳
                </span>
              </div>
              <p className="cf-lead cf-prose">{campaign.description}</p>
              <dl className="cf-dates">
                <div>
                  <dt>Applications open</dt>
                  <dd>{formatDateTime(campaign.opensAt)}</dd>
                </div>
                <div>
                  <dt>Advertised closing date</dt>
                  <dd>{formatDateTime(campaign.closesAt)}</dd>
                </div>
                <div>
                  <dt>Time zone</dt>
                  <dd>Asia/Saigon (UTC+7)</dd>
                </div>
              </dl>
              {!campaign.acceptingApplications && (
                <p className="cf-notice" role="status">
                  Applications are not currently open. You can still explore the departments and
                  roles below.
                </p>
              )}
              <Accordion title="How to apply" open>
                <p className="cf-prose">{campaign.instructions}</p>
                <p>
                  Choose a position below and sign in with your provided Applicant account. You’ll
                  continue with your selected position.
                </p>
              </Accordion>
              <div className="cf-roles">
                <Typography as="h2">
                  Different talents.
                  <br />
                  One community.
                </Typography>
                {!campaign.departments?.length && (
                  <p>No departments or positions are currently available.</p>
                )}
                {(campaign.departments || []).map((department, i) => (
                  <section className="cf-department" key={department.id}>
                    <div className="cf-department-heading">
                      <span className={`cf-department-number cf-dept-${i % 3}`} aria-hidden="true">
                        0{i + 1}
                      </span>
                      <h3>{department.name}</h3>
                    </div>
                    {!department.positions?.length && (
                      <p>No positions are available in this department.</p>
                    )}
                    {(department.positions || []).map((position) => (
                      <article className="cf-position" key={position.id}>
                        <div>
                          <h4>{position.title}</h4>
                          <p className="cf-prose">{position.description}</p>
                          <p className="cf-quota">Recruitment quota: {position.quota}</p>
                          <Accordion title="What you’ll bring">
                            <p className="cf-prose">{position.requirements}</p>
                          </Accordion>
                        </div>
                        <div className="cf-position-action">
                          {campaign.acceptingApplications ? (
                            session && session.user.role !== 'applicant' ? (
                              <>
                                <p>Applications use an Applicant account.</p>
                                <Button variant="outline" to={homes[session.user.role]}>
                                  My workspace
                                </Button>
                              </>
                            ) : (
                              <Button
                                to={
                                  session
                                    ? `/apply/${encodeURIComponent(position.id)}`
                                    : `/login?${new URLSearchParams({ next: `/apply/${encodeURIComponent(position.id)}` })}`
                                }
                                aria-label={`Apply for ${position.title}`}
                              >
                                Apply <Arrow />
                              </Button>
                            )
                          ) : (
                            <Button
                              disabled
                              aria-label={`Applications unavailable for ${position.title}`}
                            >
                              Applications unavailable
                            </Button>
                          )}
                        </div>
                      </article>
                    ))}
                  </section>
                ))}
              </div>
            </>
          )}
        </Container>
      </Section>
      <Section tone="lilac">
        <Container className="cf-recruitment-note">
          <h2>A little preparation goes a long way.</h2>
          <p>
            Read the role requirements, get your PDF CV ready, and think about what you’d love to
            contribute. Your perspective is a good place to start.
          </p>
        </Container>
      </Section>
    </>
  );
}
