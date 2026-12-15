import assert from 'node:assert/strict';
import {test} from 'node:test';
import {applicationOverview,schedulingOverview,resultsOverview,interviewerOverview,assessmentQueue} from '../../../client/src/utils/overview.js';
const application=(id,status='shortlisted',applicantId='studentA')=>({id,status,applicant:{id:applicantId}});
const assignment=(applicationId,status,extra={})=>({applicationId,status,slotId:'slot-0900',interviewer:{id:'int-content'},room:{id:'R01'},...extra});
test('Missing API data remains unknown; successful empty arrays produce real zero counts',()=>{
 assert.equal(applicationOverview(undefined),null);assert.equal(schedulingOverview(undefined,[]),null);assert.equal(resultsOverview(undefined),null);assert.equal(interviewerOverview(undefined),null);
 assert.deepEqual(applicationOverview([]),{applications:0,applicants:0,awaitingReview:0,shortlisted:0});assert.deepEqual(interviewerOverview([]),{assigned:0,applicants:0,assessed:0,awaitingAssessment:0});
});
test('Two positions for one student are two applications but one applicant',()=>{
 assert.deepEqual(applicationOverview([application('A01','submitted'),application('A02','shortlisted'),application('A03','rejected','studentB')]),{applications:3,applicants:2,awaitingReview:1,shortlisted:1});
});
test('Conflict, unassigned and incomplete rows never count as valid placements',()=>{
 const rows=[assignment('A01','proposed'),assignment('A02','conflict'),assignment('A03','unassigned',{slotId:null}),assignment('A04','proposed',{room:null})];
 assert.deepEqual(schedulingOverview({state:'draft',assignments:rows},rows.map(r=>application(r.applicationId))),{draftPlacements:1,confirmedInterviews:0,unassigned:1,conflicts:1,shortlisted:4,covered:1,withoutSlot:3});
});
test('Confirmed interviews stay separate from draft placements; absent application list does not fabricate coverage',()=>{
 const stats=schedulingOverview({state:'confirmed',assignments:[assignment('A01','confirmed'),assignment('A02','confirmed')]},undefined);assert.equal(stats.confirmedInterviews,2);assert.equal(stats.draftPlacements,0);assert.equal(stats.shortlisted,null);assert.equal(stats.covered,null);assert.equal(stats.withoutSlot,null);
});
test('Submitted feedback and saved decisions remain separate from publication and attendance',()=>{
 const data={publishedAt:null,applications:[{interviewId:'I01',assessment:{recommendation:'pass'},decision:'fail'},{interviewId:'I02',assessment:null,decision:null},{interviewId:null,assessment:null,decision:'fail'}]};
 assert.deepEqual(resultsOverview(data),{interviews:2,assessed:1,awaitingAssessment:1,decisions:2,applications:3,publishedAt:null});
});
test('Interviewer counters use only supplied assignments and count applicants separately',()=>{
 const rows=[{id:'I01',applicant:{id:'studentA'},assessment:null},{id:'I02',applicant:{id:'studentA'},assessment:{recommendation:'pass'}}];assert.deepEqual(interviewerOverview(rows),{assigned:2,applicants:1,assessed:1,awaitingAssessment:1});
});
test('Assessment queue sorts pending assignments without mutating API rows or using the browser clock',()=>{
 const rows=[{id:'I02',startsAt:'2026-12-01T09:20:00+07:00',assessment:null},{id:'I03',startsAt:'2026-12-01T09:40:00+07:00',assessment:{recommendation:'fail'}},{id:'I01',startsAt:'2026-12-01T09:00:00+07:00',assessment:null}];assert.deepEqual(assessmentQueue(rows).map(r=>r.id),['I01','I02']);assert.deepEqual(rows.map(r=>r.id),['I02','I03','I01']);
});
