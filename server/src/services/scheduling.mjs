const emptyInput = (applicationId) => ({
  applicationId,
  slotId: null,
  interviewerId: null,
  roomId: null,
});
const issue = (code, message, applicationIds = []) => ({ code, applicationIds, message });
const overlap = (a, b) =>
  Date.parse(a.startsAt) < Date.parse(b.endsAt) && Date.parse(b.startsAt) < Date.parse(a.endsAt);

function applicantSlotError(slots, availabilitySlotIds) {
  const times = slots
    .filter(({ id }) => availabilitySlotIds.includes(id))
    .map(({ startsAt, endsAt }) => `${startsAt.slice(11, 16)}–${endsAt.slice(11, 16)}`);
  const reason = 'Ứng viên không chọn khung giờ này.';
  if (!times.length) return `${reason} Không có khung giờ đã đăng ký trong lịch hiện tại.`;
  const choices =
    times.length === 1 ? times[0] : `${times.slice(0, -1).join(', ')} hoặc ${times.at(-1)}`;
  return `${reason} Hãy chọn ${choices}.`;
}

export function createScheduleModel({
  campaign,
  setup,
  applications,
  now,
  draft,
  confirmedAt,
  generated,
}) {
  const shortlisted = () =>
    applications
      .filter((row) => row.status === 'shortlisted')
      .sort(
        (a, b) => Date.parse(a.submittedAt) - Date.parse(b.submittedAt) || a.id.localeCompare(b.id),
      );

  function options(app) {
    const slots = [...setup.slots].sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
    const interviewers = setup.interviewers
      .filter((person) => person.positionIds.includes(app.position.id))
      .sort((a, b) => a.id.localeCompare(b.id));
    const rooms = setup.availableRooms
      .filter((room) => setup.selectedRoomIds.includes(room.id))
      .sort((a, b) => a.id.localeCompare(b.id));
    return slots.flatMap((slot) => {
      if (!app.availabilitySlotIds.includes(slot.id)) return [];
      return interviewers
        .filter((person) => person.availabilitySlotIds.includes(slot.id))
        .flatMap((person) =>
          rooms
            .filter((room) => room.availabilitySlotIds.includes(slot.id))
            .map((room) => ({
              applicationId: app.id,
              slotId: slot.id,
              interviewerId: person.id,
              roomId: room.id,
            })),
        );
    });
  }

  function assignment(app, input) {
    const slot = setup.slots.find((item) => item.id === input?.slotId);
    const interviewer = setup.interviewers.find((item) => item.id === input?.interviewerId);
    const room = setup.availableRooms.find((item) => item.id === input?.roomId);
    const assigned = Boolean(
      slot &&
      interviewer &&
      room &&
      options(app).some(
        (candidate) =>
          candidate.slotId === slot.id &&
          candidate.interviewerId === interviewer.id &&
          candidate.roomId === room.id,
      ),
    );
    return {
      applicationId: app.id,
      applicant: { id: app.applicant.id, fullName: app.applicant.fullName },
      position: app.position,
      interviewer: assigned ? { id: interviewer.id, name: interviewer.name } : null,
      room: assigned ? { id: room.id, name: room.name } : null,
      slotId: assigned ? slot.id : null,
      startsAt: assigned ? slot.startsAt : null,
      endsAt: assigned ? slot.endsAt : null,
      status: assigned ? (confirmedAt ? 'confirmed' : 'proposed') : 'unassigned',
      reason: assigned
        ? null
        : input?.reason ||
          (options(app).length
            ? 'Assign an available slot, interviewer and room.'
            : 'No qualified interviewer and selected room share an available applicant slot.'),
    };
  }

  const resources = [
    ['applicant', 'APPLICANT_OVERLAP'],
    ['interviewer', 'INTERVIEWER_OVERLAP'],
    ['room', 'ROOM_OVERLAP'],
  ];

  function conflictsBetween(a, b) {
    if (!a.slotId || !b.slotId || !overlap(a, b)) return [];
    return resources.flatMap(([resource, code]) =>
      a[resource].id === b[resource].id
        ? [
            {
              ...issue(
                code,
                `${a.applicationId} and ${b.applicationId} overlap for the same ${resource}.`,
                [a.applicationId, b.applicationId],
              ),
              resourceId: a[resource].id,
            },
          ]
        : [],
    );
  }

  function generate() {
    const rows = [];
    const next = new Map();
    for (const app of shortlisted()) {
      const candidates = options(app);
      const input = candidates.find((candidate) => {
        const row = assignment(app, candidate);
        return rows.every((other) => conflictsBetween(other, row).length === 0);
      }) ?? {
        ...emptyInput(app.id),
        ...(candidates.length
          ? { reason: 'No compatible slot, interviewer and room combination is free.' }
          : {}),
      };
      next.set(app.id, input);
      rows.push(assignment(app, input));
    }
    return next;
  }

  function validate(body) {
    const fields = {};
    if (
      !body ||
      typeof body !== 'object' ||
      Array.isArray(body) ||
      Object.keys(body).some((key) => key !== 'assignments') ||
      !Array.isArray(body.assignments)
    ) {
      return { fields: { assignments: 'Provide an assignments array.' } };
    }
    const apps = new Map(shortlisted().map((app) => [app.id, app]));
    const next = new Map();
    body.assignments.forEach((input, i) => {
      const path = `assignments.${i}`;
      if (
        !input ||
        typeof input !== 'object' ||
        Array.isArray(input) ||
        Object.keys(input).some((key) => !Object.hasOwn(emptyInput(''), key))
      ) {
        fields[path] = 'Provide only applicationId, slotId, interviewerId and roomId.';
        return;
      }
      const app = apps.get(input.applicationId);
      if (!app || next.has(input.applicationId)) {
        fields[`${path}.applicationId`] = 'Choose a unique shortlisted application.';
        return;
      }
      next.set(app.id, input);
      const keys = ['slotId', 'interviewerId', 'roomId'];
      if (keys.every((key) => input[key] === null)) return;
      const choices = options(app);
      for (const key of keys) {
        if (
          typeof input[key] !== 'string' ||
          !choices.some((choice) => choice[key] === input[key])
        ) {
          const outsideApplicantAvailability =
            key === 'slotId' &&
            setup.slots.some(({ id }) => id === input.slotId) &&
            !app.availabilitySlotIds.includes(input.slotId);
          fields[`${path}.${key}`] = outsideApplicantAvailability
            ? applicantSlotError(setup.slots, app.availabilitySlotIds)
            : 'Choose an eligible and available option.';
        }
      }
      if (
        !keys.some((key) => fields[`${path}.${key}`]) &&
        !choices.some((choice) => keys.every((key) => input[key] === choice[key]))
      ) {
        fields[`${path}.slotId`] =
          'The selected interviewer and room are unavailable together in this slot.';
      }
    });
    for (const id of apps.keys()) {
      if (!next.has(id)) fields[`assignments.${id}`] = 'Include this shortlisted application.';
    }
    return { fields, next };
  }

  function view(inputs = draft) {
    const apps = shortlisted();
    const assignments = apps
      .filter((app) => inputs.has(app.id))
      .map((app) => assignment(app, inputs.get(app.id)));
    const conflicts = assignments.flatMap((row, i) =>
      assignments.slice(i + 1).flatMap((other) => conflictsBetween(row, other)),
    );
    for (const row of assignments) {
      const issues = conflicts.filter((conflict) =>
        conflict.applicationIds.includes(row.applicationId),
      );
      if (issues.length) {
        row.status = 'conflict';
        // Conflict details live in conflicts; reason is reserved for unassigned rows.
        row.reason = null;
      }
    }

    const blockers = [];
    if (!confirmedAt) {
      if (!campaign.applicationsClosed || Date.parse(now()) < Date.parse(campaign.closesAt)) {
        blockers.push(
          issue(
            'CAMPAIGN_OPEN',
            'Generate the schedule to close applications before confirmation.',
          ),
        );
      }
      const unreviewed = applications.filter(
        (app) => !['shortlisted', 'rejected'].includes(app.status),
      );
      if (unreviewed.length) {
        blockers.push(
          issue(
            'REVIEWS_INCOMPLETE',
            'Screen all applications before confirmation.',
            unreviewed.map((app) => app.id),
          ),
        );
      }
      if (!generated)
        blockers.push(issue('DRAFT_MISSING', 'Generate a schedule before confirmation.'));
      for (const app of apps) {
        const row = assignments.find((item) => item.applicationId === app.id);
        const input = inputs.get(app.id);
        if (
          !row?.slotId ||
          !options(app).some((choice) =>
            ['slotId', 'interviewerId', 'roomId'].every((key) => choice[key] === input[key]),
          )
        ) {
          blockers.push(
            issue('UNASSIGNED', row?.reason || 'Assign an available slot, interviewer and room.', [
              app.id,
            ]),
          );
        }
      }
      for (const { code, applicationIds } of conflicts) {
        const resource = resources.find(([, value]) => value === code)[0];
        blockers.push(
          issue(code, `Resolve the overlapping ${resource} assignments.`, applicationIds),
        );
      }
    }
    return {
      schedule: {
        campaignId: campaign.id,
        state: confirmedAt ? 'confirmed' : 'draft',
        interviewDate: setup.interviewDate,
        slotDurationMinutes: setup.slotDurationMinutes,
        assignments,
        conflicts,
        confirmation: { canConfirm: !confirmedAt && blockers.length === 0, blockers },
        confirmedAt,
      },
    };
  }

  return { view, generate, validate };
}
