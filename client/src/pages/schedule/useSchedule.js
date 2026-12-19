import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { campaignApi } from '../../api/campaigns.js';
import { interviewSetupApi } from '../../api/interviewSetup.js';
import { schedulingApi } from '../../api/scheduling.js';
import { time } from '../../utils/scheduling.js';

export function useSchedule() {
  const { session } = useAuth();
  const [attempt, retry] = useState(0);
  const [state, setState] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [savedSchedule, setSavedSchedule] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const pending = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const options = { token: session.token, signal: controller.signal };
    async function load() {
      try {
        const { campaign } = await campaignApi.current(options);
        if (!campaign) throw new Error('There is no active campaign to schedule.');
        const [{ schedule }, { setup }] = await Promise.all([
          schedulingApi.get(campaign.id, options),
          interviewSetupApi.get(campaign.id, options),
        ]);
        if (controller.signal.aborted) return;
        setState({ campaignId: campaign.id, schedule, setup });
        setSavedSchedule(schedule);
      } catch (error) {
        if (!controller.signal.aborted) setLoadError(error.message);
      }
    }
    load();
    return () => {
      controller.abort();
      pending.current?.abort();
    };
  }, [session.token, attempt]);

  async function mutate(action, body) {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setActionError(null);
    try {
      const { schedule } = await schedulingApi[action](state.campaignId, {
        token: session.token,
        signal: controller.signal,
        body,
      });
      if (controller.signal.aborted) return;
      setState({ ...state, schedule });
      if (action !== 'validate') setSavedSchedule(schedule);
      setEdit(null);
      setConfirmationOpen(false);
    } catch (error) {
      if (!controller.signal.aborted) setActionError(error);
    } finally {
      if (pending.current === controller) pending.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  const { schedule, setup } = state ?? {};
  const dirty = Boolean(schedule && schedule !== savedSchedule);
  function discardChanges() {
    setState({ ...state, schedule: savedSchedule });
    setActionError(null);
  }
  const rows = schedule?.assignments ?? [];
  const readOnly = schedule?.state === 'confirmed';
  const input = (row) => ({
    applicationId: row.applicationId,
    slotId: row.slotId,
    interviewerId: row.interviewer?.id ?? null,
    roomId: row.room?.id ?? null,
  });
  const inputs = () => rows.map(input);
  const editedIndex = rows.findIndex((row) => row.applicationId === edit?.applicationId);
  const choices = edit && {
    slotId: setup.slots.map((slot) => ({
      id: slot.id,
      name: `${time(slot.startsAt)}–${time(slot.endsAt)}`,
    })),
    interviewerId: setup.interviewers.filter(
      (person) =>
        person.positionIds.includes(rows[editedIndex].position.id) &&
        person.availabilitySlotIds.includes(edit.slotId),
    ),
    roomId: setup.availableRooms.filter(
      (room) =>
        setup.selectedRoomIds.includes(room.id) && room.availabilitySlotIds.includes(edit.slotId),
    ),
  };

  return {
    confirmationOpen,
    setConfirmationOpen,
    retry,
    state,
    loadError,
    setLoadError,
    actionError,
    setActionError,
    busy,
    dirty,
    discardChanges,
    edit,
    setEdit,
    mutate,
    schedule,
    setup,
    rows,
    readOnly,
    input,
    inputs,
    editedIndex,
    choices,
  };
}
