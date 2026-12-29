import React from 'react';
import Users from 'lucide-react/icons/users';
import { usePublicCampaign } from '../../context/PublicCampaignContext.jsx';
import { useAuth, homes } from '../../context/AuthContext.jsx';
import { Arrow, Button, Container, Section, Typography } from '../../components/public/Ui.jsx';
import { CampaignFeedback } from '../../components/public/CampaignFeedback.jsx';
import { CampaignOverview } from '../../components/public/CampaignOverview.jsx';

// One cover per department in published order, shared by every role in that department.
const covers = [
  'bloom',
  'orbit',
  'spark',
  'arches',
  'ripple',
  'loop',
  'pinwheel',
  'petals',
  'waves',
  'steps',
  'burst',
  'tiles',
];

function RoleRequirements({ position }) {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button
        type="button"
        className="cf-role-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        What you’ll bring <span aria-hidden="true">+</span>
      </button>
      <div className="cf-role-requirements" hidden={!open} id={id}>
        <p className="cf-prose">{position.requirements}</p>
      </div>
    </>
  );
}

export function RecruitmentPage() {
  const { campaign, state, upcoming } = usePublicCampaign();
  const { session } = useAuth();
  const departments = campaign?.departments ?? [];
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
            <CampaignOverview key={campaign.id} campaign={campaign} upcoming={upcoming}>
              <div className="cf-roles">
                <div className="cf-roles-heading">
                  <Typography as="h2">
                    Different talents.
                    <br />
                    One community.
                  </Typography>
                </div>
                {!departments.length && <p>No departments or positions are currently available.</p>}
                {departments.map((department, i) => {
                  const cover = covers[i % covers.length];
                  return (
                    <section className="cf-department" key={department.id}>
                      <div className="cf-department-heading">
                        <span>Department {String(i + 1).padStart(2, '0')}</span>
                        <h3>{department.name}</h3>
                      </div>
                      <div className="cf-department-roles">
                        {!department.positions?.length && (
                          <p>No positions are available in this department.</p>
                        )}
                        {(department.positions || []).map((position) => (
                          <article className="cf-position" key={position.id}>
                            <div className="cf-role-info">
                              <h4>{position.title}</h4>
                              <p className="cf-prose">{position.description}</p>
                              <p className="cf-quota">
                                <Users size={16} aria-hidden="true" />
                                {position.quota} {campaign.acceptingApplications ? 'open ' : ''}
                                {position.quota === 1 ? 'position' : 'positions'}
                              </p>
                            </div>
                            <img
                              className="cf-role-cover"
                              width="144"
                              height="144"
                              loading="lazy"
                              alt=""
                              src={`/departments/${cover}.svg`}
                            />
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
                                  {upcoming ? 'Not yet open' : 'Applications closed'}
                                </Button>
                              )}
                            </div>
                            <RoleRequirements position={position} />
                          </article>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </CampaignOverview>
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
