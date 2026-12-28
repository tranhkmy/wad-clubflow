import React from 'react';
import { Button } from '@heroui/react/button';
import { Card } from '@heroui/react/card';
import { Chip } from '@heroui/react/chip';
import { ProgressBar } from '@heroui/react/progress-bar';
import { Label } from '@heroui/react/label';
import RefreshCw from 'lucide-react/icons/refresh-cw';

export function OverviewHeader({ refresh, children }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold text-foreground">Overview</h1>
        {children}
      </div>
      <Button variant="outline" type="button" onPress={refresh} aria-label="Refresh overview">
        <RefreshCw size={16} aria-hidden="true" />
        Refresh
      </Button>
    </header>
  );
}

export function DashboardCard({ title, action, children, icon: Icon, className }) {
  return (
    <Card className={className}>
      <Card.Header>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Card.Title render={(props) => <h2 {...props} />} className="flex items-center gap-2">
            {Icon && <Icon size={19} aria-hidden="true" />}
            {title}
          </Card.Title>
          {action}
        </div>
      </Card.Header>
      <Card.Content className="flex flex-col gap-3">{children}</Card.Content>
    </Card>
  );
}

export function Count({ children, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span>{children}</span>
      <Chip variant="soft">{value}</Chip>
    </div>
  );
}

export function Completion({ label, value, total }) {
  if (!total) return <Count value={value}>{label}</Count>;
  return (
    <ProgressBar aria-label={label} value={value} maxValue={total}>
      <Label>{label}</Label>
      <ProgressBar.Output>{value + ' / ' + total}</ProgressBar.Output>
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  );
}
