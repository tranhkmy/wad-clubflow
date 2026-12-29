import { displayName } from '../../utils/displayName.js';
import React from 'react';
import { time } from '../../utils/scheduling.js';
export function RoomCalendar({ setup, rows }) {
  const rooms = setup.availableRooms.filter((room) => setup.selectedRoomIds.includes(room.id));
  if (!rooms.length || !setup.slots.length) return null;
  return (
    <div className="calendar-panel card">
      <div className="preview-body">
        <h2>{setup.interviewDate}</h2>
        <p className="sub">
          {rooms.length} rooms · {setup.slots.length} time slots
        </p>
      </div>
      <div className="table-wrap">
        <table className="calendar" aria-label="Interview room schedule">
          <thead>
            <tr>
              <th scope="col">Time</th>
              {rooms.map((room) => (
                <th scope="col" key={room.id}>
                  {room.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {setup.slots.map((slot) => (
              <tr key={slot.id}>
                <th scope="row">
                  {time(slot.startsAt)}–{time(slot.endsAt)}
                </th>
                {rooms.map((room) => {
                  const booked = rows.filter(
                    (row) => row.slotId === slot.id && row.room?.id === room.id,
                  );
                  return (
                    <td key={room.id}>
                      {booked.length ? (
                        booked.map((row) => (
                          <div className="slot filled" key={row.applicationId}>
                            <b>{row.applicant.fullName}</b>
                            <br />
                            {row.position.title}
                            <br />
                            <span className="sub">
                              {row.applicationId} · {displayName(row.interviewer)}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="slot">
                          {room.availabilitySlotIds.includes(slot.id) ? 'Available' : 'Unavailable'}
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
