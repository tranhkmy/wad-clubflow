import React from 'react';

import { Arrow, Button, Container, Section, Typography } from './Ui.jsx';

export function ClosingCta() {
  return (
    <Section tone="yellow" className="cf-closing">
      <Container>
        <span className="cf-closing-flower" aria-hidden="true">
          ✳
        </span>
        <Typography as="h2">
          Your next chapter
          <br />
          starts with a hello.
        </Typography>
        <p>Bring your ideas. Bring your curiosity. Bring yourself.</p>
        <Button to="/recruitment">
          Explore opportunities <Arrow />
        </Button>
      </Container>
    </Section>
  );
}
